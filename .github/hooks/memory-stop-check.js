// Copilot Memory Bank: Stop hook.
// Refreshes generated memory blocks. If code changed after memory was last updated,
// keeps the agent running once so it can update the narrative memory before finishing.
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const lib = require('./memory-lib');

const input = lib.readHookInput();

if (input.stop_hook_active) process.exit(0); // loop guard: never block twice

const cwd = input.cwd || process.cwd();
const mem = path.join(cwd, 'memory-bank', 'activeContext.md');
if (!fs.existsSync(mem)) process.exit(0);

const runtimeIssue = lib.nodeVersionIssue(process.version);
if (runtimeIssue) {
  process.stdout.write(JSON.stringify({ systemMessage: 'Memory Bank Stop hook skipped. ' + runtimeIssue }));
  process.exit(0);
}

// Candidate files: git's changed files, or (outside a git repo) a bounded workspace scan.
let candidates;
try {
  const status = cp.execFileSync('git', ['status', '--porcelain', '-z'], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000 });
  candidates = lib.parseGitStatusZ(status);
} catch {
  candidates = lib.walk(cwd, 8).files;
}

// Staleness is measured before sync so the sync's own writes cannot hide it.
const memTime = fs.statSync(mem).mtimeMs;
const memoryStale = candidates
  .filter((f) => !f.startsWith('memory-bank/'))
  .some((f) => {
    try { return fs.statSync(path.join(cwd, f)).mtimeMs > memTime; } catch { return false; }
  });

let syncNote = '';
try {
  const res = lib.sync(cwd, { mode: 'managed' });
  if (res.changed.length) syncNote = ' Generated blocks were refreshed automatically (' + res.changed.join(', ') + '); do not edit inside <!-- mb:auto:* --> blocks.';
} catch { /* best effort */ }

if (!memoryStale) process.exit(0); // memory is current: let the agent stop
if (!lib.claimHookRun(cwd, input, 'Stop')) process.exit(0); // same event already handled by another config

const reason = 'Files changed since memory was last updated. Update memory-bank/activeContext.md and progress.md (and the task record, if any; add a decisions/ record if a design choice was made or resolve any proposed decisions), then finish.' + syncNote;
process.stdout.write(lib.stopOutput(reason, lib.hookFormat(input)));
