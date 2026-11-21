# premiere-mcp-kit

Connect any MCP client to Adobe Premiere Pro (Beta)'s built-in MCP server. The kit includes:

- a bridge that makes Premiere's server reachable from ordinary stdio MCP clients
- an agent skill for using the server's 68 tools well
- a complete, linked reference of every tool

## What's here

| Path | What it is |
|---|---|
| `bridge/premiere_mcp.py` | The stdio MCP server your client runs. It relays JSON-RPC through a private file queue |
| `bridge/PremiereMCPRelay.test.ts` | Runs inside Premiere Beta's DVA Test Host, forwards queued requests to Premiere's authenticated Assistant MCP endpoint, and writes the replies. It also serves extra `kit_*` tools through Premiere's UXP API: probe, save, playhead, clip markers and a script runner |
| `config/` | MCP client config examples (JSON and TOML) |
| `install.sh` | Installs the bridge to `~/.local/share/premiere-mcp-bridge` and links the skill |
| `skill/premiere-mcp/` | The agent skill: a short `SKILL.md` that points to topic `references/`, plus `scripts/` for captions (`transcript_to_srt.py`), filler and pause cuts (`cut_list.py`), relay status, keyboard shortcuts, and dumping or documenting the server |
| `docs/Premiere-MCP-Reference.md` | Every tool, with a plain-English summary, parameter tables, output fields and raw definitions |
| `docs/tool-summaries.json` | The plain-English summaries on their own |
| `docs/premiere-mcp-dump.json` | Raw `initialize`, `tools/list` and `resources/list` output from server v0.0.2, with the encrypted skill text removed |

## Why a bridge?

Premiere Beta serves MCP only to its own Assistant: over local HTTP, with a bearer token kept in Premiere's preferences. The relay script runs inside Premiere, so it can read that token at runtime and make the HTTP calls. The stdio bridge gives your client a normal MCP server. The two sides pass messages through `~/.local/share/premiere-mcp-bridge/queue/`, which must be mode `700`.

```
MCP client ──stdio──▶ premiere_mcp.py ──files──▶ queue/ ◀── PremiereMCPRelay.test.ts ──HTTP──▶ Premiere Assistant MCP
```

- **Security:** no token is ever written to disk, and only standard MCP methods are forwarded.
- **Restarts:** if the relay restarts, the bridge sets up a new session automatically.
- **Timeouts:** 8 s for `initialize`, 600 s for tool calls. A timed-out call may still finish inside Premiere.

## Setup

1. Run `./install.sh`. It links the skill into `~/.claude/skills` by default. Set `SKILLS_DIR=...` for another agent's skills folder, or pass `--no-skill` to skip it.
2. Add the `premiere` server to your MCP client. See `config/README.md`.
3. Open Premiere Pro (Beta), sign in to its Assistant, and run `~/.local/share/premiere-mcp-bridge/PremiereMCPRelay.test.ts` in the DVA Test Host. It runs for up to 12 hours.
4. Check it's alive: `cat ~/.local/share/premiere-mcp-bridge/queue/heartbeat` should show a timestamp updating every 250 ms.

## Kit tools (filling gaps in the built-in server)

The relay adds `kit_probeApi`, `kit_saveProject`, `kit_setPlayhead`, `kit_addClipMarkers` and `kit_runUxpScript` to the server's tool list. So far they've only been tested against a mock, because whether the Test Host exposes Premiere's `premierepro` module depends on the build. Run `kit_probeApi` first. Details: `skill/premiere-mcp/references/gap-fillers.md`.

## Regenerating the reference

```bash
python3 -I skill/premiere-mcp/scripts/dump_premiere_mcp.py /tmp/dump.json
python3 -I skill/premiere-mcp/scripts/build_reference.py /tmp/dump.json docs/Premiere-MCP-Reference.md docs/tool-summaries.json
```

See `skill/premiere-mcp/references/documenting.md` for writing new summaries with a cheap model.

## Notes

- **Encrypted skills:** the server's 9 built-in skills (`skill://premiere/<name>/SKILL.md`) are encrypted by Adobe and only Premiere's own Assistant can read them. This kit's skill replaces them, using what the tool definitions themselves say.
- **Beta software:** this depends on Premiere Beta internals (the DVA Test Host, `uxp` `hSLScripting.MCP`, the Assistant endpoint) that can change with any Beta build.
