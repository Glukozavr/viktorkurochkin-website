# viktorkurochkin.com

Viktor Kurochkin's personal one-page website. A static site, no framework, no backend — built with [Vite](https://vitejs.dev/) for local dev/build tooling only.

## Local setup

```bash
npm install
npm run dev
```

This starts a local dev server (with hot reload) — Vite will print the local URL to open.

## Testing

```bash
npm test
```

Builds the site and runs the check suite (`tests/`) against the build output:

- **build output** — confirms `npm run build` actually produces `dist/index.html` and assets
- **HTML validity** — [html-validate](https://html-validate.org/) against the built markup
- **anchors** — every in-page `href="#…"` link resolves to a real element id (a broken-link check for internal navigation)
- **accessibility** — an [axe-core](https://github.com/dequelabs/axe-core) pass over the built DOM via jsdom (headless, no browser install required)

## Linting

```bash
npm run lint
```

Runs `prettier --check` over the project. Use `npx prettier --write .` to auto-fix formatting.

## Build

```bash
npm run build
```

Outputs the static site to `dist/`, which is what gets deployed (see `netlify.toml` — Netlify runs `npm run build` and publishes `dist/` automatically once the repo is connected).

## Before first deploy

Two placeholders in [`index.html`](index.html) need real values — search for `TODO`:

- `TODO_LINKEDIN_URL` — the LinkedIn profile link
- `TODO_EMAIL` — the `mailto:` address for the contact link

Both are marked with `data-todo="true"` so they're easy to find and to keep out of automated checks until filled in.
