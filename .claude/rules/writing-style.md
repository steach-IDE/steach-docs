---
paths:
  - "src/content/docs/**"
---

# How to write a page

Readers are product designers using Scrib Studio (no code), application developers, and AI coding agents building with Scrib + Aegil.

1. **Front-matter:** `title`, `description` (both in double quotes), `sidebar.order`, `last_verified: YYYY-MM-DD`.
2. **First line: `**In one sentence:** ...`** The point of the page in plain words.
3. **Lead with concrete visuals or real code,** then explain the rules.
4. **Say what can go wrong** in a table: `What you see | Why | What to do`.
5. **Every internal link** (`/scrib/...` or `/aegil/...`) and `#anchor` must resolve (`pnpm lint` enforces this).
