[← Development plan](../../README.md)

# Phase 1 — Text helpers, strict run (8 SP)

**Status:** ⬜ Not started · **Work log:** [log](./log.md), and a log beside each task (`<id>.log.md`)

Small made-up functions that the workers of flow 1 build, to try waves (strict, 2 workers).

<!-- phase-tasks:start -->
| # | Task | Agent | SP | Status |
| - | ---- | ----- | -- | ------ |
| [1.1](./1.1.md) | A function `slugify` turns a title into a lowercase, hyphenated slug | C1 | 1 | ✅ |
| [1.2](./1.2.md) | A function `count_words` counts the words of a text | C1 | 1 | ⬜ |
| [1.3](./1.3.md) | A function `to_title_case` capitalises each word | C1 | 1 | ⬜ |
| [1.4](./1.4.md) | A function `to_snake_case` joins the words with underscores | C1 | 1 | ⬜ |
| [1.5](./1.5.md) | A function `rate_for` reads a currency rate from the table of rates | C1 | 1 | ⬜ |
| [1.6](./1.6.md) | A function `slug_with_date` puts a date before a slug | C1 | 1 | ⬜ |
| [1.7](./1.7.md) | A function `clamp` keeps a number between two limits | C1 | 1 | ⬜ |
| [1.8](./1.8.md) | A function `apply_rate` converts an amount by a rate | C1 | 1 | ⬜ |
<!-- phase-tasks:end -->

Task status: ⬜ not started · 🟡 in progress (branch noted in the task's log) · ✅ done. Agent: the task's agent-complexity marker.

**Exit criteria:** every function is merged with its tests, or its failure is recorded.

## Implementation log

Printed from the merged pull requests: the plan-log command of the profile.
