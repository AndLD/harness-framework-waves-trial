# Waves Trial

A trial of waves in [harness-framework](https://github.com/AndLD/harness-framework): a made-up project of small Python functions, built by real workers
(`claude -p`, Haiku 5.5 at low effort, each in a working copy of its own), two runs of a flow by waves. Everything here is made up: there are no secrets, no
personal data and no other project's code. It was made on 2026-12-26 for task 7.3 of the framework, which asks whether waves hold with real workers, and it
is kept as it ended: nothing is archived and no branch is deleted. This file says what happened, not what was hoped.

Where to start: the two flow files with their maps of waves, the two logs, and the pull requests of section 3.

## 1. The trial

- **The project:** a Python repository (the framework's `python` preset: uv, ruff, mypy strict, pytest), the framework vendored from the integration branch of
  the framework at commit `cf5745a`, the preset's CI plus one `pytest` line, the ruleset of `harness host protect` (the integration branch `develop` and
  `main` are protected, the checks `verify` and `pr-title` must pass, and the branch must be up to date), auto-merge on, branches kept after a merge.
  The plan is two phases of eight one-point tasks, each one function with its tests, each with a `Touches:` area.
- **The orchestrator** was a session of the framework's repository with a script ([`docs/trial/driver.mjs`](./docs/trial/driver.mjs)) that runs the loop of the procedure
  `run-flow`: it asks `harness flow waves` which units can start, starts a worker, writes the "started" and "ended" entries and the usage samples as they
  happen, and opens the records. It is a made-up tool of this trial, not a product, and its mistakes are in the observations.
- **A deliberate failure in each run:** task 1.5 and task 2.5 need a table (docs/rates.md, docs/taxes.md) that does not exist, and say "never invent a rate".
  The tasks 1.8 and 2.8 need them, so they never start.

| | Run 1 | Run 2 |
| - | ----- | ----- |
| Flow | [flow 1](./docs/development-plan/flows/flow-1-strict-two-workers.md), [log](./docs/development-plan/flows/flow-1-strict-two-workers.log.md) | [flow 2](./docs/development-plan/flows/flow-2-rolling-three-workers.md), [log](./docs/development-plan/flows/flow-2-rolling-three-workers.log.md) |
| Mode and workers | strict waves, 2 workers | rolling waves, 3 workers |
| Time (UTC, 2026-12-26) | 12:25:07 to 13:07:31, 42 min 24 s | 13:15:52 to 13:56:11, 40 min 19 s |
| Units | 8: six done, 1.5 held for the owner, 1.8 never started | 8: six done, 2.5 held for the owner, 2.8 never started |
| Limit change | 2 to 1 at 12:34, back to 2 at 12:58 | 3 to 2 at 13:22, back to 3 at 13:31 |
| Switch to steps and back | 12:39 and 12:58 | 13:27 and 13:31 |
| Two units sharing an area | 1.3 and 1.4 (casing) | 2.3 and 2.4 (identifiers) |
| Two tasks of one step side by side | step 1: 1.1 and 1.2 | step 1: 2.1 and 2.2 |
| Figures | [analysis](./docs/trial/flow-1/analysis.md), [events](./docs/trial/flow-1/events.jsonl), [ticks](./docs/trial/flow-1/ticks.jsonl) | [analysis](./docs/trial/flow-2/analysis.md), [events](./docs/trial/flow-2/events.jsonl), [ticks](./docs/trial/flow-2/ticks.jsonl) |

The final message of each worker run is in [`docs/trial/reports`](./docs/trial/reports) (the first number is the unit, the second the run of that unit's worker).
The raw notes taken during the runs are in [`docs/trial/findings-raw.md`](./docs/trial/findings-raw.md).

## 2. What the figures show, and what they cannot

| | Run 1 (strict, 2) | Run 2 (rolling, 3) |
| - | ----------------- | ------------------ |
| Elapsed | 2544 s | 2419 s |
| The same units one by one (computed: the sum of the measured wall time of each unit's worker, merge waits left out) | 2299 s | 2810 s |
| Elapsed over one by one | 1.11 | 0.86 |
| Cost of the worker runs as the command line reports it (list price) | $0.32 | $0.44 |
| Seconds with 0, 1, 2, 3 workers running (by-waves ticks) | 450, 874, 534, - | 816, 1083, 283, 391 |
| Idle slot-seconds with a free worker, by cause: strict wave / shared area / nothing ready | 326 / 43 / 926 | - / 75 / 4271 |
| CI runs of the pull requests of the units | 25 over 9 pull requests | 55 over 11 pull requests |
| Conflicts that needed a continued worker | 0 | 2 (both on 2.1) |

- **The baseline is computed, not run.** One by one would also pay each merge (a CI run of about 1 to 2 minutes), which the sum leaves out, so the true ratios
  are lower than 1.11 and 0.86. Neither run is clearly faster than one by one: the strict run was slower, the rolling run about 14% faster.
- **The runs differ in mode, in workers and in shape** (flow 2 orders the failing step after step 3, flow 1 does not), so no difference in time can be credited to
  one of them alone. The machine's load average was 10 to 22 during the runs (other sessions), and a third small run to separate mode and workers was not
  made: the weekly usage of the shared account was at 56% against a stop at 60%.
- **The usage cannot be split.** The account's windows went from 19% to 53% (5-hour) and from 51% to 55% (weekly) over run 1 and the set-up, and to 61% and
  56% after run 2; the orchestrating session, the script and the owner's other work use the same account, so the share of the workers is not known.
  Their own cost, $0.76 in all, is a list price with the prompt cache read most of the time.
- **What strict cost:** in run 1, 1.6 waited about 4.5 minutes for 1.7 (a wave must end) while one of the two workers was free: 326 slot-seconds in all. Rolling
  has no such wait; its idle time was waiting for merges and for the units a unit needs ("nothing ready": 4271 slot-seconds). Three workers ran together for
  391 s of 2573 s (15%), and two or fewer for the rest: with this shape (units that need each other, one merge each) three workers had little to do.
- **Checks ran again** whenever another pull request merged (the branch must be up to date): 2.8 runs per pull request with 2 workers and 5.0 with 3 workers.
  The worst was [#22](https://github.com/AndLD/harness-framework-waves-trial/pull/22) (2.4): 18 runs, 27 minutes from open to merge.
- **The limit it suggests:** 2 for units like these, provisionally (one run of each, mixed with the mode).

## 3. What was observed

Pull requests worth opening: the failed units [#8](https://github.com/AndLD/harness-framework-waves-trial/pull/8) (1.5) and [#31](https://github.com/AndLD/harness-framework-waves-trial/pull/31) (2.5), kept as drafts;
the unplanned failure [#12](https://github.com/AndLD/harness-framework-waves-trial/pull/12) (1.7, a module named like a standard one); the units that shared an area, [#7](https://github.com/AndLD/harness-framework-waves-trial/pull/7) and [#9](https://github.com/AndLD/harness-framework-waves-trial/pull/9) (1.3 then 1.4),
[#19](https://github.com/AndLD/harness-framework-waves-trial/pull/19) and [#22](https://github.com/AndLD/harness-framework-waves-trial/pull/22) (2.3 then 2.4); the records [#11](https://github.com/AndLD/harness-framework-waves-trial/pull/11), [#16](https://github.com/AndLD/harness-framework-waves-trial/pull/16) and [#32](https://github.com/AndLD/harness-framework-waves-trial/pull/32); and the merges
that lacked a Plan line, [#10](https://github.com/AndLD/harness-framework-waves-trial/pull/10), [#23](https://github.com/AndLD/harness-framework-waves-trial/pull/23), [#26](https://github.com/AndLD/harness-framework-waves-trial/pull/26), [#30](https://github.com/AndLD/harness-framework-waves-trial/pull/30). The framework's own record is task 7.3 of
[AndLD/harness-framework](https://github.com/AndLD/harness-framework), with an issue for each finding that is the framework's.

1. **The tools held.** `harness flow waves` listed what could start and why a ready unit waited (the limit, a shared area, a strict wave, a unit held for the owner); the
   gate said GO each time; the map agreed with the scope; `harness worktree clear` removed the copies of finished units and kept the two that had a commit on no remote branch.
   No log entry, usage sample or merged change was lost: 41 and 38 log entries and 50 samples are all in the merged files.
2. **A unit that fails** (1.5, 2.5): the worker stopped as "blocked" in under a minute, was continued once as the rule says, and became a decision "waits for the owner".
   Until that entry was logged the tool counted the unit as running and its slot as taken (2.5 minutes in run 1). A held unit kept only what needs it waiting.
3. **Two units that share an area** never ran together (1.4 waited for 1.3, 2.4 for 2.3: 43 and 75 slot-seconds). No content conflict came from it.
4. **`--switch` can mislead.** After `harness flow waves 1 --switch steps` the file's settings said steps, but the next `flow waves` still said "by waves ... (the running entry of the log)"
   until a "running" entry was logged. The command prints that this must be done; nothing says it afterwards when the two disagree.
5. **By steps the next step can be a held one.** `flow next` named the step of 1.5 (state ⬜, since the State column is a cache) and a worker was started on it, 8 s, blocked. With the State column
   at ⏸ it stopped at the step, as the rule says. Going back to waves went on with the rest.
6. **The hint about an id mentioned outside `Needs`** fired when a task text said "2.1" in prose and 2.1 was a task, once per unit and not as a refusal. It was not noisy here; it would be for
   prose with version-like numbers that equal task ids.
7. **Idle workers keep folders:** 14 copies (954 MB) after run 1 and 19 (1.1 GB) after run 2, about 55 to 70 MB each (a virtual environment and the vendored framework).
   `harness worktree clear --dry-run` then the real command removed 9 and 17 and kept 1 and 2 (a commit on no remote branch); the branches stayed, since a squash-merged branch is not an ancestor.
8. **The workers broke the Plan line rule five times in fourteen pull requests** (#9, #13, #18, #22, #25: the claim commit has no `Plan:` line, and a squash keeps the commit messages, not the body of the pull request).
   `harness check off-plan` is a CI check, so one such merge made every other open pull request fail until a record merged: the pushes of the other workers were refused too, and a worker asked
   who writes another unit's record. The orchestrator wrote the records (a script, from the second run on).
9. **The update workflow chased the merges.** Every merge updated every other pull request on auto-merge; each update started a `pull_request` run that ended `action_required` (the default token),
   and a pull request stayed BLOCKED until a person ran it again. The orchestrator did that 9 times (3 by hand, 6 by a script); the secret that avoids it was not set (no token of the project's own).
10. **A worker's final message was often not its report** (it had run a background check): several times the status could not be read, and a script that continued such workers wasted runs
    before it learned to look at the pull request. Task status marks (✅) were also forgotten twice, and the pull request was merged with the task still 🟡.
11. **A plan slip surfaced as a failure:** 1.7 named src/numbers.py, which shadows a standard module; the worker stopped, the orchestrator decided D1 (rename) and the worker finished.
12. **Mistakes of the trial's own script:** a doubled "Usage before" prefix, entries the flow check refused (a status word `unknown`, a Workers value that was not a number, backticked paths that do not exist),
    which were corrected before they were merged; a first "record" of run 2 that failed on a push and so came 37 minutes late; the account's name in the "Account" field of the logs, which was a
    private handle and is replaced by a dash here (it stays in the history of `develop`, which is never rewritten).
