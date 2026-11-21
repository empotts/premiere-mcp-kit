# Limitations and when to suggest computer use

The MCP covers a lot of Premiere, but not all of it. **First check `gap-fillers.md`.** The repo's relay adds `kit_*` tools (save, playhead, clip markers, and a UXP script runner) and helper scripts (captions, cut lists, undo by keyboard shortcut) that fill several of these gaps. Below is what the 68 tools **can't** do, based on the tool definitions in server v0.0.2. If a task needs one of these, say so plainly and suggest computer use: a desktop-control tool that clicks and types in Premiere's interface, if your client has one. Don't quietly half-do the task, and don't fake it with a workaround that only looks right.

## No tool for these

**Project and app**
- **Save, open, close or switch projects.** The built-in server has no save tool. Use `kit_saveProject` if the probe shows it works; otherwise ask the user to save before and after big MCP changes.
- **Undo or redo.** Every batch is one undo step, but no tool can undo. `scripts/premiere_key.sh undo` (if the user agrees), the user, or computer use can.
- Project settings, preferences, workspaces, panels, keyboard shortcuts.
- Relinking offline media, replacing footage, proxies, Project Manager, consolidating.

**Playback and selection**
- **Moving the playhead, playing, scrubbing or setting selections.** `getEditingContext` *reads* these, and `kit_setPlayhead` can set the playhead. Nothing sets selections.
- Rendering previews ("Render In to Out") or listening to audio. `renderFrame` gives still frames only.

**Timeline**
- **Speed and duration, reverse, time remapping, frame hold.** The only exception is `copyTrackItemAttributes`, which copies existing time remapping from another clip. `interpretFootage` changes the frame rate of the whole master clip, not one timeline use.
- **Nesting clips.** The only exception is `autoReframe`'s `nestClips`.
- Link or unlink, or group clips. Enable/disable *might* work through `muted` on video clips (see `gap-fillers.md`).
- Track lock, targeting, sync lock, track mute or solo, track names, track height.
- Changing an existing sequence's settings. Only an empty sequence can be matched to a clip, with `matchSequenceSettingsToClip`.
- Writing clip markers. `manageMarkers` writes sequence markers only; try `kit_addClipMarkers`.
- Scene Edit Detection, Generative Extend, Remix, Auto Ducking, Morph Cut and similar automated features.

**Effects, audio and color**
- **Keyframes.** Effect, color and mask parameters can only be set to fixed values. Copying keyframes from another clip with `copyTrackItemAttributes` is one exception. The other is `kit_runUxpScript`, if `kit_probeApi` shows keyframe methods.
- Essential Sound panel, Enhance Speech, the Audio Track Mixer, loudness normalization, audio gain (beyond the Volume effect's parameters).
- Lumetri scopes and auto color or color match. Use `renderFrame` to look at a still frame.

**Graphics and captions**
- **Motion Graphics Templates (MOGRTs)**, shapes, and rich text with mixed styles. `setGraphicsProperties` rejects text replacement on a mixed-style layer.
- **Creating or editing captions.** Captions can only be read (`getTranscript type:'captions'`). The workaround is `scripts/transcript_to_srt.py`, then import the `.srt`; that import path hasn't been tested yet.

**Masks and export**
- Drawing new shape masks (ellipse, rectangle, pen). `createMask` makes only object masks. Existing shape masks can be edited, moved or deleted.
- Custom encoder settings beyond presets. HEVC presets aren't listed.

**The server's own skills**
- They're encrypted, so the guidance Premiere's built-in Assistant gets isn't available here.

## When to suggest computer use

Suggest it when:
- the task needs anything on the list above
- the MCP connection is down because the relay isn't running in the DVA Test Host (confirm with `scripts/relay_status.py`). Computer use can open the Test Host and start `PremiereMCPRelay.test.ts`, but ask first.
- the user wants to watch playback, hear audio, or check something only visible in the interface (scopes, the Essential Sound panel, a dialog Premiere opened)
- a tool keeps returning an error that the interface would explain, such as a locked track or a modal dialog

How to do it:
1. **Do the MCP-capable parts first.** MCP is faster, exact and undoable in batches. Use the interface only for the gap.
2. **Ask before taking control,** say what you'll do in the interface, and suggest the user save first.
3. **Be precise in the interface:** use the menus, the Effect Controls panel and exact typed values rather than dragging.
4. **Afterwards, reread the state through MCP** (`getSequenceStructure`, `getAppliedEffects`, …) to confirm the result and refresh any IDs. Interface edits make old `nodeId`s and `componentId`s stale.
5. **If no computer-use tool is available,** give the user short, exact steps to do it by hand (menu path, panel, values), then continue with MCP.

## When NOT to suggest computer use

- **The MCP can do it, just awkwardly.** Examples: removing a section with razor + ripple delete instead of a lift/extract shortcut; one big batched call instead of clicking each clip; `executeMCPScript` for loops.
- **For visual checks a still frame answers.** Use `renderFrame`.
- **To check `trackMask` results.** Trust them.
