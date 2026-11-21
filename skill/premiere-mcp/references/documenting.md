# Documenting the server

## Get everything: ask the server directly

Tool search in an MCP client usually shows only each tool's description and input schema. It drops `title`, `annotations` (readOnly, destructive, idempotent and openWorld hints), `_meta.keywords` and `outputSchema`. For the full picture, talk to the bridge over raw JSON-RPC:

```bash
python3 -I scripts/dump_premiere_mcp.py dump.json      # needs Premiere + relay running
python3 -I scripts/build_reference.py dump.json Premiere-MCP-Reference.md [summaries.json]
```

- **The dump script** runs `initialize`, then `tools/list`, `resources/list`, `resources/templates/list` and `prompts/list` (following every page), then `resources/read` on each resource.
  - Set `PREMIERE_MCP_BRIDGE` to use a bridge somewhere other than `~/.local/share/premiere-mcp-bridge/premiere_mcp.py`.
- **The build script** writes:
  - server info and a contents list with anchor links
  - links between tools wherever one tool's description names another
  - a parameter table per tool, with nested fields flattened (`clips[].startTime`)
  - collapsible blocks for the output fields and the raw JSON
  - the skills as a name and URI table only

## Plain-English summaries with a cheap model

1. Split the tools into about 4 batches of 17, including only name, title, description, annotations and parameter names, types and descriptions.
2. Run the batches in parallel on a cheap model (in Claude Code, `Agent` with `model:"haiku"`). Ask for `{"toolName": {"summary": "...", "keyInputs": "..."}}`: 2–4 sentences for an editor, the key inputs in plain words, whether it's read-only or destructive, and nothing invented.
3. Merge the batches. Check that every tool name is present, with no extras, and spot-check a few against the official text.
4. Pass the merged file as the third argument to `build_reference.py`.

## What went wrong the first time

- **The encrypted skill text went in "verbatim for completeness".** It added about 100 KB of unreadable `AGENC1.…` tokens, and the user called it garbage. List skills by name and URI only.
- **The full reference is about 600 KB,** mostly raw JSON. People reading it want the plain-English layer. Offer a short summaries-only version for reading, and keep the full one for looking things up.
- **A hardcoded date** went into the generated doc. Use the date of the dump.
- **Tool search found only about 50 of the 68 tools,** so a list built from search results alone would have been incomplete. The raw dump is the source of truth.
