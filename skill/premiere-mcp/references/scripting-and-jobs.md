# Scripting and background jobs

## `executeMCPScript`

- Runs the body of an async JavaScript function that can call `await callMCPTool(name, params)` (the server's own tool names, such as `getSequenceStructure`; confirm with `getTypeScriptDefinitions`).
- Only the script's `return` value comes back, which saves round trips and context on loops ("rename every clip in bin X", "razor at every marker").
- The tool description says to load the server's `programmatic-tool-calling` skill first. **That skill is encrypted and can't be read**, so use **`getTypeScriptDefinitions`** (`names:[...]`, `includeDescriptions:true`) for the exact parameter and result types instead.
- **It can make changes** (it's flagged destructive). Script only the steps you'd have done by hand, keep writes batched inside the script, and return a summary that includes any per-item errors.
- A long script still has to finish within the bridge's 600 s timeout.

Example:
```js
const seq = "<sequenceId>";
const s = await callMCPTool("getSequenceStructure", { agentProjectId: "<pid>", sequenceId: seq, trackFilter: "video" });
// ... compute ...
return { clips: s.items?.length };
```
Check result field names against `getTypeScriptDefinitions` rather than guessing.

## Background jobs and `getProgress`

- **Async tools:** `createTranscript`, `exportMedia` with `mode:'ame'`, and `autoReframe` (whose analysis keeps running after the tool returns).
- **`getProgress`** takes the progress ID (a GUID) and returns a `status` (`inProgress`, `complete`, `cancelled`, `failed`, `paused` or `unknown`) and `progress` (0–1).
- **Poll with `delaySeconds`** (up to 60) so the server waits for you, instead of polling in a tight loop.
- **For transcripts without a progress ID,** call `getTranscript` again (`limit:0` is cheap) to see whether it's ready.
