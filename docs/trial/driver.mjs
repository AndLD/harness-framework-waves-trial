// The orchestrator's driver of the waves trial (made-up machinery of a trial; nothing here is a product).
// It runs the loop of the procedure `run-flow` for one flow by waves: it asks `harness flow waves` which units can start, starts a worker
// (`claude -p`, one per unit, in a working copy of its own), logs "started" and "ended" entries and the usage samples as they happen,
// continues a worker once when its pull request conflicts, and writes every tick and event to a file, for the figures of the log.
// The owner's word (the limit, the mode, a pause, the usage read) is the file ctl.json, read at every tick.
import { spawn, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const [, , FLOW, ROOT = process.cwd()] = process.argv;
const ORCH = path.join(ROOT, "trial");
const WT = path.join(ROOT, "wt");
const OUT = path.join(ROOT, "out", `flow-${FLOW}`);
const CTL = path.join(ROOT, `ctl-${FLOW}.json`);
const STATE = path.join(OUT, "state.json");
const HARNESS = "node harness/tools/harness.mjs";
const SLUG = "AndLD/harness-framework-waves-trial";
const ALLOW =
  "Read,Write,Edit,Glob,Grep,Bash(git *),Bash(gh *),Bash(uv *),Bash(node harness/tools/harness.mjs *),Bash(ls *),Bash(cat *),Bash(mkdir *),Bash(python3 *)";
const TIMEOUT_MS = 25 * 60 * 1000;
const TICK_MS = 20 * 1000;
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(WT, { recursive: true });

const now = () => new Date();
const stamp = () => now().toISOString().slice(0, 16).replace("T", " ");
const sh = (cmd, cwd = ORCH) => {
  const r = spawnSync("/bin/zsh", ["-c", cmd], {
    cwd,
    encoding: "utf8",
    maxBuffer: 20e6,
  });
  return { out: (r.stdout ?? "") + (r.stderr ?? ""), code: r.status };
};
const ctl = () => ({
  workers: 2,
  run: "waves",
  rolling: false,
  pause: false,
  usage: null,
  ...JSON.parse(fs.readFileSync(CTL, "utf8")),
  ...(state.override ?? {}),
});
const state = fs.existsSync(STATE)
  ? JSON.parse(fs.readFileSync(STATE, "utf8"))
  : {
      units: {},
      logEntries: [],
      usageLines: [],
      logRecorded: 0,
      usageRecorded: 0,
      pendingRecord: null,
    };
const save = () => fs.writeFileSync(STATE, JSON.stringify(state, null, 1));
const event = (ev, extra = {}) =>
  fs.appendFileSync(
    path.join(OUT, "events.jsonl"),
    JSON.stringify({ t: now().toISOString(), flow: FLOW, ev, ...extra }) + "\n",
  );

const flowFile = () =>
  sh(
    `ls docs/development-plan/flows/flow-${FLOW}-*.md | grep -v log`,
  ).out.trim();
const logFile = () => flowFile().replace(/\.md$/, ".log.md");
const usageFile = "docs/development-plan/flows/usage.jsonl";
const gitShow = (f) => {
  const r = sh(`git show origin/develop:${f}`);
  return r.code === 0 ? r.out : "";
};

// The working files are what origin/develop holds plus what no record has carried yet
function materialize() {
  const base = gitShow(logFile());
  fs.writeFileSync(
    path.join(ORCH, logFile()),
    base.replace(/\n*$/, "\n") +
      state.logEntries
        .slice(state.logRecorded)
        .map((e) => "\n" + e + "\n")
        .join(""),
  );
  const ub = gitShow(usageFile);
  fs.writeFileSync(
    path.join(ORCH, usageFile),
    ub +
      state.usageLines
        .slice(state.usageRecorded)
        .map((l) => l + "\n")
        .join(""),
  );
}
function refresh() {
  sh("git fetch -q origin");
  sh(`git checkout -q -- ${logFile()} 2>/dev/null`);
  sh(`git ls-files --error-unmatch ${usageFile} >/dev/null 2>&1 && git checkout -q -- ${usageFile} || rm -f ${usageFile}`);
  sh("git merge -q --ff-only origin/develop");
  materialize();
}
function logEntry(text) {
  state.logEntries.push(text.replace(/`/g, "'"));
  save();
  materialize();
}
const usageFlags = (c) =>
  c.usage
    ? `--five-hour ${c.usage.five}@${c.usage.fiveReset} --weekly ${c.usage.weekly}@${c.usage.weeklyReset}`
    : "";
function sample(kind, step, unit, c, extra = "") {
  const before = fs.existsSync(path.join(ORCH, usageFile))
    ? fs
        .readFileSync(path.join(ORCH, usageFile), "utf8")
        .split("\n")
        .filter(Boolean).length
    : 0;
  const r = sh(
    `${HARNESS} flow sample ${FLOW} ${kind} ${step} ${unit.startsWith('step-') ? '' : '--unit ' + unit} ${usageFlags(c)} ${extra}`,
  );
  const lines = fs
    .readFileSync(path.join(ORCH, usageFile), "utf8")
    .split("\n")
    .filter(Boolean);
  for (const l of lines.slice(before)) state.usageLines.push(l);
  save();
  materialize();
  return ((r.out.match(/Log line: (.*)/) ?? [])[1] ?? "not read").replace(/^- \*\*Usage (before|after):\*\* /, "");
}
const modeFlags = (c) =>
  `--run ${c.run} --workers ${c.workers} ${c.rolling ? "--rolling" : "--strict"}`;

function parseWaves(text) {
  const start = [];
  const waits = [];
  for (const line of text.split("\n")) {
    let m = line.match(/^\s+(\S+) \(step (\d+)\):/);
    if (m) {
      start.push({ id: m[1], step: m[2] });
      continue;
    }
    m = line.match(/^\s+(\S+) \(step (\d+)\) is ready but waits: (.*)/);
    if (m) waits.push({ id: m[1], step: m[2], why: m[3] });
  }
  const notReady = (text.match(/^Not ready: (.*)/m) ?? [])[1] ?? "";
  return { start, waits, notReady };
}
const prs = () => {
  const r = sh(
    `gh pr list --repo ${SLUG} --state all --limit 100 --json number,headRefName,state,isDraft,mergeStateStatus,mergeable,autoMergeRequest,mergedAt,createdAt,title`,
  );
  try {
    return JSON.parse(r.out);
  } catch {
    return [];
  }
};
const prOf = (list, id) =>
  list
    .filter((p) =>
      new RegExp(`(^|/)${id.replace(".", "\\.")}-`).test(p.headRefName),
    )
    .sort((a, b) => b.number - a.number)[0];

function launch(id, step, prompt, resume) {
  const u = state.units[id];
  const dir = path.join(WT, id);
  const sid = resume ?? crypto.randomUUID();
  const outFile = path.join(OUT, `worker-${id}-${u.runs + 1}.json`);
  const args = [
    "-p",
    "--model",
    "claude-haiku-5-5",
    "--effort",
    "low",
    "--permission-mode",
    "auto",
    "--allowedTools",
    ALLOW,
    "--output-format",
    "json",
    ...(resume
      ? ["--resume", resume]
      : ["--session-id", sid, "--name", `flow-${FLOW}-step-${step}-${id}`]),
    prompt,
  ];
  const fd = fs.openSync(outFile, "w");
  const child = spawn("claude", args, {
    cwd: dir,
    detached: true,
    stdio: ["ignore", fd, fd],
  });
  u.runs += 1;
  u.sid = sid;
  u.pid = child.pid;
  u.outFile = outFile;
  u.startedAt = Date.now();
  u.state = "running";
  const timer = setTimeout(() => {
    try {
      process.kill(-child.pid);
    } catch {}
    event("timeout", { unit: id });
  }, TIMEOUT_MS);
  child.on("exit", (code) => {
    clearTimeout(timer);
    u.exited = { code, at: Date.now() };
    save();
  });
  save();
  return sid;
}

const U = (id) => (id.startsWith('step-') ? '' : `**Unit:** ${id} · `);
function startUnit(id, step, c) {
  const dir = path.join(WT, id);
  if (!fs.existsSync(dir)) {
    sh(`git worktree add --detach ${dir} origin/develop`);
    sh("uv sync -q", dir);
  }
  const prompt = sh(`${HARNESS} flow prompt ${FLOW} ${step} ${id.startsWith('step-') ? '' : '--unit ' + id}`).out;
  state.units[id] = { id, step, runs: 0, continues: 0, state: "starting" };
  const sid = launch(id, step, prompt);
  const line = sample("step-start", step, id, c, "--start cold");
  logEntry(
    `### ${stamp()} — step ${step} started\n- ${U(id)}**Executor:** cli · **Worker:** ${sid} · **Account:** an account of the trial · **Model:** Haiku 5.5 at low effort · **Permissions:** auto · **Estimate:** 1 SP, provisional\n- **Usage before:** ${line}`,
  );
  event("start", { unit: id, step, running: running().length });
}
const running = () =>
  Object.values(state.units).filter((u) => u.state === "running");

function finish(u, c) {
  let j = {};
  try {
    j = JSON.parse(fs.readFileSync(u.outFile, "utf8").split("\n").filter((l) => l.startsWith("{")).pop());
  } catch {
    j = { result: "(no JSON answer)", is_error: true };
  }
  const result = j.result ?? "";
  let status =
    (result.match(/^Status:\s*(\w+)/im) ?? [])[1]?.toLowerCase() ?? "unknown";
  const secs = Math.round(((u.exited?.at ?? Date.now()) - u.startedAt) / 1000);
  const mu = j.modelUsage ?? {};
  const tok = Object.values(mu).reduce(
    (a, m) =>
      a +
      (m.inputTokens ?? 0) +
      (m.cacheReadInputTokens ?? 0) +
      (m.cacheCreationInputTokens ?? 0) +
      (m.outputTokens ?? 0),
    0,
  );
  u.state = "ended";
  u.lastStatus = status;
  if (status === "unknown") status = prOf(prs(), u.id)?.state === "MERGED" ? "done" : "partial";
  u.secs = (u.secs ?? 0) + secs;
  u.tokens = (u.tokens ?? 0) + tok;
  u.cost = (u.cost ?? 0) + (j.total_cost_usd ?? 0);
  const line = sample(
    "step-end",
    u.step,
    u.id,
    c,
    `--tokens ${tok} --model claude-haiku-5-5`,
  );
  fs.writeFileSync(path.join(OUT, `report-${u.id}-${u.runs}.txt`), result);
  const pr = prOf(prs(), u.id);
  logEntry(
    `### ${stamp()} — step ${u.step} ended: ${status}\n- ${U(u.id)}**Usage after:** ${line} · **Measured:** ${secs}s of wall time, ${tok} tokens, $${(j.total_cost_usd ?? 0).toFixed(3)} (run ${u.runs}) · **Pull requests merged:** ${pr ? `#${pr.number}, ${pr.state === "MERGED" ? "merged" : "auto-merge on, not merged yet"}` : "none"} · **Ids done:** ${status === "done" ? `${u.id} once its pull request merges` : "—"}\n- **Report:** ${result.split("\n").slice(0, 4).join(" | ").slice(0, 500)}`,
  );
  event("end", {
    unit: u.id,
    status,
    secs,
    tokens: tok,
    cost: j.total_cost_usd,
    pr: pr?.number,
  });
}


// A record: a pull request that carries the log entries and the usage samples as they stand (the procedure `run-flow`, step 8)
function record(c) {
  if (state.pendingRecord) { event('record-skipped', { why: 'one is open' }); return }
  const k = { log: state.logEntries.length, usage: state.usageLines.length }
  const name = `record-${FLOW}-${Date.now()}`
  const dir = path.join(WT, name)
  sh(`git worktree add -q -b ${name} ${dir} origin/develop`)
  const base = gitShow(logFile())
  fs.writeFileSync(path.join(dir, logFile()), base.replace(/\n*$/, '\n') + state.logEntries.slice(state.logRecorded, k.log).map((e) => '\n' + e + '\n').join(''))
  fs.writeFileSync(path.join(dir, usageFile), gitShow(usageFile) + state.usageLines.slice(state.usageRecorded, k.usage).map((l) => l + '\n').join(''))
  let flowText = fs.readFileSync(path.join(dir, flowFile()), 'utf8')
  for (const [from, to] of c.patch ?? []) flowText = flowText.replace(from, to)
  fs.writeFileSync(path.join(dir, flowFile()), flowText)
  sh(`${HARNESS} plan summary`, dir);
  sh(`git add -A && git commit -q -m ${JSON.stringify('docs(plan): ' + c.record)} -m "Plan: flow ${FLOW}"`, dir)
  const push = sh(`git push -q -u origin ${name}`, dir)
  const created = sh(`gh pr create --repo ${SLUG} --base develop --head ${name} --title ${JSON.stringify('docs(plan): ' + c.record)} --body ${JSON.stringify('Plan: flow ' + FLOW + '. A record of the flow: its log and its usage samples as they stand.')}`, dir).out
  const number = Number((created.match(/pull\/(\d+)/) ?? [])[1])
  if (number) { sh(`gh pr merge ${number} --repo ${SLUG} --auto --squash`); state.pendingRecord = { pr: number, ...k }; event('record-opened', { pr: number, ...k }) } else event('record-failed', { out: (push.out + created).slice(0, 400) })
  state.lastRecord = c.record; save()
}

function applyAuto(c) {
  state.override ??= {};
  state.autoDone ??= [];
  const all = Object.values(state.units);
  const ended = all.filter((u) => u.state === "ended" && !u.id.startsWith("step-")).length;
  const stepEnded = all.filter((u) => u.state === "ended" && u.id.startsWith("step-")).length;
  for (const a of c.auto ?? []) {
    if (state.autoDone.includes(a.id)) continue;
    const b = a.blocked ? state.units[a.blocked] : null;
    const ok = a.after != null ? ended >= a.after : a.afterSteps != null ? stepEnded >= a.afterSteps : b ? b.state === "ended" && b.lastStatus === "blocked" && b.continues >= 1 : false;
    if (!ok) continue;
    state.autoDone.push(a.id);
    Object.assign(state.override, a.set ?? {});
    if (a.note) logEntry(a.note.replace("{ts}", stamp()));
    event("auto", { id: a.id, set: a.set });
    save();
  }
}

async function tick() {
  applyAuto(ctl());
  const c = ctl();
  refresh();
  const list = prs();
  const stText = sh(`${HARNESS} flow status ${FLOW} ${modeFlags(c)}`).out;
  for (const u of Object.values(state.units)) {
    if (u.state === "running" && !u.exited && u.pid) {
      let alive = true;
      try { process.kill(u.pid, 0); } catch { alive = false; }
      if (!alive) u.exited = { code: null, at: fs.statSync(u.outFile).mtimeMs };
    }
    if (u.state === "running" && u.exited) {
      u.exited.handled = true;
      finish(u, c);
    }
  }
  // a pull request that conflicts, or a worker that did not finish: continue it once in its session
  for (const u of Object.values(state.units)) {
    if (u.state !== "ended") continue;
    const pr = prOf(list, u.id);
    const dirty =
      pr &&
      pr.state === "OPEN" &&
      (pr.mergeable === "CONFLICTING" || pr.mergeStateStatus === "DIRTY");
    if ((u.lastStatus === "partial" || u.lastStatus === "blocked" || (u.lastStatus === "unknown" && pr?.state !== "MERGED" && (!pr || pr.isDraft || !pr.autoMergeRequest))) && u.continues < 1) {
      u.continues += 1;
      u.state = "running";
      delete u.exited;
      launch(
        u.id,
        u.step,
        'Continue: your report was not "done". Finish the task if you can, otherwise stay blocked and say why in the same report form.',
        u.sid,
      );
      event("continue", { unit: u.id, why: "not done" });
      logEntry(
        `### ${stamp()} — step ${u.step} started\n- ${U(u.id)}**Executor:** cli, the same worker continued once (the first report was ${u.lastStatus}) · **Worker:** ${u.sid} · **Model:** Haiku 5.5 at low effort`,
      );
    } else if (pr?.state === "MERGED" && u.lastStatus !== "blocked" && !u.planFix && stText.includes(`${u.id} ✅ (no merged pull request)`)) {
      u.planFix = true; u.continues += 1; u.state = "running"; delete u.exited;
      launch(u.id, u.step, `The squash commit of your merged pull request #${pr.number} has no "Plan: ${u.id}" line, so the plan tools do not count ${u.id} as merged. Open a small pull request (a docs commit) whose commit message carries the line "Plan: ${u.id}", for example a line in the task log, enable auto-merge on it, and end with the same step report.`, u.sid);
      event("continue", { unit: u.id, why: "no Plan line in the merged commit", pr: pr.number });
      logEntry(`### ${stamp()} — step ${u.step} started\n- ${U(u.id)}**Executor:** cli, the same worker continued: the squash commit of #${pr.number} has no Plan line, so the status does not count the unit as merged · **Worker:** ${u.sid} · **Model:** Haiku 5.5 at low effort`);
    } else if (dirty && u.continues < 3 && c.pause !== "all") {
      u.continues += 1;
      u.state = "running";
      delete u.exited;
      launch(
        u.id,
        u.step,
        "Your pull request conflicts with develop. Run `node harness/tools/harness.mjs branch update`, resolve what is left (keep both sides; a generated block is rewritten by `node harness/tools/harness.mjs plan summary`), run the checks, push, and check that auto-merge is still on. End with the same step report.",
        u.sid,
      );
      event("continue", { unit: u.id, why: "conflict", pr: pr.number });
      logEntry(
        `### ${stamp()} — step ${u.step} started\n- ${U(u.id)}**Executor:** cli, the same worker continued: its pull request #${pr.number} conflicts with develop · **Worker:** ${u.sid} · **Model:** Haiku 5.5 at low effort`,
      );
    } else if (
      pr &&
      pr.state === "OPEN" &&
      !pr.autoMergeRequest &&
      u.lastStatus === "done" &&
      !u.autoMergeNudged &&
      !pr.title.startsWith("chore(plan): claim")
    ) {
      u.autoMergeNudged = true;
      sh(`gh pr merge ${pr.number} --repo ${SLUG} --auto --squash`);
      event("late-automerge", { unit: u.id, pr: pr.number });
    }
  }
  state.contDone ??= [];
  for (const k of c.cont ?? []) {
    const u = state.units[k.id];
    if (state.contDone.includes(k.key) || !u || u.state !== "ended") continue;
    state.contDone.push(k.key);
    u.state = "running"; delete u.exited; u.continues += 1;
    launch(u.id, u.step, k.prompt, u.sid);
    event("continue", { unit: u.id, why: k.why });
    logEntry(`### ${stamp()} — step ${u.step} started\n- ${U(u.id)}**Executor:** cli, the same worker continued after the decision: ${k.why} · **Worker:** ${u.sid} · **Model:** Haiku 5.5 at low effort`);
  }
  // the record, when one is pending, is merged?
  if (state.pendingRecord) {
    const p = list.find((x) => x.number === state.pendingRecord.pr);
    if (p?.state === "MERGED") {
      state.logRecorded = state.pendingRecord.log;
      state.usageRecorded = state.pendingRecord.usage;
      event("record-merged", { pr: p.number });
      state.pendingRecord = null;
      refresh();
    }
  }
  state.notesDone ??= [];
  for (const n of c.notes ?? []) {
    if (state.notesDone.includes(n.id)) continue;
    state.notesDone.push(n.id);
    logEntry(n.text.replace("{ts}", stamp()));
    event("note", { id: n.id });
  }
  if (c.record && c.record !== state.lastRecord) record(c);
  const run = running();
  const w = sh(
    `${HARNESS} flow waves ${FLOW} ${modeFlags(c)} ${usageFlags(c)}`,
  ).out;
  const p = parseWaves(w);
  const free = c.workers - run.length;
  fs.appendFileSync(
    path.join(OUT, "ticks.jsonl"),
    JSON.stringify({
      t: now().toISOString(),
      running: run.map((u) => u.id),
      limit: c.workers,
      run: c.run,
      rolling: c.rolling,
      canStart: p.start.map((s) => s.id),
      waits: p.waits.map((x) => `${x.id}:${x.why.slice(0, 60)}`),
      notReady: p.notReady.slice(0, 200),
    }) + "\n",
  );
  const openUnits = Object.values(state.units).filter((u) => u.state === "ended" && !u.id.startsWith("step-") && prOf(list, u.id)?.state === "OPEN").length;
  if (!c.pause && c.run === "steps" && run.length === 0 && openUnits === 0) {
    const nx = sh(`${HARNESS} flow next ${FLOW} --run steps`).out;
    const m = nx.match(/Next step of flow \d+: (\d+) \[(\w+)\], state (\S+)/);
    event("steps-next", { next: m ? `${m[1]} ${m[2]} ${m[3]}` : nx.slice(0, 120) });
    const line = stText.split("\n").find((l) => l.startsWith(`  step ${m?.[1]} [`)) ?? "";
    const ids = line.split(": ").slice(1).join(": ");
    const allMarked = m && ids && !ids.includes("⬜") && !ids.includes("🟡");
    if (m && allMarked) event("steps-skip", { step: m[1], why: "every id is marked ✅, only a merged pull request is missing" });
    else if (m && m[2] === "tasks" && !m[3].includes("⏸") && !state.units[`step-${m[1]}`]) {
      const g = sh(`${HARNESS} flow gate ${FLOW} ${m[1]} ${usageFlags(c)}`).out.split("\n")[0];
      if (/^Gate: GO/.test(g)) startUnit(`step-${m[1]}`, m[1], c);
      else event("gate", { step: m[1], gate: g });
    }
  }
  if (!c.pause && c.run === "waves") {
    let slots = free;
    for (const s of p.start) {
      if (slots <= 0) break;
      if (state.units[s.id]) continue;
      const g = sh(
        `${HARNESS} flow gate ${FLOW} ${s.step} --unit ${s.id} ${usageFlags(c)}`,
      ).out.split("\n")[0];
      if (!/^Gate: GO/.test(g)) {
        event("gate", { unit: s.id, gate: g });
        continue;
      }
      startUnit(s.id, s.step, c);
      slots -= 1;
    }
  }
  save();
  const pending = Object.values(state.units).filter(
    (u) => u.state === "running",
  ).length;
  const open = Object.values(state.units).filter(
    (u) =>
      u.state === "ended" &&
      u.lastStatus === "done" &&
      prOf(list, u.id)?.state === "OPEN",
  ).length;
  return { pending, open, canStart: p.start.length, text: w };
}

fs.writeFileSync(path.join(OUT, "driver.pid"), String(process.pid));
event("driver-start", { ctl: ctl() });
let idleTicks = 0;
for (;;) {
  try {
    const r = await tick();
    idleTicks =
      r.pending === 0 && r.open === 0 && r.canStart === 0 ? idleTicks + 1 : 0;
    if (idleTicks >= 4 && fs.existsSync(path.join(OUT, "exit-when-idle"))) {
      event("driver-exit", { why: "idle" });
      break;
    }
  } catch (e) {
    event("driver-error", { error: String(e).slice(0, 300) });
  }
  if (fs.existsSync(path.join(OUT, "STOP"))) {
    event("driver-exit", { why: "STOP file" });
    break;
  }
  await new Promise((r) => setTimeout(r, TICK_MS));
}
