---
name: preset
description: Switch this session's model and effort preset. `normal` is the default. `beast` runs feature work, refactoring, and the hardest tasks at a higher effort. Use for /preset normal or /preset beast.
argument-hint: normal | beast
disable-model-invocation: true
allowed-tools: Bash(sh "${CLAUDE_PLUGIN_ROOT}/skills/preset/scripts/active.sh" *)
---

# Preset

```!
sh "${CLAUDE_PLUGIN_ROOT}/skills/preset/scripts/active.sh" "${CLAUDE_PLUGIN_DATA}" "${CLAUDE_SESSION_ID}" "$ARGUMENTS"
```

The role lines from the latest `/preset` win over every other set of role lines in this conversation, wherever they sit. Use them for every `Agent` call from now on. A new session starts on `normal`.

Reply with one line that names the active preset, and do nothing else. If the output above says `unknown preset`, say in that line that the name is unknown, the preset did not change, and the choices are `normal` and `beast`.
