# Effects and transitions

## The read → add → set loop

1. **`getAvailableEffects`**: `mediaType` (`video` or `audio`) is required. Narrow it with `resultType` (`effects`, `transitions` or `all`) and `nameFilter` (a substring of the name).
   - **For audio effects, pass the target `sequenceId` + `nodeId` + `agentProjectId`.** The list then depends on the clip's channel layout, and some effects don't fit some layouts.
   - Prefer effects without "(Legacy)" in the name unless the user asks for a legacy one.
2. **`addEffects`** takes `effects:[{matchName}]`. Duplicates are allowed, and each entry adds a new copy. The whole call is atomic and one undo step, and it returns the new `componentId`s.
3. **`getEffectParams`** takes `componentIds`. Note each parameter's `paramIndex` and the **shape** of its current value.
4. **`setEffectParameters`** takes `effects:[{componentId, params:[{paramIndex, value}], enabled}]`. Each entry needs `params` and/or `enabled`. `enabled:false` bypasses the effect without removing it.
   - `value` is a number, a boolean or an object, shaped like the value you read (`{x,y}`, `{r,g,b,a}`, …).
   - **Static values only:** no tool sets keyframes.

**Target:** use `sequenceId` + `nodeId` (one timeline instance) **or** `itemId` (the master clip, which changes every use).

**`getAppliedEffects`** lists what's already on a clip, including built-in components such as Motion, Opacity and Volume.

## Removing: `removeEffects`

- Works only on catalog effects, the ones added from the effects list.
- Built-in, nested, archived, panner and special master-clip components **can't be removed**. To turn one off, set its parameters, or `enabled:false` where that's allowed.

## Copying a look: `copyTrackItemAttributes`

- Works like Paste Attributes: copies from one source clip to many destination clips.
- `attributes` chooses what to copy: `motion`, `opacity`, `timeRemapping`, `masks`, `audioPanner`, `videoEffects`, `audioEffects`. Everything defaults to true.
- `scaleAttributeTimes` (default true) stretches keyframes to fit each destination's length.
- This is the only way to carry existing keyframes over to other clips.

## Transitions: `addTransitions`

- Takes one `matchName` (from `getAvailableEffects` with `resultType:'transitions'`) for the whole call, plus `placements[]`.
- **Each placement targets a cut in one of two ways:**
  - **A clip edge:** `nodeId` + `edge` (`start` or `end`).
  - **A position:** `trackType` + `trackIndex` + `time`.
- `duration`, `alignment` (`center`, `start` or `end`) and `singleSided` can be set for the whole call and overridden per placement. `singleSided` requires `start` or `end` alignment.
- **Short media handles:** by default the duration is shortened to fit. `allowInsufficientMedia:true` holds frames instead.
- Results show both the requested and the applied duration and alignment, which can differ.
- **`getAppliedTransitions`** takes clip `nodeId`s and returns the transitions on their edges.
- **`removeTransitions`** takes the *transition* `nodeId`s.
