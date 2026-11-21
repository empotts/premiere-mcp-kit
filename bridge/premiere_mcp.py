#!/usr/bin/env python3
"""Forward local MCP stdio requests to Adobe Premiere Beta's Test Host."""

import json
import os
from pathlib import Path
import stat
import sys
import time
from uuid import uuid4


INITIALIZE_TIMEOUT = 8
REQUEST_TIMEOUT = 600


def private_queue():
    queue = Path(__file__).resolve().parent / "queue"
    info = queue.lstat()
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
        raise RuntimeError("The Premiere bridge queue must be private to this macOS user.")
    return queue


def write_private(path, data):
    descriptor = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    with os.fdopen(descriptor, "w", encoding="utf-8") as output:
        json.dump(data, output, ensure_ascii=False)


def relay(queue, client, message):
    request_id = uuid4().hex
    pending = queue / (request_id + ".new")
    request = queue / (request_id + ".request")
    response = queue / (request_id + ".response")
    ready = queue / (request_id + ".done")
    timeout = INITIALIZE_TIMEOUT if message.get("method") == "initialize" else REQUEST_TIMEOUT
    deadline = time.monotonic() + timeout
    try:
        write_private(pending, {"client": client, "message": message, "expires": time.time() + timeout})
        pending.replace(request)
        while time.monotonic() < deadline:
            if ready.is_file():
                return json.loads(response.read_text(encoding="utf-8"))
            time.sleep(0.1)
        raise TimeoutError("Premiere Beta did not respond. Run PremiereMCPRelay.test.ts in its DVA Test Host. Timed-out tool calls may already be in progress.")
    finally:
        for path in (pending, request, response, ready):
            path.unlink(missing_ok=True)


def main():
    client = uuid4().hex
    queue = private_queue()
    initialization = None
    for line in sys.stdin:
        try:
            message = json.loads(line)
            if not isinstance(message, dict):
                continue
        except ValueError:
            continue
        try:
            if message.get("method") == "initialize":
                initialization = message
            result = relay(queue, client, message)
            error = (result or {}).get("error", {})
            if (initialization and message.get("method") not in ("initialize", "notifications/initialized")
                    and error.get("message") in (
                        "Start a new MCP session after restarting the Premiere relay.",
                        "Premiere MCP returned HTTP 404.",
                    )):
                init_result = relay(queue, client, initialization)
                if "error" in (init_result or {}):
                    result = init_result
                else:
                    relay(queue, client, {"jsonrpc": "2.0", "method": "notifications/initialized"})
                    result = relay(queue, client, message)
        except (OSError, ValueError) as error:
            detail = str(error) if isinstance(error, TimeoutError) else "The Premiere bridge could not read its local queue."
            result = {"jsonrpc": "2.0", "id": message.get("id"), "error": {"code": -32000, "message": detail}}
        if "id" in message and result is not None:
            print(json.dumps(result, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
