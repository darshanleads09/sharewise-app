// Copilot Memory Bank: PreCompact hook.
// Refreshes generated memory blocks before the conversation is compacted.
// PreCompact only supports common output, so the reminder is shown as a systemMessage.
const lib = require('./memory-lib');

const input = lib.readHookInput();
const cwd = input.cwd || process.cwd();

const runtimeIssue = lib.nodeVersionIssue(process.version);
if (runtimeIssue) {
  process.stdout.write(JSON.stringify({ systemMessage: 'Memory Bank PreCompact hook skipped. ' + runtimeIssue }));
  process.exit(0);
}

if (!lib.claimHookRun(cwd, input, 'PreCompact')) process.exit(0); // same event already handled by another config

let res;
try { res = lib.sync(cwd, { mode: 'managed' }); } catch { process.exit(0); }
if (res.skipped) process.exit(0);

process.stdout.write(JSON.stringify({
  systemMessage: lib.summarize(res) + ' Context is being compacted: update memory-bank/activeContext.md and progress.md (or run /memory-update) if this session produced decisions or progress worth keeping.'
}));
