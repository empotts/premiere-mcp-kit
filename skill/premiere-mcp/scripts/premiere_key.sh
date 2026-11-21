#!/usr/bin/env bash
# Send a keyboard shortcut to Premiere Pro on macOS, for actions with no MCP tool.
#   premiere_key.sh save|undo|redo|play
# It brings Premiere to the front and acts on whatever panel has focus.
# Only run it when the user asks. Needs Accessibility permission for the terminal/app running it
# (System Settings > Privacy & Security > Accessibility).
# Set PREMIERE_APP to target another build (default "Adobe Premiere Pro (Beta)").
set -euo pipefail
app="${PREMIERE_APP:-Adobe Premiere Pro (Beta)}"
case "${1:-}" in
  save) key='keystroke "s" using {command down}' ;;
  undo) key='keystroke "z" using {command down}' ;;
  redo) key='keystroke "z" using {command down, shift down}' ;;
  play) key='key code 49' ;;  # space bar: play/stop
  *) echo "usage: $0 save|undo|redo|play" >&2; exit 64 ;;
esac
osascript <<OSA
tell application "$app" to activate
delay 0.4
tell application "System Events" to $key
OSA
echo "Sent '$1' to $app"
