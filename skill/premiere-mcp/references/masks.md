# Masks

## Create: `createMask` (object masks)

- **`time`** must be a sequence time where the object is visible.
- **`objectMaskParams.points`** are **normalized 0–1 frame coordinates**, in the same space as `renderFrame`. How many points you give sets the mode:
  - **1 point:** a click on the object (a seed).
  - **2 points:** opposite corners of a box.
  - **3 or more:** the corners of a polygon.
- **`qualityMode`:** `smooth` (the default) or `sharp`, which gives hard binary edges.
- **Where the mask goes:** by default it's **unassigned**, floating on the clip and affecting nothing yet. Attach it with one of:
  - `asAlphaMatte:true`, which puts it under Opacity
  - `parentComponentId`, a top-level effect
  - `parentComponentPath`, preferred for nested hosts such as a color Adjust (take the path from `getColorEffect` or `getMasks`)
- **Picking points:** first call `renderFrame` at that time, look at the image, and choose points from where the object actually sits.

## Inspect: `getMasks`

- Takes `sequenceId` and `nodeIds` (video clips).
- `includeParams:true` adds every parameter, with the `paramIndex` values that `editMask` uses.
- `includeBoundingBox:true` adds the mask's region at `time`, normalized to the sequence frame.
- Results are paginated, and each mask carries `componentIndex` plus the address of its host.

## Edit: `editMask`

- Address the mask with `componentIndex` plus its parent fields, **exactly as `getMasks` reports them**. Omit both parent fields for an unassigned mask.
- `operation:setParams`: takes `params:[{paramIndex, value}]` and/or `inverted`.
- `operation:move`: takes `destination`:
  - `effect`, plus a destination parent id or path
  - `opacity`, which makes it an alpha matte
  - `unassigned`
- `operation:delete`.

## Track: `trackMask`

- **`direction`:** `bidirectional` (the default; use it for the whole clip), `forward` or `backward`.
- **`time`** is where tracking starts. If omitted, it starts at the playhead.
- **On success, trust the result.** Don't render frames to check it.
- **A partial span can be intentional.** Don't run it again to extend coverage unless the user asks.
