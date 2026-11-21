setExpectedRuntime(721, "minutes");

type PremiereRpc = {
  id?: number | string | null; method?: string; params?: any;
  result?: { protocolVersion?: string; tools?: unknown[]; nextCursor?: string }; error?: unknown;
};
type PremiereResponse = { status: number; headers: { get(name: string): string | null }; text(): Promise<string> };
type PremiereFetch = (url: string, options: {
  method: string;
  headers: Record<string, string>;
  body: string;
  redirect: string;
}) => Promise<PremiereResponse>;

function premiereRpcReply(body: string, id: PremiereRpc["id"]): PremiereRpc | undefined {
  if (body.startsWith("{")) return JSON.parse(body);
  for (const event of body.split(/\r?\n\r?\n/)) {
    const data = event.split(/\r?\n/).filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart()).join("\n");
    if (data.startsWith("{")) {
      const reply = JSON.parse(data);
      if (reply.id === id) return reply;
    }
  }
}

// ---------------------------------------------------------------------------
// premiere-mcp-kit extension tools (kit_*)
// Served by this relay directly through Premiere's UXP `premierepro` API, to fill
// gaps in the built-in MCP. Every tool checks the API at call time and reports
// what is missing instead of failing silently. Run kit_probeApi first on a new build.
// ---------------------------------------------------------------------------

