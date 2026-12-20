# Active context
_Volatile. Overwrite each session; keep under ~60 lines. Last updated: 2026-12-20_

## Current focus
- Expense total added to the Expenses table; waiting to be committed.

## Recent changes
- `index.html`: added a `<tfoot>` Total row (`#expenseTotal`), recalculated in `updateUI()`. Not yet checked in a browser.
- Memory bank initialized from repository evidence.

## Next steps
1. Maintainer sets a Git identity, then commits the staged files.
2. Pull `origin/main` (2 commits behind) and resolve any README.md conflict before pushing.
3. Check the Total row in a browser (add, edit, delete, import).
4. Confirm build, test, lint, and local-run commands with the maintainer.

## Open questions and blockers
- Commits fail with "Author identity unknown": no `user.name`/`user.email` is configured on this PC. The maintainer has to choose the identity.
- Undecided: commit the memory-bank setup together with the expense total, or separately.
- README.md is rewritten locally and also edited in the incoming commits, so a merge conflict is possible.
