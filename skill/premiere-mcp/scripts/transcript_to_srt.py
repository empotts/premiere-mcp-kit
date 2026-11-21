#!/usr/bin/env python3
"""Turn Premiere transcript words into an .srt caption file.

Input: one or more saved getTranscript results (detail='words' or 'spec'), all pages.
  python3 -I transcript_to_srt.py page1.json page2.json -o captions.srt
  python3 -I transcript_to_srt.py words.json --offset 12.5 --drop-fillers

--offset maps clip time to sequence time: offset = clip startTime - clip sourceInPoint
(both from getSequenceStructure). Words before --from / after --to (clip time) are skipped.
"""

import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from transcript_words import load_words  # noqa: E402


def stamp(seconds):
    ms = max(0, round(seconds * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def wrap(tokens, max_chars, max_lines):
    """Split a cue's tokens into at most max_lines lines; returns None if it doesn't fit."""
    text = join(tokens)
    if len(text) <= max_chars:
        return [text]
    if max_lines < 2:
        return None
    best = None
    for i in range(1, len(tokens)):
        a, b = join(tokens[:i]), join(tokens[i:])
        if len(a) <= max_chars and len(b) <= max_chars:
            score = abs(len(a) - len(b))
            if best is None or score < best[0]:
                best = (score, [a, b])
    return best[1] if best else None


def join(tokens):
    out = ""
    for t in tokens:
        out += t["text"] if (t["punct"] or not out) else " " + t["text"]
    return out


def build_cues(words, args):
    cues, current = [], []

    def flush():
        spoken = [t for t in current if not t["punct"]]
        if spoken:
            cues.append({"start": spoken[0]["start"], "end": current[-1]["end"],
                         "lines": wrap(current, args.max_chars, args.max_lines) or [join(current)]})
        current.clear()

    for w in words:
        if w["punct"]:
            if current:
                current.append(w)
                if w["eos"] or w["text"] in ".?!":
                    flush()
            continue
        if current:
            gap = w["start"] - current[-1]["end"]
            too_long = w["end"] - current[0]["start"] > args.max_duration
            if gap > args.gap or too_long or wrap(current + [w], args.max_chars, args.max_lines) is None:
                flush()
        current.append(w)
        if w["eos"]:
            flush()
    flush()

    for i, cue in enumerate(cues):
        nxt = cues[i + 1]["start"] if i + 1 < len(cues) else None
        end = max(cue["end"], cue["start"] + args.min_duration)
        if nxt is not None:
            end = min(end, nxt - 0.001)
        cue["end"] = max(end, cue["start"] + 0.001)
    return cues


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("-o", "--output", help="Output .srt (default: stdout)")
    ap.add_argument("--offset", type=float, default=0.0, help="Seconds added to every time (clip -> sequence)")
    ap.add_argument("--from", dest="start", type=float, help="Skip words before this clip time")
    ap.add_argument("--to", dest="end", type=float, help="Skip words after this clip time")
    ap.add_argument("--max-chars", type=int, default=42, help="Max characters per line (default 42)")
    ap.add_argument("--max-lines", type=int, default=2, help="Max lines per cue (default 2)")
    ap.add_argument("--max-duration", type=float, default=6.0, help="Max cue length in seconds (default 6)")
    ap.add_argument("--min-duration", type=float, default=1.0, help="Min cue length in seconds (default 1)")
    ap.add_argument("--gap", type=float, default=0.8, help="Start a new cue after a pause this long (default 0.8)")
    ap.add_argument("--drop-fillers", action="store_true", help="Leave out words tagged 'disfluency'")
    args = ap.parse_args()

    words = load_words(args.inputs)
    if args.drop_fillers:
        words = [w for w in words if "disfluency" not in w["tags"]]
    if args.start is not None:
        words = [w for w in words if w["start"] >= args.start]
    if args.end is not None:
        words = [w for w in words if w["start"] < args.end]
    cues = build_cues(words, args)

    out = []
    for n, cue in enumerate(cues, 1):
        out.append(f"{n}\n{stamp(cue['start'] + args.offset)} --> {stamp(cue['end'] + args.offset)}\n"
                   + "\n".join(cue["lines"]) + "\n")
    text = "\n".join(out)
    if args.output:
        with open(args.output, "w", encoding="utf-8") as handle:
            handle.write(text)
        print(f"{len(cues)} cues -> {args.output} ({len(text.encode())} bytes)", file=sys.stderr)
    else:
        sys.stdout.write(text)


if __name__ == "__main__":
    main()
