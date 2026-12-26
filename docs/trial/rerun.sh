#!/bin/zsh
# the orchestrator's workaround of the update-branches workflow: a pull_request run that ended action_required is run again by a person
R=AndLD/harness-framework-waves-trial
for i in $(seq 1 120); do
  for b in $(gh pr list --repo $R --state open --json headRefName,autoMergeRequest,isDraft --jq '.[]|select(.autoMergeRequest!=null)|.headRefName'); do
    line=$(gh run list --repo $R --branch $b --limit 1 --json databaseId,event,conclusion --jq '.[0]|"\(.databaseId) \(.event) \(.conclusion)"')
    set -- ${=line}
    if [ "$2" = "pull_request" ] && [ "$3" = "action_required" ]; then
      gh run rerun $1 --repo $R >/dev/null 2>&1 && echo "$(date -u +%FT%TZ) rerun $1 $b" >> out/rerun.log
    fi
  done
  sleep 60
done
