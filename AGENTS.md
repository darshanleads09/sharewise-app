<!-- memory-bank:start -->
## Memory bank
This project keeps persistent agent memory in `memory-bank/`.
- At the start of non-trivial work, read `memory-bank/activeContext.md` and `memory-bank/progress.md` unless a session-start hook already injected them.
- Find related past work with `node .github/hooks/memory-recall.js "<keywords>" --top 3`; verify recalled claims against current code.
- Before finishing work that changed files, update `activeContext.md` and `progress.md` (and a `tasks/` or `decisions/` record when substantial).
- Never edit inside generated `mb:auto` blocks and never store secrets.
<!-- memory-bank:end -->
