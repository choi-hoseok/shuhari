#!/bin/sh
# usage: active.sh <plugin data dir> <session id> [preset]
# Prints the role lines of the session's preset. A preset name switches the session to it first.
# Always exits 0, because a failed command stops the whole skill from opening.
presets="$(dirname "$0")/../presets"
state="$1/presets/$2"

if [ -n "$3" ]; then
  if [ -f "$presets/$3.md" ]; then
    mkdir -p "$1/presets" && printf '%s' "$3" > "$state"
  else
    echo "unknown preset: $3"
  fi
fi

name=normal
[ -f "$state" ] && name="$(cat "$state")"
[ -f "$presets/$name.md" ] || name=normal
cat "$presets/$name.md"
exit 0
