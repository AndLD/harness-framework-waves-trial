[← Flows](./README.md)

# Flow 1 — Strict waves with two workers

**Releases:** `0.1.0` · **Needs:** — · **Log:** [`flow-1-strict-two-workers.log.md`](./flow-1-strict-two-workers.log.md)

A trial flow of made-up tasks, run to try waves of the framework (strict, 2 workers). Approved by the owner of the trial on 2026-12-26.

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
    "rolling": false,
    "workers": 2,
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
| 1 | tasks | 1.1, 1.2 | — | — | 2 | — | C1 | ✅ |
| 2 | tasks | 1.3, 1.4 | — | — | 2 | — | C1 | ✅ |
| 3 | tasks | 1.5 | — | — | 1 | — | C1 | ⏸ |
| 4 | tasks | 1.6, 1.7 | — | — | 2 | — | C1 | ✅ |
| 5 | tasks | 1.8 | 3 | — | 1 | — | C1 | ⬜ |

State: ⬜ not started · 🟡 running · ⏸ waits for the owner · ⛔ blocked · ✅ done.

## Waves

<!-- flow-waves:start -->
<!-- The block between the markers is generated from the steps, the `Needs` and `Touches:` of the tasks and the pins of the settings by `harness plan summary`; edit one of those, not the table. -->
| Wave | Unit | Step | Needs | Touches |
| ---- | ---- | ---- | ----- | ------- |
| 1 | 1.1 | 1 | — | slugs |
| 1 | 1.2 | 1 | — | words |
| 1 | 1.3 | 2 | — | casing |
| 1 | 1.4 | 2 | — | casing |
| 1 | 1.5 | 3 | — | rates |
| 1 | 1.7 | 4 | — | numbers |
| 2 | 1.6 | 4 | 1.1 | slugs |
| 2 | 1.8 | 5 | 1.5, step 3 | rates |
<!-- flow-waves:end -->
