#!/usr/bin/env bash
# Install the Premiere MCP bridge and link the skill.
#   ./install.sh                     # bridge + skill into ~/.claude/skills
#   SKILLS_DIR=/path/to/skills ./install.sh
#   ./install.sh --no-skill          # bridge only
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
bridge_dir="$HOME/.local/share/premiere-mcp-bridge"
skills_dir="${SKILLS_DIR:-$HOME/.claude/skills}"

# The bridge is copied, never symlinked: it locates queue/ from its own resolved path,
# and the relay hardcodes ~/.local/share/premiere-mcp-bridge/queue.
mkdir -p "$bridge_dir/queue"
chmod 700 "$bridge_dir" "$bridge_dir/queue"
install -m 600 "$here/bridge/premiere_mcp.py" "$bridge_dir/premiere_mcp.py"
install -m 600 "$here/bridge/PremiereMCPRelay.test.ts" "$bridge_dir/PremiereMCPRelay.test.ts"
echo "Bridge installed in $bridge_dir"

if [[ "${1:-}" != "--no-skill" ]]; then
  mkdir -p "$skills_dir"
  target="$skills_dir/premiere-mcp"
  if [[ -e "$target" && ! -L "$target" ]]; then
    # Back up outside the skills folder so the old copy doesn't load as a duplicate skill.
    backup="$HOME/.local/share/premiere-mcp-bridge/skill-backup-$(date +%s)"
    mv "$target" "$backup"
    echo "Existing skill moved to $backup"
  fi
  ln -sfn "$here/skill/premiere-mcp" "$target"
  echo "Skill linked: $target -> $here/skill/premiere-mcp"
fi

py="$(command -v python3)"
cat <<MSG

Next steps:
1. Add the server to your MCP client (see config/), e.g.
     command: $py
     args:    ["$bridge_dir/premiere_mcp.py"]
2. In Premiere Pro (Beta), run $bridge_dir/PremiereMCPRelay.test.ts in the DVA Test Host.
   It runs for up to 12 hours; restart it when calls start timing out.
MSG
