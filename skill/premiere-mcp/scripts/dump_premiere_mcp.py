#!/usr/bin/env python3
"""Dump everything the Premiere MCP server exposes (initialize, tools, resources, prompts) as raw JSON.
Usage: python3 -I dump_premiere_mcp.py OUT.json   (Premiere Beta + the DVA Test Host script must be running)"""
import json, os, subprocess, sys
p = subprocess.Popen([sys.executable, os.environ.get("PREMIERE_MCP_BRIDGE", os.path.expanduser("~/.local/share/premiere-mcp-bridge/premiere_mcp.py"))], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
n=[0]
def rpc(method, params=None, notify=False):
    msg={"jsonrpc":"2.0","method":method}
    if params is not None: msg["params"]=params
    if not notify:
        n[0]+=1; msg["id"]=n[0]
    p.stdin.write(json.dumps(msg)+"\n"); p.stdin.flush()
    if notify: return None
    while True:
        r=json.loads(p.stdout.readline())
        if r.get("id")==n[0]: return r
out={}
out["initialize"]=rpc("initialize",{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"dump","version":"1"}})
rpc("notifications/initialized",notify=True)
def paged(method,key):
    items=[];cur=None
    while True:
        r=rpc(method,{"cursor":cur} if cur else {})
        if "error" in r: return {"error":r["error"]}
        items+=r["result"].get(key,[]); cur=r["result"].get("nextCursor")
        if not cur: return items
out["tools"]=paged("tools/list","tools")
out["resources"]=paged("resources/list","resources")
out["templates"]=paged("resources/templates/list","resourceTemplates")
out["prompts"]=paged("prompts/list","prompts")
out["reads"]={}
if isinstance(out["resources"],list):
    for res in out["resources"]:
        out["reads"][res["uri"]]=rpc("resources/read",{"uri":res["uri"]})
json.dump(out,open(sys.argv[1] if len(sys.argv)>1 else "dump.json","w"),indent=1)
p.stdin.close()
print(len(out["tools"]) if isinstance(out["tools"],list) else out["tools"], "tools")
