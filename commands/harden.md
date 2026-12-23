---
name: harden
description: Prove built UI holds up: render every state, stress the worst cases, sweep every width, remove layout shift, review what the diff made worse, then try to reject it.
argument-hint: "[states|break|viewport|layout-shift|interrupt|review|reject] [component, or a PR/branch for review]"
disable-model-invocation: true
---

Invoke the `uxlab` skill and run its `harden` stage on: $ARGUMENTS
