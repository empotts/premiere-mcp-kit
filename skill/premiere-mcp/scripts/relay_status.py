#!/usr/bin/env python3
"""Is the Premiere relay running? Reads the heartbeat the relay writes every 250 ms.

  python3 -I relay_status.py          # exit 0 = alive, 1 = stale or missing, 2 = queue problem
Set PREMIERE_MCP_QUEUE to check a queue other than ~/.local/share/premiere-mcp-bridge/queue.
"""

import os
import stat
import sys
import time

queue = os.environ.get("PREMIERE_MCP_QUEUE", os.path.expanduser("~/.local/share/premiere-mcp-bridge/queue"))

try:
    info = os.lstat(queue)
except FileNotFoundError:
    print(f"No queue at {queue}. Run install.sh.")
    sys.exit(2)
if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
    print(f"Queue {queue} must be a directory you own with mode 700 (chmod 700 '{queue}').")
    sys.exit(2)

names = os.listdir(queue)
pending = [n for n in names if n.endswith(".request")]
leftovers = [n for n in names if n.endswith((".response", ".done", ".new"))]
try:
    with open(os.path.join(queue, "heartbeat"), encoding="utf-8") as handle:
        age = time.time() - int(handle.read().strip()) / 1000
except (FileNotFoundError, ValueError):
    print("No heartbeat yet: the relay has never run against this queue. "
          "Run PremiereMCPRelay.test.ts in Premiere Beta's DVA Test Host.")
    sys.exit(1)

if age < 5:
    print(f"Relay alive (heartbeat {age:.1f}s ago). Pending requests: {len(pending)}. Leftover files: {len(leftovers)}.")
    sys.exit(0)
print(f"Relay NOT running: last heartbeat {age/60:.1f} min ago. It stops after 12 h or when Premiere/Test Host closes. "
      "Restart PremiereMCPRelay.test.ts in the DVA Test Host.")
if pending:
    print(f"{len(pending)} request(s) are waiting; they expire on their own.")
sys.exit(1)
