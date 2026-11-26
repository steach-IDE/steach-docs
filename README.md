# Steach Docs

Public documentation site for Steach products, built with Astro Starlight:
- **Scrib Studio** — Visual UI studio, interactive prototypes, AI Assistant, and Flutter export.
- **Aegil** — Coming soon.

## Local development

```sh
nvm use 22
pnpm install
pnpm dev       # http://localhost:4321
pnpm verify    # lint (front-matter, links, anchors, secrets) + production build
```

## Contributing

Every change follows our commit convention (`type(scope): subject`, <= 72 chars, lowercase, imperative) and passes `pnpm verify`.
