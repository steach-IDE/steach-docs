# Steach Docs

Global public documentation site for Steach products:
- **Scrib Studio** (`src/content/docs/scrib/studio/`) — Live public visual studio documentation (no `.tsp` / CLI internals).
- **Aegil** (`src/content/docs/aegil/`) — Coming Soon placeholder until public launch.

Built with Astro Starlight. Read `.claude/rules/writing-style.md` before changing any page.

## Commands

```sh
nvm use 22
pnpm dev          # serve http://localhost:4321 with live reload
pnpm lint         # check front-matter, internal links, anchors, TODOs, and secrets
pnpm build        # build static site into dist/
pnpm verify       # lint + build. Run before every commit.
```
