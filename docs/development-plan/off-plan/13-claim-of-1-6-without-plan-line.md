# The claim pull request of task 1.6 merged with no Plan line

**What changed:** pull request #13 carried the whole of task 1.6 (the function `slug_with_date`, its test, its catalogue line, its changelog fragment, its log) under the title of its claim, and none of its commits has a `Plan: 1.6` line. This record, and the `Plan: 1.6` line of the commit that adds it, make the plan tools count 1.6 as merged.

**Why and who asked:** the worker of 1.6 (Haiku 5.5, a trial worker) opened the claim with the line of the claim rule, but the commit that carried the work had none; the pre-push check of the documentation then refused the push until a record exists. The orchestrator of the trial asked for this record.

**What it leaves to do:** nothing; the slip is a finding of the trial, the same as the record of #9.
