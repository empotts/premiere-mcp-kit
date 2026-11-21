# Timeline editing

## Reading the timeline

- **`getSequenceStructure`** returns tracks and clips with timeline start and end, source in and out, names, and a type for each item (graphic, nested sequence, adjustmentLayer…). It also shows the multicam `cameraIndex`.
  - Use `limit:0` for a summary, `trackFilter` to show one track type, and `startTime` to seek.
- **`getTrackItemProperties`** returns name, muted, color and timing for specific `nodeId`s.

## Placing clips: `insertClipsToSequence`

- **`startTime`** is `{seconds}`, `"append"` (after the end of the sequence), or `"chain"` (the default, which goes right after the previous clip in the same call).
- **`mode`** is `"overwrite"` (the default) or `"insert"`, which ripples later clips along.
- **Three-point edits** take one call: `sourceInPoint` + `sourceOutPoint` + `startTime`.
- **`tracks`** takes at most one entry per media type, and **only the listed types get placed**. To place video only on V2: `tracks:[{trackType:"video",trackIndex:1}]`. If you omit it, every media type goes on track 0.
- **J- and L-cuts:** insert the same `itemId` twice, once with only the audio track and once with only the video track, at offset start times.
- **An empty sequence whose settings don't match the clip** keeps its own settings and reports `sequenceSettingsMismatch`. Pass `matchSequenceSettingsToClip:true` to change the sequence to match first, which becomes a separate undo step.
- The result's `insertedItems[]` already contains the new `nodeId`s, so you don't need to reread the timeline.

## Razor: `razorTrackItems`

- `times:[{time:{seconds}}]` cuts **every** track at that time.
- To limit a cut, use **either** `mediaType` **or** `tracks` per entry, never both.
- Nothing moves or gets removed. The cut pieces get new `nodeId`s, so call `getSequenceStructure` again before acting on them.
- Removing a section takes four steps: razor at both edges, reread the timeline, then `deleteTrackItems` the middle piece with `ripple:true`.

## Trim: `trimTrackItems` (the quirkiest tool)

- `newStartTime` is the head (in point) and `newEndTime` is the tail (out point), **both as sequence positions** rather than source times.
- **All trims in one call are checked against the original state.** Trims that depend on each other must go in separate, consecutive calls.
- `ripple:false` (the default) changes only that clip's edges, so it can collide with the neighboring clip. `ripple:true` shifts everything after it.
- "Fully blocked" means the edge can't move even one frame. The causes are a neighboring clip (without ripple), running out of source media, or a change smaller than a frame.
- Frame snapping happens silently. Read the actual times in the success entry.
- `trimLinked` defaults to true, so linked audio and video trim together.

## Move or copy: `moveOrCopyTrackItems`

- **Copies and moves take different destinations:** a move (`copy:false`) takes exactly one, and a copy can take several.
- **Time:** use `timeOffset` (relative) **or** `targetStartTime` (absolute).
- **Track:** use `videoTrackDelta`/`audioTrackDelta`/`dataTrackDelta` (relative) **or** `targetVideoTrack`/`targetAudioTrack`/`targetDataTrack` (absolute, 0-based). Video and audio are set separately.
- `overlapMode` is `overwrite` (the default) or `insert`, which ripples later clips along.
- `linked` defaults to true.
- Destinations can be in another sequence or another open project.
- Fails with `track_locked` if the source track or a destination track is locked. Copying from a locked track is allowed.

## Delete

- **`deleteTrackItems`** lifts by default and leaves a gap. `ripple:true` closes the gap. `deleteLinked` defaults to true.
- **Transitions are removed with `removeTransitions`**, which takes transition `nodeId`s.

## Tracks

- **`addTracksToSequence`** takes `trackType` (`video`, `audio`, `audioSubmix` or `data`) and `count` (1–100). `trackIndex` sets where they go; omit it to append. Audio tracks default to stereo.
- **`deleteTracks`** can't delete the last video or audio track.

## Clip properties and multicam

- **`setTrackItemProperties`** sets `name` (the timeline name only), `color`, `muted` or `cameraIndex`.
- **`cameraIndex` is 0-based** (camera 1 in Premiere is index 0). It affects only that video instance, not linked audio.
- **To switch cameras at specific times:**
  1. `razorTrackItems` on the multicam video track at each switch time.
  2. Reread `getSequenceStructure` to get the new segment `nodeId`s.
  3. `setTrackItemProperties` with `cameraIndex` on each segment.
- **`createMulticamSourceSequence`** needs at least 2 clips. The first video clip sets the sequence's settings. `syncMethod` is `start` (the default), `timecode` or `audio`; `audioChannel` applies to audio sync only.
- **`setLabelColors`** works on project items (`itemId`) or timeline clips (`sequenceId` + `nodeId`).

## Markers and in/out points

- **`manageMarkers`** takes `action` `add` (needs `time`), `update` or `remove` (both need `guid`).
  - You can only write `Comment`, `Chapter` and `Segmentation` markers.
  - It writes **sequence** markers only.
- **`getMarkers`** reads sequence markers, or clip markers when given a clip `itemId`.
- **`setInOutPoints`** takes `action` `setIn`, `setOut`, `setInOut`, `clearIn`, `clearOut` or `clearInOut`. It only sets marks and never trims. Read marks back with `getInOutPoints`.

## Other

- **`autoReframe`** duplicates a sequence at a new aspect ratio (`{numerator,denominator}`) and returns once the analysis has *started*. The new sequence keeps updating in the background.
- **`createSequences`** with `clipIds` matches the source's settings. Without them it makes an empty sequence, which `presetPath` (`.sqpreset`) or explicit settings can configure.
  - Allowed frame rates: 23.976, 24, 25, 29.97, 30, 48, 50, 59.94 and 60.
