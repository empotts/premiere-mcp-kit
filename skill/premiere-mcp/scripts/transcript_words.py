"""Shared loader for Premiere getTranscript output (detail='words' or detail='spec').

Accepts one or more JSON files, each either a full tool result or just its payload.
Returns words sorted by start: {"text", "start", "end", "punct", "eos", "tags"} in seconds.
"""

import json


def _payload(obj):
    if isinstance(obj, dict) and "structuredContent" in obj:
        return obj["structuredContent"]
    if isinstance(obj, dict) and isinstance(obj.get("content"), list):
        for part in obj["content"]:
            if part.get("type") == "text":
                try:
                    return json.loads(part["text"])
                except ValueError:
                    pass
    return obj


def load_words(paths):
    words = []
    for path in paths:
        with open(path, encoding="utf-8") as handle:
            data = _payload(json.load(handle))
        if isinstance(data, list):
            data = {"words": data}
        for w in data.get("words", []):
            start = w["startTime"]["seconds"] if "startTime" in w else w["start"]
            end = w["endTime"]["seconds"] if "endTime" in w else start + w.get("duration", 0)
            words.append({
                "text": w["text"], "start": float(start), "end": float(end),
                "punct": w.get("type") == "punctuation", "eos": bool(w.get("eos")),
                "tags": w.get("tags", []),
            })
        for seg in (data.get("transcript") or {}).get("segments", []):
            for w in seg.get("words", []):
                words.append({
                    "text": w["text"], "start": float(w["start"]),
                    "end": float(w["start"]) + float(w.get("duration", 0)),
                    "punct": w.get("type") == "punctuation", "eos": bool(w.get("eos")),
                    "tags": w.get("tags", []),
                })
    words.sort(key=lambda w: (w["start"], w["end"]))
    deduped = []
    for w in words:
        if deduped and (w["start"], w["text"]) == (deduped[-1]["start"], deduped[-1]["text"]):
            continue
        deduped.append(w)
    return deduped
