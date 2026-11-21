# Project, media, files and export

## Finding things

- **`getProjectItems`**: a flat list of name, path, `itemId`, `type` (`bin`, `clip` or `sequence`) and `parentId`.
  - Filter with `type` and/or a `path` glob (`Footage/*`, `**/*Interview*`), or pass `itemIds` to look items up directly.
- **`getClipMetadata`**: `mode:"discover"` (optionally with a regex `pattern`) lists the fields that have values. `mode:"select"` with `fields` returns those values.
  - Built-in fields include duration, frameRate, codec, width and height, filePath and colorSpace.
  - Names with a `:` are read from the clip's file metadata (XMP), for example `dc:title` or `xmp:CreateDate`.
- **`getProjectInfo`**: name, path, settings and scratch disks.
- **`browseDirectory`**: lists one folder level on disk (an absolute path), up to 200 entries per page. Use it to find media before importing.
- **`universalSearch`**: search by what's on screen, sounds, spoken words or metadata. See `transcripts-and-search.md`.

## Importing

- **`importFiles`** takes absolute `filePaths` and an optional `targetBinId`.
- **After Effects projects (`.aep`) need `importAfterEffectsProject`, not `importFiles`.** Choose the composition by `compName` **or** `compIndex`. If neither is given, the file must contain exactly one composition.

## Organizing

- **`createBins`** takes `names[]` and an optional `parentId`.
- **`moveOrCopyProjectItems`:**
  - `copy:false` moves an item into another bin and needs `parentId`.
  - `copy:true` duplicates it **in the same bin** and needs a new `name`.
- **`renameProjectItems`** takes `[{itemId, name}]`. Everything is checked first, then renamed in one step.
- **`setLabelColors`** applies to project items or timeline clips.
- **`deleteProjectItems`** never deletes media on disk.
  - Items still used in a sequence are **skipped** and returned in `inUseItems` with the sequences that use them.
  - To delete one of those, first remove its clips from the timeline with `deleteTrackItems`.

## Making media

- **`createSubClips`** takes `{itemId, inPoint, outPoint, name, restrict}`, with times as **source-media** seconds.
  - `restrict` defaults to true, which locks trimming to the subclip's range.
- **`createSyntheticMedia`** makes `adjustmentLayer`, `barsAndTone`, `blackVideo`, `colorMatte` (RGB 0–255), `transparentVideo` or `countingLeader`.
  - Each type has its own settings block. `mediaParams` defaults to the project's settings.
- **`interpretFootage`** changes how the project reads a master clip: frame rate (for example, conform 60 fps footage to 24 for slow motion), pixel aspect ratio, field order, alpha and pulldown removal.
- **`createSequences`** and **`createMulticamSourceSequence`**: see `timeline-editing.md`.

## Looking at frames: `renderFrame`

- **What it renders:** given a sequence `itemId`, the composited timeline frame. Given a clip `itemId`, the raw source frame.
- **Size:** `width` and `height` default to 640×360, up to 1568 px.
- **Returns** a lossless PNG. Use it to check a look, or to pick mask points.
- **Don't use it to verify `trackMask`.**

## Files

- **`writeTextDataToFile`** writes **only** to the Assistant subfolder of Premiere's Capture-and-Generate scratch folder. It returns the absolute path.
  - `fileName` must be a plain filename with no folders. Any extension is allowed, such as `.srt` for captions.
  - The limit is 128 KB, and an existing file is **never overwritten**, so pick a unique name.
- **`readTextDataFromFile`** reads a UTF-8 file from any absolute path, up to 128 KB per call.
  - Page through big files with `startChar` and `lengthChar` (counted in characters). `remainingChar` says how much is left.

## Export: `exportMedia`

- **`preset`** is a `presetId` from **`getExportPresets`**, or a path to an `.epr` file.
  - Filter presets with `format` (`h264`, `quicktime`), `nameContains` (`prores`) and `scope`.
  - HEVC presets aren't listed.
- **`mode`:**
  - **`direct`** (the default): renders inside Premiere and blocks until the file is written. **Sequences only.** Long renders can hit the bridge's 600 s timeout, even though the export keeps going.
  - **`ame`**: queues the job in Adobe Media Encoder, which must be installed, and returns `queued` right away. Works for clips too. **Needs an `.epr` file path, not a presetId.**
- **`exportRange`:** `full` (the default) or `inToOut` (the work area if one is set, otherwise the in/out points).
- **`outputPath`:** the folder must already exist, and the file extension should match the preset.
