# The claim pull request of task 2.7 merged with no Plan line

**What changed:** pull request #25 carried the whole of task 2.7 (the function mean, its tests, its log) under the title of its claim, and none of its commits has a Plan: 2.7 line. This record, and the Plan: 2.7 line of the commit that adds it, make the plan tools count 2.7 as merged and let the other pull requests pass the off-plan check.

**Why and who asked:** the worker of 2.7 (Haiku 5.5 at low effort, a trial worker) forgot the line that the commit rules ask for, as the workers of 1.4, 1.6 and 2.2 did before it; the orchestrator of the trial adds the record, since the check blocks the merge of every other open pull request until it exists.

**What it leaves to do:** nothing.
