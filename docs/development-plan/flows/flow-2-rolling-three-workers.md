[← Flows](./README.md)

# Flow 2 — Rolling waves with three workers

**Releases:** `0.2.0` · **Needs:** — · **Log:** [`flow-2-rolling-three-workers.log.md`](./flow-2-rolling-three-workers.log.md)

A trial flow of made-up tasks, run to try waves of the framework (rolling, 3 workers). Approved by the owner of the trial on 2026-12-26.

## Settings

```json
{
  "mode": "brainstorm",
  "askAt": "D2",
  "executor": "cli",
  "reuse": "never",
  "commits": "per-step",
  "run": "waves",
  "waves": {
    "rolling": true,
    "workers": 3,
    "pins": {}
  },
  "commands": "any",
  "usage": {
    "subscription": "local",
    "stopAt": {
      "fiveHour": 85,
      "weekly": 60
    },
    "safetyFactor": 1.2,
    "maxWaitMinutes": 300
  }
}
```

## Steps

| # | Kind | Scope | Needs | Stops for | SP | Est. usage | Model | State |
| - | ---- | ----- | ----- | --------- | -- | ---------- | ----- | ----- |
| 1 | tasks | 2.1, 2.2 | — | — | 2 | — | C1 | ⬜ |
| 2 | tasks | 2.3, 2.4 | — | — | 2 | — | C1 | ⬜ |
| 3 | tasks | 2.6, 2.7 | — | — | 2 | — | C1 | ⬜ |
| 4 | tasks | 2.5 | 3 | — | 1 | — | C1 | ⬜ |
| 5 | tasks | 2.8 | 4 | — | 1 | — | C1 | ⬜ |

State: ⬜ not started · 🟡 running · ⏸ waits for the owner · ⛔ blocked · ✅ done.

## Waves

<!-- flow-waves:start -->
<!-- The block between the markers is generated from the steps, the `Needs` and `Touches:` of the tasks and the pins of the settings by `harness plan summary`; edit one of those, not the table. -->
| Wave | Unit | Step | Needs | Touches |
| ---- | ---- | ---- | ----- | ------- |
| 1 | 2.1 | 1 | — | palindromes |
| 1 | 2.2 | 1 | — | reversal |
| 1 | 2.3 | 2 | — | identifiers |
| 1 | 2.4 | 2 | — | identifiers |
| 1 | 2.7 | 3 | — | statistics |
| 2 | 2.6 | 3 | 2.1 | palindromes |
| 3 | 2.5 | 4 | step 3 | taxes |
| 4 | 2.8 | 5 | 2.5, step 4 | taxes |
<!-- flow-waves:end -->
