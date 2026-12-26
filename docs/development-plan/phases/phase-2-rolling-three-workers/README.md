[← Development plan](../../README.md)

# Phase 2 — Number helpers, rolling run (8 SP)

**Status:** 🟡 In progress · **Work log:** [log](./log.md), and a log beside each task (`<id>.log.md`)

Small made-up functions that the workers of flow 2 build, to try waves (rolling, 3 workers).

<!-- phase-tasks:start -->
| # | Task | Agent | SP | Status |
| - | ---- | ----- | -- | ------ |
| [2.1](./2.1.md) | A function `is_palindrome` tells whether a text reads the same both ways | C1 | 1 | ⬜ |
| [2.2](./2.2.md) | A function `reverse_words` reverses the order of the words | C1 | 1 | 🟡 |
| [2.3](./2.3.md) | A function `to_camel_case` joins the words in camel case | C1 | 1 | ✅ |
| [2.4](./2.4.md) | A function `to_kebab_case` joins the words with hyphens | C1 | 1 | ✅ |
| [2.5](./2.5.md) | A function `tax_for` reads a tax rate from the table of taxes | C1 | 1 | ⬜ |
| [2.6](./2.6.md) | A function `is_palindrome_loose` ignores case and spaces | C1 | 1 | ⬜ |
| [2.7](./2.7.md) | A function `mean` averages a list of numbers | C1 | 1 | ⬜ |
| [2.8](./2.8.md) | A function `add_tax` adds the tax of a region to an amount | C1 | 1 | ⬜ |
<!-- phase-tasks:end -->

Task status: ⬜ not started · 🟡 in progress (branch noted in the task's log) · ✅ done. Agent: the task's agent-complexity marker.

**Exit criteria:** every function is merged with its tests, or its failure is recorded.

## Implementation log

Printed from the merged pull requests: the plan-log command of the profile.
