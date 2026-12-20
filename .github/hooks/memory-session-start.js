// Copilot Memory Bank: SessionStart hook.
// Refreshes generated memory blocks, then injects activeContext.md, progress.md and health notes.
const fs = require('fs');
const path = require('path');
const lib = require('./memory-lib');

const input = lib.readHookInput();
const cwd = input.cwd || process.cwd();
const base = path.join(cwd, 'memory-bank');
const read = (f) => {
  try { return fs.readFileSync(path.join(base, f), 'utf8'); } catch { return null; }
};

if (!read('activeContext.md') && !read('progress.md')) process.exit(0); // no memory bank: do nothing
const format = lib.hookFormat(input);
if (!lib.claimHookRun(cwd, input, 'SessionStart')) process.exit(0); // same event already handled by another config

const runtimeIssue = lib.nodeVersionIssue(process.version);
if (runtimeIssue) {
  process.stdout.write(lib.sessionStartOutput('Memory Bank SessionStart hook skipped. ' + runtimeIssue, format));
  process.exit(0);
}

let syncLine = '';
let healthLines = [];
let proposed = 0;
try {
  syncLine = lib.summarize(lib.sync(cwd, { mode: 'managed' }));
  const issues = lib.checkHealth(cwd).issues;
  proposed = issues.filter((i) => /proposed/.test(i.message)).length;
  healthLines = issues.filter((i) => i.severity !== 'info').slice(0, 10).map((i) => '- [' + i.severity + '] ' + i.file + ': ' + i.message);
} catch (err) {
  syncLine = 'Memory sync failed: ' + (err && err.message ? err.message : err);
}

const active = read('activeContext.md');
const progress = read('progress.md');

// Surface likely-relevant episodes so recall does not depend on the agent remembering to run it.
let recallLines = [];
try {
  const sections = lib.parseSections(active || '');
  const records = lib.loadRecords(cwd);
  recallLines = lib.rankRecords([sections['current focus'], sections['next steps']].join(' '), records, 3, { assessments: lib.assessRecords(cwd, records) })
    .map((h) => '- ' + h.record.id + ' [' + h.record.status + '] ' + h.record.title + ' -> memory-bank/' + h.record.rel + ' (' + h.guidance + ')');
} catch { /* recall is advisory */ }

const ctx = lib.buildSessionContext({ active, progress, syncLine, healthLines, proposed, recallLines });

process.stdout.write(lib.sessionStartOutput(ctx, format));
