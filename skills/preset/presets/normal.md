# preset: normal. One line per role.
# A task role gives a model and an effort. Pass them as the Agent tool's `model` and `effort`. If the tool rejects them, omit both so the subagent runs on the parent chat model, and say so.
# A panel role gives a list of models. Each one runs at its effort on the panel effort line.
# `inherit-parent` or `auto` runs the role on the parent chat model (omit `model` and `effort`). Alias entries in a panel list still count toward its fan-out.
# Efforts were picked on Opus 5.6 and Sonnet 5.6 (December 2026). Check them again when `opus` or `sonnet` moves to a new version.
# panel effort: opus xhigh, sonnet xhigh
feature, refactoring: opus medium
bug-fix: opus xhigh
perf-issue: opus xhigh
hillclimb: opus xhigh
hardest tasks: opus xhigh
prose: opus high
judgment: opus high
mechanical edits: sonnet low
how explorer: opus low
how explainer: opus high
why investigators: opus low
why synthesizer: opus high
reflect tooling: opus high
reflect judgment, divergent: opus high
reflect synthesizer: opus high
swarm workers: opus medium
arena runners: opus, sonnet
arena cross-judge pool: opus, sonnet
architect runners: opus, sonnet
interrogate reviewers: opus, sonnet