const KIT_TOOLS = [
  {
    name: "kit_probeApi",
    title: "Probe Premiere UXP API (kit)",
    description: "Reports whether this Premiere build exposes the UXP 'premierepro' module to the relay, which classes and methods it has, the active project and sequence, and whether kit_runUxpScript can run code. Run this first on any new Premiere build before using other kit_* tools.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "kit_saveProject",
    title: "Save Project (kit)",
    description: "Saves the active Premiere project (Project.save()). The built-in MCP has no save tool.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "kit_setPlayhead",
    title: "Set Playhead (kit)",
    description: "Moves the playhead of the active sequence, or of the sequence named sequenceName, to a time in seconds (Sequence.setPlayerPosition). Useful before tools that default to the playhead, such as trackMask.",
    inputSchema: {
      type: "object",
      properties: {
        seconds: { type: "number", description: "Sequence time in seconds" },
        sequenceName: { type: "string", description: "Exact sequence name; omit for the active sequence" },
      },
      required: ["seconds"],
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "kit_addClipMarkers",
    title: "Add Clip Markers (kit, experimental)",
    description: "Adds markers to a clip project item (the built-in manageMarkers writes sequence markers only). The item is found by exact name; it fails if the name is missing or ambiguous. Experimental: verify with getMarkers on the clip's itemId.",
    inputSchema: {
      type: "object",
      properties: {
        itemName: { type: "string", description: "Exact project item name of the clip" },
        markers: {
          type: "array",
          items: {
            type: "object",
            properties: {
              seconds: { type: "number", description: "Marker time in clip seconds" },
              durationSeconds: { type: "number", description: "Marker duration (default 0)" },
              name: { type: "string" },
              comment: { type: "string" },
              type: { type: "string", description: "Comment (default), Chapter, Segmentation, WebLink" },
            },
            required: ["seconds"],
          },
        },
      },
      required: ["itemName", "markers"],
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  {
    name: "kit_runUxpScript",
    title: "Run UXP Script (kit, advanced)",
    description: "Runs an async JavaScript function body inside Premiere with `ppro` (the premierepro module), `uxp` and `require` in scope, and returns its JSON-serializable return value. The escape hatch for API features the built-in MCP lacks (keyframes, track lock or mute, relinking...). Check method names with kit_probeApi first. Can change anything; wrap edits in project.lockedAccess(() => project.executeTransaction(ca => ca.addAction(...), 'label')) so they are one undo step.",
    inputSchema: {
      type: "object",
      properties: { script: { type: "string", description: "Async function body; `return` a value" } },
      required: ["script"],
    },
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false },
  },
];

function kitMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function kitJson(value: unknown): string {
  const seen = new WeakSet<object>();
  return JSON.stringify(value, (_key, v) => {
    if (typeof v === "bigint") return v.toString();
    if (typeof v === "function") return undefined;
    if (v && typeof v === "object") {
      if (seen.has(v)) return "[circular]";
      seen.add(v);
    }
    return v;
  }, 1) ?? "null";
}

function kitPpro(): any {
  try {
    return require("premierepro");
  } catch {
    return null;
  }
}

function kitMethodNames(target: any): string[] {
  if (!target) return [];
  try {
    return Object.getOwnPropertyNames(target)
      .filter((n) => !["constructor", "prototype", "length", "name", "caller", "arguments"].includes(n))
      .sort();
  } catch {
    return [];
  }
}

function kitRequire(ppro: any, path: string): any {
  let value = ppro;
  for (const part of path.split(".")) {
    value = value?.[part];
    if (value === undefined) throw new Error(`This Premiere build has no premierepro ${path}. Run kit_probeApi.`);
  }
  return value;
}

async function kitActiveProject(ppro: any): Promise<any> {
  const project = await kitRequire(ppro, "Project.getActiveProject").call(ppro.Project);
  if (!project) throw new Error("No active Premiere project.");
  return project;
}

async function kitFindSequence(ppro: any, project: any, name?: string): Promise<any> {
  if (!name) {
    const active = await project.getActiveSequence();
    if (!active) throw new Error("No active sequence; pass sequenceName.");
    return active;
  }
  if (typeof project.getSequences !== "function") throw new Error("Project.getSequences is missing in this build. Run kit_probeApi.");
  const matches = (await project.getSequences()).filter((s: any) => s.name === name);
  if (matches.length !== 1) throw new Error(`${matches.length} sequences are named "${name}".`);
  return matches[0];
}

async function kitFindItems(ppro: any, folder: any, name: string, out: any[]): Promise<void> {
  const container = typeof folder.getItems === "function" ? folder : ppro.FolderItem?.cast?.(folder);
  if (!container || typeof container.getItems !== "function") return;
  for (const item of await container.getItems()) {
    if (item.name === name) out.push(item);
    await kitFindItems(ppro, item, name, out);
  }
}

async function kitProbe(): Promise<unknown> {
  const ppro = kitPpro();
  const report: Record<string, unknown> = { premiereproModule: Boolean(ppro) };
  try {
    new Function("return 1")();
    report.codeGeneration = true;
  } catch {
    report.codeGeneration = false;
  }
  if (!ppro) return report;
  report.topLevel = Object.keys(ppro).sort();
  const classes: Record<string, unknown> = {};
  for (const key of Object.keys(ppro)) {
    const value = ppro[key];
    if (typeof value === "function" || (value && typeof value === "object")) {
      classes[key] = { static: kitMethodNames(value), prototype: kitMethodNames(value.prototype) };
    }
  }
  report.classes = classes;
  try {
    const project = await kitActiveProject(ppro);
    report.activeProject = { name: project.name, guid: String(project.guid ?? "") };
    const sequence = await project.getActiveSequence?.();
    report.activeSequence = sequence ? { name: sequence.name, guid: String(sequence.guid ?? "") } : null;
  } catch (error) {
    report.activeProjectError = kitMessage(error);
  }
  return report;
}

async function kitCall(name: string, args: any): Promise<unknown> {
  if (name === "kit_probeApi") return kitProbe();
  const ppro = kitPpro();
  if (!ppro) throw new Error("The premierepro UXP module is not available to the relay in this Premiere build.");

  if (name === "kit_saveProject") {
    const project = await kitActiveProject(ppro);
    if (typeof project.save !== "function") throw new Error("Project.save is missing in this build.");
    await project.save();
    return { saved: project.name };
  }

  if (name === "kit_setPlayhead") {
    if (typeof args?.seconds !== "number") throw new Error("seconds is required.");
    const project = await kitActiveProject(ppro);
    const sequence = await kitFindSequence(ppro, project, args.sequenceName);
    const time = kitRequire(ppro, "TickTime.createWithSeconds").call(ppro.TickTime, args.seconds);
    await sequence.setPlayerPosition(time);
    const now = await sequence.getPlayerPosition?.();
    return { sequence: sequence.name, playheadSeconds: now?.seconds ?? args.seconds };
  }

  if (name === "kit_addClipMarkers") {
    const project = await kitActiveProject(ppro);
    const found: any[] = [];
    await kitFindItems(ppro, await project.getRootItem(), args.itemName, found);
    if (found.length !== 1) throw new Error(`${found.length} project items are named "${args.itemName}".`);
    const item = ppro.ClipProjectItem?.cast?.(found[0]) ?? found[0];
    const markers = await kitRequire(ppro, "Markers.getMarkers").call(ppro.Markers, item);
    const tick = (s: number) => ppro.TickTime.createWithSeconds(s);
    const markerType = (t?: string) => ppro.Marker?.[`MARKER_TYPE_${(t ?? "Comment").toUpperCase()}`] ?? (t ?? "Comment");
    let added = 0;
    await project.lockedAccess(() => {
      project.executeTransaction((action: any) => {
        for (const m of args.markers ?? []) {
          action.addAction(markers.createAddMarkerAction(
            m.name ?? "", markerType(m.type), tick(m.seconds), tick(m.durationSeconds ?? 0), m.comment ?? ""));
          added += 1;
        }
      }, "Add clip markers");
    });
    return { item: found[0].name, added };
  }

  if (name === "kit_runUxpScript") {
    if (typeof args?.script !== "string") throw new Error("script is required.");
    const AsyncFunction = Object.getPrototypeOf(async () => undefined).constructor;
    const run = new AsyncFunction("ppro", "uxp", "require", args.script);
    return await run(ppro, require("uxp"), require);
  }

  throw new Error(`Unknown kit tool ${name}.`);
}

async function kitHandle(message: PremiereRpc): Promise<PremiereRpc> {
  const name = message.params?.name;
  try {
    const value = await kitCall(name, message.params?.arguments ?? {});
    return { jsonrpc: "2.0", id: message.id, result: { content: [{ type: "text", text: kitJson(value) }] } } as PremiereRpc;
  } catch (error) {
    return { jsonrpc: "2.0", id: message.id, result: { content: [{ type: "text", text: kitMessage(error) }], isError: true } } as PremiereRpc;
  }
}

it("relays MCP client requests to Premiere Beta", async () => {
  const fs = require("fs");
  const queue = `file://${require("os").homedir()}/.local/share/premiere-mcp-bridge/queue`;
  const native = require("uxp").hSLScripting.MCP;
  const fetchLocal = (globalThis as unknown as { fetch?: PremiereFetch }).fetch;
  if (!fetchLocal) throw new Error("Adobe Test Host does not provide fetch.");

  const { url, authenticationMode, accessToken } = native.getAssistantPreferences();
  if (authenticationMode !== 1 || !accessToken || !url ||
      !/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\]):\d+\/premiere\/assistant\/mcp$/.test(url)) {
    throw new Error("Premiere Beta's authenticated Assistant endpoint is unavailable.");
  }

  const sessions = new Map<string, { id?: string; version?: string }>();
  const expires = Date.now() + 12 * 60 * 60 * 1000;
  const allowed = /^(initialize|ping|notifications\/(initialized|cancelled)|tools\/(list|call)|resources\/(list|templates\/list|read)|prompts\/(list|get))$/;

  const forward = async (client: string, message: PremiereRpc) => {
    if (!message.method || !allowed.test(message.method)) {
      return { jsonrpc: "2.0", id: message.id, error: { code: -32601, message: "Unsupported MCP method." } };
    }

    if (message.method === "tools/call" && String(message.params?.name ?? "").startsWith("kit_")) {
      return kitHandle(message);
    }

    if (message.method === "initialize") sessions.set(client, {});
    const session = sessions.get(client);
    if (!session) throw new Error("Start a new MCP session after restarting the Premiere relay.");

    const headers: Record<string, string> = {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json, text/event-stream",
      "Content-Type": "application/json",
    };
    if (session.id) headers["Mcp-Session-Id"] = session.id;
    if (session.version) headers["MCP-Protocol-Version"] = session.version;

    let response: PremiereResponse;
    try {
      response = await fetchLocal(url, { method: "POST", headers, body: JSON.stringify(message), redirect: "error" });
    } catch {
      throw new Error("Could not reach the native Premiere Beta MCP endpoint.");
    }
    if (response.status < 200 || response.status >= 300) throw new Error(`Premiere MCP returned HTTP ${response.status}.`);
    if (message.id === undefined) return null;

    const reply = premiereRpcReply((await response.text()).trim(), message.id);
    if (!reply || reply.id !== message.id) throw new Error("Premiere returned no matching MCP response.");
    if (message.method === "tools/list" && reply.result && !reply.result.nextCursor) {
      reply.result.tools = [...(reply.result.tools ?? []), ...KIT_TOOLS];
    }
    if (message.method === "initialize") {
      session.id = response.headers.get("Mcp-Session-Id") ?? undefined;
      session.version = reply.result?.protocolVersion;
    }
    return reply;
  };

  while (Date.now() < expires) {
    fs.writeFileSync(`${queue}/heartbeat`, String(Date.now()));
    const requests: string[] = fs.readdirSync(queue).filter((name: string) => /^[a-f0-9]{32}\.request$/.test(name));
    for (const name of requests) {
      const path = `${queue}/${name}`;
      const prefix = path.slice(0, -8);
      let envelope: { client: string; message: PremiereRpc; expires: number };
      try {
        envelope = JSON.parse(fs.readFileSync(path, { encoding: "utf8", flag: "r" }));
        await fs.unlink(path);
      } catch {
        continue;
      }
      if (Date.now() >= envelope.expires * 1000) continue;

      let reply;
      try {
        reply = await forward(envelope.client, envelope.message);
      } catch (error) {
        reply = { jsonrpc: "2.0", id: envelope.message.id, error: {
          code: -32000, message: error instanceof Error ? error.message : "Premiere relay failed.",
        } };
      }
      if (Date.now() >= envelope.expires * 1000) continue;
      fs.writeFileSync(`${prefix}.response`, JSON.stringify(reply));
      fs.writeFileSync(`${prefix}.done`, "");
    }
    await new Promise<void>((resolve) => setTimeout(resolve, 250));
  }
});
