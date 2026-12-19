# preset: normal. One line per role.
# A task role gives a model and an effort. Pass them as the Agent tool's `model` and `effort`. If the tool rejects them, omit both so the subagent runs on the parent chat model, and say so.
# A panel role gives a list of models. Each one runs at its effort on the panel effort line.
# `inherit-parent` or `auto` runs the role on the parent chat model (omit `model` and `effort`). Alias entries in a panel list still count toward its fan-out.
# panel effort: fable high, opus xhigh, sonnet xhigh, haiku max
feature, refactoring: opus high
bug-fix: opus xhigh
perf-issue: opus xhigh
hillclimb: opus xhigh
hardest tasks: fable high
prose: opus xhigh
judgment: opus high
mechanical edits: haiku max
how explorer: opus high
how explainer: opus xhigh
why investigators: opus high
why synthesizer: opus xhigh
reflect tooling: opus high
reflect judgment, divergent: opus high
reflect synthesizer: opus xhigh
swarm workers: opus high
arena runners: opus, fable
arena cross-judge pool: opus, fable
architect runners: opus, fable
interrogate reviewers: opus, fable, sonnet
