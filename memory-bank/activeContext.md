# Active context
_Volatile. Overwrite each session; keep under ~60 lines. Last updated: 2026-12-20_

## Current focus
- Expense total is committed, merged, and pushed to `origin/main`.

## Recent changes
- `index.html`: added a `<tfoot>` Total row (`#expenseTotal`), recalculated in `updateUI()`. Browser-tested in headless Edge (add, edit, delete, reload, import).
- Memory bank, agent instructions, and hooks committed (b474944).
- Merged 2 incoming README commits without conflict; they had no net effect.
- Git identity set for this repository only.
- `index.html`: delete-user handler now loops backwards, so no expense is skipped; Total row made bold with the Bootstrap 4 class (browser-tested).

## Next steps
1. Confirm the changes on the live site.
2. Confirm build, test, lint, and local-run commands with the maintainer.

## Open questions and blockers
- None.
