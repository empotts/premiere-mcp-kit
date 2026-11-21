# Transcripts, captions and search

## Reading: `getTranscript`

- **`type`:**
  - `transcript` (speech-to-text) works on clips, and on sequences after Transcribe Sequence has run.
  - `captions` works on **sequences only**.
- **`detail`:**
  - `segments` (the default): text plus coarse timing.
  - `words`: a flat list of words, each with start, duration, confidence and tags. `disfluency` marks filler words and `profanity` marks profane words. Punctuation shows up as `type:'punctuation'` and silence is left out. `limit` counts **words** here.
  - `spec` (transcripts only): the full Premiere transcript JSON (language, segments, speakers with UUIDs), in the same shape `editTranscript` accepts. `limit` counts **segments** here.
- **To cut by transcript:**
  1. Read `segments` to find the passage.
  2. Read `words` for just that range, using `startTime` and `limit`.
  3. Use **only word timecodes** for the razor and trim times. Segment times are too coarse.
- Page through long transcripts with `nextCursor`.

## Creating: `createTranscript`

- Queues a background job. It fails if the clip already has a transcript, whether finished or in progress.
- `language` (for example `en-us`), `diarization` (`none`, `speaker`, `speakerChange` or `channel`) and `channelIndex` are optional and default to the app's preferences.
- Check completion by calling `getTranscript` again, or use `getProgress` if you got a progress ID.

## Editing: `editTranscript` (clip transcripts only, not sequences)

- **Without `ranges`:** `transcript.segments` replaces the whole transcript, creating one if there isn't one.
- **With `ranges`:** only words that *start* inside a range are replaced by the segments inside it.
  - A range with no segments **deletes** those words. This is how to strip filler words: take the word times tagged `disfluency`.
- **A segment without `words`** keeps the existing words and changes only `speaker` or `language`. This is how to reassign who spoke without resending the text.
- **Speakers** are matched by id. `speakerMode:'merge'` (the default) adds or renames speakers. `'replace'` sets the complete list, and removing a speaker who's still in use fails with `SPEAKER_IN_USE`.
- **Times are in seconds.** Copy them exactly from `getTranscript`.
- The whole edit is one undo step, and nothing changes if any error occurs. Error codes include `OUT_OF_RANGE`, `UNKNOWN_SPEAKER` and `SPEAKER_IN_USE`.
- **Caption files:** write SRT text with `writeTextDataToFile` (`.srt`) and then import it. See `project-media-export.md`.

## Search: `universalSearch` (unusual query syntax)

The query type is the **top-level key**. Use exactly one of `TEXT`, `FIELD`, `FILTER`, `JOIN` or `MERGE`, and never a `type` property.

- **`TEXT`** searches every agent: `{"TEXT":{"text":"crowd cheering in a stadium"}}`.
- **`FILTER`** targets specific agents with `agents` (allowlist) **or** `disallowAgents` (blocklist):
  - `HSL.UniversalSearchAgentAdobeOneVisual`: what's on screen, matched by meaning
  - `HSL.UniversalSearchAgentAudio`: sounds, matched by meaning
  - `HSL.UniversalSearchAgentTranscript`: spoken words
  - `HSL.UniversalSearchAgentMarker`
  - `HSL.UniversalSearchAgentMetadata`

  Example: `{"FILTER":{"agents":["HSL.UniversalSearchAgentAdobeOneVisual"],"query":{"TEXT":{"text":"person walking a dog on a beach at sunset"}}}}`
- **The visual and audio agents match by meaning,** not keywords. Describe the scene or sound in plain English.
- **`FIELD`** is a structured search for the metadata and marker agents: `fieldSpecs:[{schema, property, operator: CONTAINS|EQUALS|STARTS_WITH|ENDS_WITH, content}]`, plus `operator` `AND` or `OR`. Example property: `Column.Intrinsic.Name`.
- **`JOIN`** (`left`, `right`, optional `join` paths over `projectGUID`, `projectItemNodeID` or `markerGUID`) keeps results from the left side that have a match on the right.
- **`MERGE`** (`queries`) combines several searches without removing duplicates, in no fixed order.
- **If `analysisCoverage` is `incomplete`,** tell the user that clips not yet analyzed weren't searched.
