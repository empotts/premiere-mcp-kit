# IDs and conventions

## The ID types (don't mix them up)

| ID | What it names | Where it comes from | Used by |
|---|---|---|---|
| `agentProjectId` | An open project | `getOpenProjects` | Nearly every tool. Not used by `getEditingContext`, `getOpenProjects`, `getProgress`, `browseDirectory`, `readTextDataFromFile`, `writeTextDataToFile`, `universalSearch`, `getExportPresets`, `getTypeScriptDefinitions` or `executeMCPScript` |
| `itemId` / `sequenceId` | A project panel item (clip, bin or sequence). A sequence's id **is** its itemId | `getProjectItems`, `getEditingContext`, or the results of create/import tools | Project tools, `getTranscript`, `getMarkers`, `exportMedia`, `renderFrame`, master-clip effects |
| `nodeId` (integer) | One clip instance on the timeline (also transitions and graphics) | `getSequenceStructure`, or `insertedItems` returned by `insertClipsToSequence` | Timeline tools, always paired with `sequenceId` |
| `componentId` (integer) | One effect on a clip | `getAppliedEffects`, `addEffects` | `getEffectParams`, `setEffectParameters`, `removeEffects` |
| `componentPath` (int[]) | A node in a nested color or mask tree | `getColorEffect`, `getMasks` | `editColorEffect`, mask tools. Wrap a top-level id as `[id]` |
| `componentIndex` | A mask | `getMasks`, `createMask` | `editMask`, `trackMask` |
| `paramIndex` | One parameter of an effect, mask or color node | `getEffectParams`, `getMasks` (`includeParams`), `getColorEffect` | Set operations |
| progress ID (GUID) | A background job | Tools that start async work | `getProgress` |

**The "exactly one of" targets.** Effect tools take either `sequenceId` + `nodeId` (a timeline instance) or `itemId` (the master clip, which affects every use). Pick the timeline instance unless the user wants every use changed.

**`nodeId`s go stale** after a razor, a ripple, a move or a delete. Call `getSequenceStructure` again before the next edit.

## Value shapes

- **Time:** `{ "seconds": 12.5 }`. Results report the actual frame-snapped time, which can differ silently from what you asked for.
- **Tracks:** `{ "trackType": "video"|"audio"|"data", "trackIndex": 0 }`. The index is 0-based within each type, so V1 is video 0 and A2 is audio 1. Some tools also take `audioSubmix`.
- **Effect parameter values:** a number, a boolean, or an object whose keys match what `getEffectParams` shows for that parameter (`{x,y}`, `{r,g,b,a}`). Copy the shape from the read.
- **Label colors:** use `colorIndex` 0–15 or `colorLabel` (not case-sensitive, and custom names are respected): 0 Violet, 1 Iris, 2 Caribbean, 3 Lavender, 4 Cerulean, 5 Forest, 6 Rose, 7 Mango, 8 Purple, 9 Blue, 10 Teal, 11 Magenta, 12 Tan, 13 Green, 14 Brown, 15 Yellow.
- **Marker colors** use separate English names: Green, Red, Blue, Yellow, Cyan, Magenta, Orange.

## Pagination

Paginated tools: `getProjectItems`, `getSequenceStructure`, `getTranscript`, `getMarkers`, `getClipMetadata`, `getMasks`, `browseDirectory`, and `getExportPresets` (which uses `offset` instead of a cursor).

- Omit `cursor` on the first call.
- Pass `nextCursor` back unchanged, with every other parameter the same.
- `limit: 0` returns only counts or a summary, which is a cheap way to size a job first.
- `startTime` seeks on the first call and is ignored once a cursor is present.

## Errors and undo

- Batch writes report errors per item (`results[]`, `errorCount`) and keep going. Always check them, because a call that "succeeded" may have skipped items.
- Some tools validate everything up front and change nothing if anything fails (`editTranscript`, `renameProjectItems`). Their error messages start with stable codes such as `OUT_OF_RANGE`.
- A batch is one undo step, so one call with 20 items is easier for the user to undo than 20 calls.
- Every output carries `_meta.trackingId`, which you can ignore.
