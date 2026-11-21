#!/usr/bin/env python3
"""Build a linked markdown reference from a dump.
Usage: python3 -I build_reference.py DUMP.json OUT.md [SUMMARIES.json]
SUMMARIES.json (optional): {"toolName": {"summary": "...", "keyInputs": "..."}}"""
import json, re, sys
d = json.load(open(sys.argv[1]))
tools = sorted(d["tools"], key=lambda t: t["name"].lower())
names = {t["name"] for t in tools}
skills = d["resources"]
import os
sums = json.load(open(sys.argv[3])) if len(sys.argv) > 3 and os.path.exists(sys.argv[3]) else {}
def anchor(s): return re.sub(r"[^a-z0-9 -]", "", s.lower()).replace(" ", "-")
name_re = re.compile(r"\b(" + "|".join(sorted(names, key=len, reverse=True)) + r")\b")
def link(text, self_name=None):
    return name_re.sub(lambda m: m.group(1) if m.group(1)==self_name else f"[`{m.group(1)}`](#{anchor(m.group(1))})", text)
def esc(s): return s.replace("|", "\\|").replace("\n", " ")
def typ(s):
    if "enum" in s: return " \\| ".join(f"`{json.dumps(e)}`" for e in s["enum"])
    t = s.get("type", "")
    if isinstance(t, list): t = " \\| ".join(t)
    if t == "array" and "items" in s:
        it = s["items"]; t = f"array<{it.get('type','object') if not isinstance(it.get('type'),list) else '/'.join(it['type'])}>"
    return f"`{t}`" if t else ""
def rows(schema, prefix="", out=None, depth=0):
    out = [] if out is None else out
    props = schema.get("properties", {}); req = set(schema.get("required", []))
    for k, v in props.items():
        p = f"{prefix}{k}"
        out.append(f"| `{p}` | {typ(v)} | {'yes' if k in req else ''} | {link(esc(v.get('description','')))} |")
        if depth < 6:
            if v.get("type") == "object" or "properties" in v: rows(v, p + ".", out, depth+1)
            it = v.get("items")
            if isinstance(it, dict) and "properties" in it: rows(it, p + "[].", out, depth+1)
    return out
info = d["initialize"]["result"]
L = []
L.append("# Premiere MCP Server — Complete Tool & Skill Reference\n")
import datetime
L.append(f"Dumped {datetime.date.today()} straight from the live server over JSON-RPC (`initialize`, `tools/list`, `resources/list`, `resources/read`). " + ("Each tool has a plain-English summary at the top, followed by the full official definition.\n" if sums else "Nothing summarized or omitted.\n"))
L.append("| Field | Value |\n|---|---|")
L.append(f"| Server | {info['serverInfo']['name']} |\n| Version | {info['serverInfo']['version']} |\n| Protocol | {info['protocolVersion']} |")
L.append(f"| Capabilities | `{json.dumps(info['capabilities'])}` |\n| Tools | {len(tools)} |\n| Skills (resources) | {len(skills)} |")
L.append(f"| Resource templates | {len(d['templates'])} |\n| Prompts | {len(d['prompts'])} |\n")
L.append(f"**Server instructions:** {info.get('instructions','')}\n")
L.append("## Contents\n\n- [Skills](#skills)")
for s in skills: L.append(f"  - [{s['name']}](#skill-{anchor(s['name'])})")
L.append("- [Tools](#tools)")
for t in tools: L.append(f"  - [`{t['name']}`](#{anchor(t['name'])}) — {t.get('title','')}")
L.append("")
L.append("## Skills\n")
L.append("> Adobe's server sends each skill's description and full text encrypted, and only the Premiere app can decode them. Only the names and URIs are readable, so that's all that's listed here.\n")
L.append("| Skill | URI |\n|---|---|")
for s in skills:
    L.append(f'| <a id="skill-{anchor(s["name"])}"></a>**{s["name"]}** | `{s["uri"]}` |')
L.append("\n[↑ Back to contents](#contents)\n")
L.append("## Tools\n")
for t in tools:
    n = t["name"]
    L.append(f"### {n}\n")
    if t.get("title"): L.append(f"**{t['title']}**\n")
    sm = sums.get(n)
    if sm: L.append(f"> **In plain English:** {sm['summary']}\n>\n> **Key inputs:** {sm['keyInputs']}\n")
    L.append("**Official description:** " + link(t.get("description",""), n) + "\n")
    a = t.get("annotations") or {}
    if a: L.append("**Annotations:** " + ", ".join(f"`{k}: {json.dumps(v)}`" for k, v in a.items()) + "\n")
    kw = (t.get("_meta") or {}).get("keywords")
    if kw: L.append("**Keywords:** " + ", ".join(f"`{k}`" for k in kw) + "\n")
    extra = {k: v for k, v in (t.get("_meta") or {}).items() if k != "keywords"}
    if extra: L.append(f"**_meta:** `{json.dumps(extra)}`\n")
    sch = t.get("inputSchema", {})
    for key in ("description",):
        if sch.get(key): L.append(f"*Input constraint:* {link(sch[key])}\n")
    r = rows(sch)
    if r:
        L.append("**Parameters**\n\n| Parameter | Type | Required | Description |\n|---|---|---|---|")
        L += r; L.append("")
    else:
        L.append("**Parameters:** none\n")
    if t.get("outputSchema"):
        o = t["outputSchema"]
        if o.get("description"): L.append(f"*Output note:* {link(o['description'])}\n")
        orows = rows(o)
        if orows:
            L.append("<details><summary>Output fields</summary>\n\n| Field | Type | Required | Description |\n|---|---|---|---|")
            L += orows; L.append("\n</details>\n")
    L.append(f"<details><summary>Raw JSON definition</summary>\n\n```json\n{json.dumps(t, indent=2, ensure_ascii=False)}\n```\n\n</details>\n")
    L.append("[↑ Back to contents](#contents)\n")
open(sys.argv[2], "w").write("\n".join(L))
