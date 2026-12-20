// Copilot Memory Bank: ranked recall of task and decision records.
// Usage: node .github/hooks/memory-recall.js "<keywords>" [--top N] [--cwd DIR]
// Hooks cannot inject prompt-specific context, so the agent runs this at task start.
'use strict';
const path = require('path');
const lib = require('./memory-lib');

const runtimeIssue = lib.nodeVersionIssue(process.version);
if (runtimeIssue) {
  process.stderr.write('Memory Bank: ' + runtimeIssue + '\n');
  process.exit(1);
}

const args = process.argv.slice(2);
let top = 3;
let cwd = process.cwd();
const options = { includeArchived: false, refresh: false };
let action;
let apply = false;
const words = [];
const fail = (message) => { process.stderr.write(message + '\n'); process.exit(1); };
for (let i = 0; i < args.length; i++) {
  const value = () => {
    const next = args[++i];
    if (next === undefined || next.startsWith('--')) fail('Missing value for ' + args[i - 1]);
    return next;
  };
  if (args[i] === '--top') top = Math.min(20, Math.max(1, parseInt(value(), 10) || 3));
  else if (args[i] === '--cwd') cwd = path.resolve(value());
  else if (args[i] === '--include-archived') options.includeArchived = true;
  else if (args[i] === '--refresh') options.refresh = true;
  else if (args[i] === '--json') options.json = true;
  else if (args[i] === '--apply') apply = true;
  else if (['--evidence', '--archive', '--restore'].includes(args[i])) action = { name: args[i], value: value() };
  else if (args[i] === '--consolidate') action = { name: args[i] };
  else if (args[i].startsWith('--')) fail('Unknown option: ' + args[i]);
  else words.push(args[i]);
}

try {
  if (action) {
    let result;
    if (action.name === '--evidence') result = lib.captureEvidence(cwd, action.value);
    else if (action.name === '--consolidate') {
      const records = lib.loadRecords(cwd, { cache: apply, includeArchived: true });
      result = { candidates: lib.consolidationCandidates(records, lib.assessRecords(cwd, records)), applied: apply };
      if (apply) result.sync = lib.sync(cwd);
    } else {
      result = lib.archiveRecord(cwd, action.value, { restore: action.name === '--restore', apply });
      if (apply) lib.sync(cwd);
    }
    process.stdout.write(lib.stableStringify(result));
    process.exit(0);
  }
} catch (err) {
  process.stderr.write('Memory Bank: ' + err.message + '\n');
  process.exit(1);
}

const stats = {};
const records = lib.loadRecords(cwd, Object.assign({}, options, { stats }));
const assessments = lib.assessRecords(cwd, records);
const hits = lib.rankRecords(words.join(' '), records, top, { assessments, includeArchived: options.includeArchived });
if (options.json) {
  process.stdout.write(lib.stableStringify({ hits, index: stats }));
  process.exit(0);
}
if (!hits.length) {
  process.stdout.write('No matching task or decision records' + (records.length ? '' : ' (memory-bank has no records yet)') + '.\n');
  process.exit(0);
}
process.stdout.write('Relevant memory (verify against code):\n');
for (const h of hits) {
  const r = h.record;
  process.stdout.write('- ' + r.id + ' [' + r.status + '] ' + r.title + ' -> memory-bank/' + r.rel + ' (score ' + h.score.toFixed(2) + ')\n');
  process.stdout.write('  ' + h.guidance + ': ' + h.excerpt.replace(/\r?\n/g, ' ') + '\n');
  process.stdout.write('  Evidence: ' + h.provenance.state + ' (source hashes only; not a fresh test run)' +
    (h.provenance.sources.length ? '; ' + h.provenance.sources.map((source) => source.path + ' [' + source.state + ']').join(', ') : '') + '\n');
  if (h.provenance.conflicts.length) process.stdout.write('  Contradicts: ' + [...new Set(h.provenance.conflicts)].join(', ') + '\n');
  if (h.provenance.supersededBy.length) process.stdout.write('  Superseded by: ' + h.provenance.supersededBy.join(', ') + '\n');
}
