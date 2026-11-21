# MCP client config

The bridge is a plain stdio MCP server, so any MCP client can run it. Replace `~` with your home directory's absolute path if your client doesn't expand it, and use an absolute `python3` path if your client's PATH differs from your shell's.

- **JSON-style clients** (Claude Code `~/.claude.json` / `.mcp.json`, Claude Desktop, Cursor, and similar): merge `mcp-servers.json`. With Claude Code you can instead run:
  ```bash
  claude mcp add --scope user premiere -- python3 ~/.local/share/premiere-mcp-bridge/premiere_mcp.py
  ```
- **TOML-style clients:**
  ```toml
  [mcp_servers.premiere]
  command = "python3"
  args = ["/absolute/path/to/.local/share/premiere-mcp-bridge/premiere_mcp.py"]
  ```

Name the server `premiere` so the tools show up as `mcp__premiere__*`, which is what the skill expects.
