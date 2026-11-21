---
name: premiere-mcp
description: How to use the Adobe Premiere Pro MCP server (mcp__premiere__* tools) well, and how to extract or document its tools and skills. Use when editing in Premiere through the MCP (timelines, clips, trims, multicam, transcripts, search, effects, color, masks, graphics, import, export), when a Premiere tool call times out or the server isn't responding, when deciding whether a Premiere task needs computer use instead, or when the user wants a list, reference doc or summary of the Premiere MCP's tools or skills.
---

# Premiere MCP

The `premiere` MCP server drives Adobe Premiere Pro (Beta): "Premiere MCP Server" v0.0.2, with 68 tools and 9 encrypted skills. It reaches Premiere through a local file-queue bridge that only works while a relay script runs in Premiere's DVA Test Host. See `references/connection.md`.

## Rules that apply to every call

1. **Orient first.** Call `getEditingContext` (active sequence, playhead, selection, monitors), then `getOpenProjects` for the `agentProjectId` that almost every tool requires.
2. **Never invent IDs.** There are four kinds, and mixing them up is the most common mistake. See `references/ids-and-conventions.md`.
3. **Times are always `{ "seconds": n }`** objects, never bare numbers. Track indexes are 0-based within each track type (V1 = video 0, A1 = audio 0).
4. **Batch.** Most write tools take arrays, apply them as one undo step, and report per-item errors without aborting the rest. Check `errorCount` and `results` after every write.
5. **Reread after structural edits.** A razor, trim, move, insert or delete can invalidate `nodeId`s. Call `getSequenceStructure` again before the next edit.
6. **A timeout is not a failure.** The call may still be running in Premiere. Read the state before retrying a write.
7. **Know the gaps.** The built-in tools have no save, undo, playhead control, keyframes, speed changes, nesting, MOGRTs or caption editing. First try the gap fillers: the `kit_*` relay tools (run `kit_probeApi` first) and the scripts in `scripts/` (see `references/gap-fillers.md`). If nothing covers it, say so and suggest computer use (see `references/limitations.md`) instead of faking it.
8. **The server's skills are encrypted** (`AGENC1.…` tokens). Don't try to decode them, and never paste the tokens into anything a user will read.

## Which reference to read

| Task | Read |
|---|---|
| Setup, the bridge, timeouts, "Premiere Beta did not respond" | `references/connection.md` |
| itemId vs nodeId vs componentId, pagination, colors, error shape | `references/ids-and-conventions.md` |
| Placing clips, razor, trim, move or copy, delete, tracks, multicam, markers, in/out | `references/timeline-editing.md` |
| Transcripts, captions, `universalSearch` query syntax | `references/transcripts-and-search.md` |
| Effects, parameters, transitions, paste attributes | `references/effects-and-transitions.md` |
| Color grades (`editColorEffect`), color management | `references/color.md` |
| Object masks, mask tracking | `references/masks.md` |
| Text graphics | `references/graphics.md` |
| Import, bins, subclips, synthetic media, metadata, export, `renderFrame`, files | `references/project-media-export.md` |
| `executeMCPScript`, background jobs, `getProgress` | `references/scripting-and-jobs.md` |
| Save, playhead, clip markers, UXP scripts (`kit_*`); captions from a transcript, filler/pause cuts, relay status, undo by keyboard shortcut | `references/gap-fillers.md` |
| What the MCP can't do; when to suggest computer use or manual steps | `references/limitations.md` |
| Dumping or documenting the server, summaries, what went wrong before | `references/documenting.md` |

The full tool reference, with a plain-English summary of every tool, is `docs/Premiere-MCP-Reference.md` in the premiere-mcp-kit repo. Regenerate it with `scripts/` as described in `references/documenting.md`. Search it by tool name when a reference doesn't cover a parameter.
