# 0001. Compact share links instead of a URL shortener

- Status: accepted
- Date: 2026-12-20
- Supersedes:
- Contradicts:

## Context
Shared links were over 1,000 characters for a small group and could contain `=`, `+` or `/`. iPhone users reported that the full link was not clickable after sharing.

## Decision
Encode the data compactly as base62 (letters and digits, prefix `s`) in the URL hash, and use the native share sheet on touch devices. Older Base64 links still decode.

## Alternatives considered
- Third-party shortener (e.g. TinyURL): sends names and expenses to another service, against the README promise that data is never sent to servers.
- Own short-link backend: shortest links, but needs a server and storage for a static site.

## Consequences
Links are about 5x shorter but still grow with the number of expenses. The 2000-character limit remains. Cached older pages cannot read new codes. Not yet confirmed on a real iPhone.

## Evidence
```json
[{
  "path": "index.html",
  "sha256": "d94ed56a907fdba7ce515fbfe1e0652e31f20d675199dcb9c948de67f2574173"
}]
```
