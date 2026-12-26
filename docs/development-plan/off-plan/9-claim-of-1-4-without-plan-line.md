# The claim pull request of task 1.4 merged with no Plan line

**What changed:** pull request #9 carried the whole of task 1.4 (the function `to_snake_case`, its tests, its log) under the title of its claim, and none of its commits has a `Plan: 1.4` line. This record, and the `Plan: 1.4` line of the commit that adds it, make the plan tools count 1.4 as merged.

**Why and who asked:** the worker of 1.4 (Haiku 5.5 at low effort, a trial worker) forgot the line that the commit rules ask for; the pre-push check of the documentation then refused every push of every working copy, the worker's own correction included, until a record exists. The orchestrator of the trial adds it.

**What it leaves to do:** nothing; the slip is a finding of the trial (a missing `Plan:` line of one pull request blocks the pushes of the other workers).
