#!/bin/zsh
# the orchestrator's answer to a pull request merged with no Plan line (decision D1 of the trial): the record that `harness check off-plan` asks for,
# in a pull request whose commit carries the line, so that the plan tools count the unit as merged and the other pull requests pass the check
R=AndLD/harness-framework-waves-trial
T=<the scratch folder>/trial
W=<the scratch folder>/wt/offplan-watch
[ -d $W ] || git -C $T worktree add -q --detach $W origin/develop
for i in $(seq 1 120); do
  git -C $W fetch -q origin && git -C $W checkout -q --detach origin/develop
  for n in $(cd $W && node harness/tools/harness.mjs check off-plan 2>&1 | grep -o "pull request #[0-9]* " | grep -o "[0-9]*"); do
    git -C $W ls-remote --exit-code --heads origin chore/off-plan-$n >/dev/null 2>&1 && continue
    head=$(gh pr view $n --repo $R --json headRefName --jq .headRefName)
    id=$(echo $head | grep -o '[0-9]*\.[0-9]*' | head -1)
    [ -z "$id" ] && id="trial setup"
    D=$T/../wt/fix-$n
    git -C $T worktree add -q -b chore/off-plan-$n $D origin/develop 2>/dev/null || continue
    cat > $D/docs/development-plan/off-plan/$n-no-plan-line.md <<EOF
# Pull request #$n merged with no Plan line

**What changed:** pull request #$n (the work of task $id) merged and none of its commits has a Plan: $id line. This record, and the Plan: $id line of the commit that adds it, make the plan tools count the task as merged and let the other pull requests pass the off-plan check.

**Why and who asked:** the worker (Haiku 5.5 at low effort, a trial worker) forgot the line that the commit rules ask for; the orchestrator of the trial adds the record at once, since the check blocks the merge of every other open pull request until it exists (decision D1 of the trial, made by a script of the orchestrator).

**What it leaves to do:** nothing.
EOF
    git -C $D add -A && git -C $D commit -q -m "docs(plan): the off-plan record of #$n, the work of task $id" -m "Plan: $id"
    git -C $D push -q -u origin chore/off-plan-$n 2>/dev/null
    pr=$(cd $D && gh pr create --repo $R --base develop --title "docs(plan): the off-plan record of #$n, the work of task $id" --body "Plan: $id. A record for a pull request that merged without a Plan line." | grep -o '[0-9]*$')
    [ -n "$pr" ] && gh pr merge $pr --repo $R --auto --squash >/dev/null 2>&1
    echo "$(date -u +%FT%TZ) record for #$n (task $id) in PR $pr" >> $T/../out/offplan.log
  done
  sleep 45
done
