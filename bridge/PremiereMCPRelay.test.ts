setExpectedRuntime(721, "minutes");

type PremiereRpc = { id?: number | string | null; method?: string; result?: { protocolVersion?: string }; error?: unknown };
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
