# Active context
_Volatile. Overwrite each session; keep under ~60 lines. Last updated: 2026-12-20_

## Current focus
- Modernization in steps. Step 1 (bug fixes, CDN integrity checks) and the SEO update are live and checked.

## Recent changes
- `index.html`: added a `<tfoot>` Total row (`#expenseTotal`), recalculated in `updateUI()`. Browser-tested in headless Edge (add, edit, delete, reload, import).
- Memory bank, agent instructions, and hooks committed (b474944).
- Merged 2 incoming README commits without conflict; they had no net effect.
- Git identity set for this repository only.
- `index.html`: delete-user handler now loops backwards, so no expense is skipped; Total row made bold with the Bootstrap 4 class (browser-tested).
- `index.html`: share codes are now compact and alphanumeric (about 5x shorter); touch devices open the native share sheet. Old links still load. See decisions/0001.
- `index.html`: user text goes through `escapeHtml()` before it is inserted as HTML (fixes XSS via links, codes, and files).
- `index.html`: `isValidData()` rejects malformed links, codes, and files before saving; settlement loop no longer freezes on an exact 1 paisa balance.
- SEO update: new head metadata, preview image and icons in `images/`, landmarks, labels, how-to and question sections, README and SEO guide rewritten. Placeholder analytics and Font Awesome removed.
- Step 1: editing keeps the expense in the list until saved (`editingExpense`), renames are trimmed before the duplicate check, share links load in an already open tab (`hashchange`), CDN files have integrity hashes.
- Step 2 done: "Split among" is checkboxes with Select all; `ask()` (one `<dialog>`) replaces confirm/prompt, `showMessage()` replaces alert, `showFieldError()` shows form errors.

## Next steps
- Proposed, awaiting maintainer approval: step 3 (remove jQuery), optional dark mode and Indian number format. Keep Bootstrap 4.
1. Test share links on a real iPhone (WhatsApp, Messages).
2. Confirm build, test, lint, and local-run commands with the maintainer.

## Open questions and blockers
- None.
