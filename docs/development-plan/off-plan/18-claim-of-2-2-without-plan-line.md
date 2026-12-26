# The claim pull request of task 2.2 merged with no Plan line

**What changed:** pull request #18 carried the whole of task 2.2 (the function reverse_words, its tests, its log) under the title of its claim, and none of its commits has a Plan: 2.2 line. This record, and the Plan: 2.2 line of the commit that adds it, make the plan tools count 2.2 as merged and let the other pull requests pass the off-plan check.

**Why and who asked:** the worker of 2.2 (Haiku 5.5 at low effort, a trial worker) forgot the line that the commit rules ask for, as the workers of 1.4 and 1.6 did in the first run; the orchestrator of the trial adds the record, since the check blocks the merge of every other open pull request until it exists.

**What it leaves to do:** nothing.
