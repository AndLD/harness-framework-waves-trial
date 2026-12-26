# Pull request #22 merged with no Plan line

**What changed:** pull request #22 (the work of task 2.4) merged and none of its commits has a Plan: 2.4 line. This record, and the Plan: 2.4 line of the commit that adds it, make the plan tools count the task as merged and let the other pull requests pass the off-plan check.

**Why and who asked:** the worker (Haiku 5.5 at low effort, a trial worker) forgot the line that the commit rules ask for; the orchestrator of the trial adds the record at once, since the check blocks the merge of every other open pull request until it exists (decision D1 of the trial, made by a script of the orchestrator).

**What it leaves to do:** nothing.
