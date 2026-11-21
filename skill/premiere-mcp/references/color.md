# Color

Color grades apply to **video clips only**. A grade is a nested tree (Premiere calls it NCX). Its nodes are addressed by `componentPath`, an array of ids from the root down.

## Read the tree first: `getColorEffect`

- **`target`:** `{type:"clip", sequenceId, nodeId}` or `{type:"sequence", sequenceId}`.
- **What comes back:** a recursive tree. Each node has `componentId`, `componentPath`, `matchName`, `displayName` and `params` (with `paramIndex` and the current values).
- **Compounds vs leaves:** nodes with a `compoundType` are compounds and also have `children`:
  - `colorEffect`: the root
  - `clipBucket`, `sequenceBucketColor`, `effectsGroup`: buckets
  - `colorAdjust`: Adjust, the tone and color sliders
  - `colorStyle`: a Style
  - `colorTexture`: Detail

  Leaves (filters, a LUT) have no `compoundType`.
- **`attached:false`** means the target has no grade yet.

## Change it: `editColorEffect`

Send a batch of `requests:[{target, op, ...}]`. The whole call is one undo step, and each request reports its own error.

| op | What it does | Needs |
|---|---|---|
| `add` with no `componentPath` | Attaches the default root grade. Running it twice is safe | `target` |
| `add` with `componentPath` | Inserts children into that compound (usually a bucket) | `children:[...]` |
| `changeparam` | Sets static parameter values | `componentPath` to the effect, `params:[{paramIndex, value}]` |
| `group` (create) | Binds clips into one shared grade | `groupName`, `operation` (the seed grade), `additionalClips` |
| `group` (join) | Adds clips to an existing group | `componentPath` to the effectsGroup, `additionalClips` |
| `ungroup` | Detaches the target and any listed clips | `componentPath` to the effectsGroup |
| `zone` | Works on hue or exposure zones | `componentPath`, `zoneAction` |
| `remove` | Without `componentPath`, removes the whole grade. With it, removes one operation or style module | |

**Children for `add`:**
- `{compoundType:"colorAdjust", name:"Warm look"}` adds an Adjust.
- `{compoundType:"colorStyle", name:"Film", children:[{module:"<matchName>"}]}` adds a Style holding modules. Module matchNames come from **`getColorStyles`**.
- `{filterMatchName:"AE.ADBE LUT Transform", name:"Show LUT"}` adds a LUT.
- Adjust, Style and LUT operations require a `name`. Modules inside a Style don't take one.

**Gotchas:**
- A LUT goes **directly in the bucket, never inside a Style**.
- Style modules are leaves, so nothing can be added inside them.
- Wrap a top-level componentId as `[id]` to use it as a path.
- `changeparam` values take the same shapes as effect values: a number, a boolean, `{r,g,b,a}`, `{x,y}`.
- Workflow: `add` (attach) → reread with `getColorEffect` to find the bucket's path → `add` children → reread → `changeparam`.

**Zones:**
- `hueZoneCreate` (takes a saturated `color` as `{r,g,b}` 0–1; near-grey colors are rejected) and `hueZoneRemove` (takes `hue` in degrees) work on a **Color Shift** effect.
- `exposureZoneCreate` (takes `direction` `shadow` or `highlight`) and `exposureZoneRemove` (takes `zone`, such as `Highlights` or `Darker`) work on a **Color And Contrast** effect inside an Adjust.
- `reanalyze` recomputes zones from the current frame.

**Groups:**
- `additionalClips` must be in the same sequence as the target.
- A clip can belong to several groups.
- Joining a group a clip is already in does nothing and reports `alreadyInGroup`.

## Other color tools

- **`getColorClipMetadata`** reads Color page Clip Grid data for timeline clips: scene, shot, log note, tape name, `isGraded` and more.
- **`getColorManagementSettings` / `setColorManagementSettings`** take `requests[]` with `type`:
  - `clip`: Sequence Clip settings, plus the master clip's settings
  - `masterClip`: Source Clip settings (input LUT, media color space override, preserve RGB), which change **every use** of the clip
  - `sequence`: working and output color space, tone mapping, gamut compression, color setup preset

  Notes:
  - Each sequence request sets **exactly one** setting.
  - Read first; the response says which controls can be edited.
  - Tone mapping and gamut compression need an input wider than the working color space.
