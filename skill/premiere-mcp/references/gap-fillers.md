# Gap fillers: kit tools and helper scripts

These fill some of the gaps listed in `limitations.md`. Try them before suggesting computer use.

## Relay tools (`kit_*`)

The repo's relay (`PremiereMCPRelay.test.ts`) adds these tools to `tools/list`. In clients that namespace tools they appear as `mcp__premiere__kit_*`. The relay runs them itself through Premiere's UXP `premierepro` API instead of sending them on to Premiere's built-in server.

**Status: tested against a mock only.** Whether the Test Host lets the relay load `premierepro`, and which methods exist, depends on the Premiere build. Always start with the probe.

| Tool | Fills | Notes |
|---|---|---|
| `kit_probeApi` | Nothing; it's a check | Reports whether `premierepro` loads, every class with its static and prototype methods, the active project and sequence, and `codeGeneration` (whether `kit_runUxpScript` can run). **Call it once per session before any other kit tool**, and check the method names before scripting |
| `kit_saveProject` | No save | Saves the active project. Offer it before and after big batches |
| `kit_setPlayhead` | No playhead control | Takes `seconds` and an optional `sequenceName`. Useful before `trackMask` with no `time` |
| `kit_addClipMarkers` | Clip markers were read-only | Finds the clip by exact project item name, which must be unique. **Experimental:** confirm with `getMarkers` on the clip's `itemId` |
| `kit_runUxpScript` | Anything else the UXP API supports | Runs an async function body with `ppro`, `uxp` and `require` in scope. Destructive; see below |

If a kit tool returns "…has no premierepro X. Run kit_probeApi.", that feature isn't in this build. Fall back to `limitations.md`.

### Using `kit_runUxpScript` safely

1. **Probe first,** and use only class and method names the probe listed. Don't trust remembered API names; the Beta changes.
2. **Make every change one undo step:**
   ```js
   const project = await ppro.Project.getActiveProject();
   await project.lockedAccess(() => {
     project.executeTransaction((ca) => { ca.addAction(/* someObject.createXxxAction(...) */); }, "Kit: describe change");
   });
   return { ok: true };
   ```
3. **Return plain data** (names, numbers, strings), not UXP objects.
4. **Afterwards, reread through the built-in tools** (`getSequenceStructure`, `getEffectParams`, …) to confirm the change. UXP and MCP use different IDs, so match things by sequence name, track index and clip start time, not by `nodeId`.
5. **Candidates worth probing for:**
   - keyframes: `ComponentParam` methods mentioning `Keyframe` or `TimeVarying`
   - track lock or mute: track classes
   - relinking: `ClipProjectItem` methods mentioning `MediaFilePath`
   - Only use the ones the probe shows.

### Before reaching for a kit tool

- **Enable/disable video clips:** `getSequenceStructure` describes `muted` as "muted (audio) / enabled (video)". So `setTrackItemProperties` `muted` *may* toggle a video clip's Enable state. Check it on one clip first.

## Helper scripts (`scripts/`)

All of them run locally with `python3 -I`. The transcript scripts read **saved `getTranscript` results**. Save every page of `detail:'words'` (or `'spec'`) output to JSON files, either the full tool result or just its payload.

### `transcript_to_srt.py`: captions from a transcript

```bash
python3 -I scripts/transcript_to_srt.py page1.json page2.json -o captions.srt --offset 12.5 --drop-fillers
```

- **Cue rules:** up to 42 characters per line and 2 lines per cue, 1–6 seconds per cue. A new cue starts after a 0.8 s pause or a sentence end. All of these are adjustable.
- **`--offset`** converts clip time to sequence time: offset = the clip's `startTime` minus its `sourceInPoint`, both from `getSequenceStructure`. Use `--from` and `--to` to caption only the part of the clip that's used.
- **Getting it into Premiere:** save the `.srt` locally, or send its text to `writeTextDataToFile` (limit 128 KB) when only Premiere can see the destination. Then `importFiles` it.
  - Whether `.srt` import creates a caption track this way **hasn't been tested yet**. If it fails, give the user the file to import with File > Import.

### `cut_list.py`: remove filler words and long pauses

```bash
# 1) Review the cuts (clip time):
python3 -I scripts/cut_list.py words.json --silence 0.8
# 2) Map them to the timeline and write a dry-run script:
python3 -I scripts/cut_list.py words.json --silence 0.8 --clip-start 10 --source-in 3.2 --source-out 95 \
    --project <agentProjectId> --sequence <sequenceId> --tracks V0,A0 --script cut.js
# 3) Run cut.js with executeMCPScript (dry run), show the user, then regenerate with --apply and run it.
```

- **What it cuts:** words tagged `disfluency`, plus pauses longer than `--silence`, keeping `--keep-pause` (0.25 s by default) of each pause. Overlapping cuts are merged, and cuts shorter than `--min-cut` are dropped.
- **What the generated script does:** one `razorTrackItems` call (only on `--tracks`), then it rereads the timeline across all pages and makes one ripple `deleteTrackItems` call on the pieces inside the cut ranges. That's two undo steps in total.
- **Mock-tested only.** Ripple delete moves only the targeted tracks unless Premiere's sync lock moves others. Check music and B-roll tracks afterwards, and offer undo if they shifted.
- **One clip at a time.** For a timeline built from several clips, run it per clip, starting with the **last** clip so earlier cuts don't shift later times.

### `relay_status.py`: is the relay running?

```bash
python3 -I scripts/relay_status.py   # exit 0 = alive, 1 = not running, 2 = queue problem
```

Run it first when calls time out. It explains what to fix.

### `premiere_key.sh`: keyboard shortcuts (macOS)

```bash
scripts/premiere_key.sh save|undo|redo|play
```

- Brings Premiere to the front and sends Cmd+S, Cmd+Z, Shift+Cmd+Z or the space bar.
- **Only run it when the user asks.** It acts on whatever panel has focus, and needs macOS Accessibility permission.
- Prefer `kit_saveProject` for saving. This is mainly for **undo** after a bad batch, which no tool can do.
- Set `PREMIERE_APP` for a non-Beta build.
