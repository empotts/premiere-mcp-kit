# Connection and troubleshooting

## How the bridge works

```
MCP client ──stdio──▶ premiere_mcp.py ──files──▶ ~/.local/share/premiere-mcp-bridge/queue/
                                                              ▲
Premiere Beta DVA Test Host running PremiereMCPRelay.test.ts ─┘──HTTP──▶ Premiere's built-in Assistant MCP endpoint
```

- **`premiere_mcp.py`** (stdio MCP server) writes each JSON-RPC message to `queue/<32-hex>.new`, then renames it to `.request` and waits for `.response` plus `.done`.
  - The queue must be a directory owned by you with mode `700`, or the bridge refuses to start.
  - Timeouts: 8 s for `initialize`, 600 s for everything else.
- **`PremiereMCPRelay.test.ts`** runs inside Premiere Beta's DVA Test Host (UXP).
  - It reads Premiere's Assistant preferences (local URL plus bearer token) at runtime. No secret is stored on disk.
  - Every 250 ms it picks up `.request` files, forwards them over HTTP and writes the replies.
  - It touches `queue/heartbeat` on every loop. It stops after 12 hours.
- **Methods allowed through:** `initialize`, `ping`, `notifications/initialized|cancelled`, `tools/list|call`, `resources/list|templates/list|read`, `prompts/list|get`. Anything else returns -32601.
- **Re-initializing:** if the relay restarts mid-session, the bridge sees "Start a new MCP session after restarting the Premiere relay." or HTTP 404. It replays the saved `initialize` and retries the call once, so a restart is usually seamless.

## Checklist when calls fail

Run `python3 -I scripts/relay_status.py` first. It checks the heartbeat and the queue permissions and says what to fix.

1. **Is Premiere Beta open, with the relay test running in the DVA Test Host?**
   - Check that the heartbeat is recent: `cat ~/.local/share/premiere-mcp-bridge/queue/heartbeat` (epoch ms). Compare it with `python3 -c 'import time;print(int(time.time()*1000))'`.
   - A gap of more than a few seconds means the relay isn't running. Ask the user to start it again; it stops after 12 h.
2. **"Premiere Beta's authenticated Assistant endpoint is unavailable."** Premiere's Assistant isn't signed in or enabled, or its URL isn't a localhost `/premiere/assistant/mcp` address.
3. **"The Premiere bridge queue must be private…"** Fix it with `chmod 700 ~/.local/share/premiere-mcp-bridge/queue`.
4. **Stale `.response`/`.done` files** left in the queue are harmless leftovers from timed-out calls.
5. **Never symlink the bridge.** The queue path comes from the script's resolved location, and the relay hardcodes `~/.local/share/premiere-mcp-bridge/queue`. Install by copying (see the repo's `install.sh`).

## Timeouts and retries

A timeout means the bridge stopped waiting, not that Premiere stopped working. The call may still finish.

- Before retrying a write, read the current state: `getSequenceStructure`, `getProjectItems`, `getMarkers`, `getAppliedEffects` or `getProgress`.
- Exports and renders can be slow. Prefer `exportMedia` with `mode:'ame'` for long renders; it returns once the job is queued.

## Tool loading (clients with deferred tools, such as Claude Code)

- The tools are deferred and can still be connecting at session start.
- `ToolSearch` with the query "premiere" loads about 50 of the 68. Load the rest by name: `select:mcp__premiere__razorTrackItems,mcp__premiere__trimTrackItems,...`.
- Don't tell the user a tool doesn't exist until a by-name search fails.
- The 18 tools most often left behind by a keyword search: moveOrCopyProjectItems, moveOrCopyTrackItems, razorTrackItems, readTextDataFromFile, removeEffects, removeTransitions, renameProjectItems, renderFrame, setColorManagementSettings, setEffectParameters, setGraphicsProperties, setInOutPoints, setLabelColors, setTrackItemProperties, trackMask, trimTrackItems, universalSearch, writeTextDataToFile.
