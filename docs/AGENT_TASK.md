# Task: Build a personal landing page (single page, no third-party runtime dependencies)

## Goal
Build a simple, presentable one-page personal site — like a digital business card. Desktop and mobile friendly, with tasteful custom motion. No boilerplate template look — this should have a distinct visual identity, not a generic "hero + card grid" layout.

## Hard constraints
- **No third-party runtime dependencies** — i.e. nothing shipped to the browser may load from or depend on a third party. No CDN-loaded libraries (no GSAP, no Google Fonts, no icon fonts, no analytics scripts, no web fonts fetched from external hosts). Use:
  - System font stack or a font file self-hosted in the repo (only if a custom typeface is wanted — otherwise a well-chosen system font stack is preferred over adding a font dependency).
  - Vanilla CSS (transitions/keyframes) and vanilla JS (`IntersectionObserver`, CSS scroll-driven animation, or plain `requestAnimationFrame`) for any motion — no animation library shipped to the browser.
  - The final shipped HTML/CSS/JS should have zero external runtime calls (no fonts.googleapis.com, no cdnjs, no third-party fetches at all).
  - **Build-time tooling is fine and expected** (see repo requirements below) — `devDependencies` used only to lint, test, bundle, or minify are not "runtime dependencies" as long as nothing they pull in ends up executing in the visitor's browser or being fetched from a third party at runtime.
- **Single page.** No routing, no CMS, no backend.
- **Hosting:** static output deployable to Netlify via git-connected CI/CD (already in use). A custom domain is already owned and will be pointed at the Netlify site separately — no DNS/domain work needed from the agent.

## Repository & tooling requirements
- Deliver a **proper git repository**, not a loose HTML file — structured so it can be connected directly to Netlify for CI/CD.
- `package.json` with at minimum:
  - `dev` — runs a local dev/preview server for debugging
  - `build` — produces the static output ready for deploy (e.g. to `/dist` or `/public`)
  - `test` — runs an automated check suite (see below)
  - `lint` — runs formatting/linting checks
- `netlify.toml` at the repo root specifying the build command and publish directory, so Netlify's git-based CI/CD picks it up automatically on connect.
- A minimal test suite appropriate for a static site — e.g. HTML validity, broken-link/anchor checks, an accessibility pass (axe or similar), and a check that the build output actually generates. These should be things `npm test` can run in CI without a browser-farm dependency if possible (headless is fine).
- Optional but preferred: a `.github/workflows/ci.yml` (or equivalent) that runs `lint` + `test` + `build` on push/PR, independent of Netlify's own build — useful as a pre-merge gate even though Netlify will do the actual deploy build.
- `README.md` covering: local setup (`install` → `dev`), how to run tests, how to build, and a note on where to fill in the `TODO` placeholders (LinkedIn URL, email) before first deploy.
- Reasonable `.gitignore` (node_modules, build output, etc.).
- **Do not invent or imply projects, employers, or commitments not listed in the content data below.** No project list, no portfolio grid, no "current work" section — this is intentionally high-level.
- **No promissory language** — nothing like "available for hire," "let's build something together," "currently accepting clients," etc. Keep it descriptive, not pitchy.
- Respect `prefers-reduced-motion`.
- Accessible: visible keyboard focus states, sufficient contrast, semantic HTML.

## Design direction
Theme: software architecture, with light undertones of games and robotics — restrained, not literal (no game controllers, no robot clipart). Think: precise, structured, engineering-minded — closer to a schematic/spec-sheet sensibility than a "creative portfolio" sensibility. One deliberate custom-motion moment (e.g. a load-in sequence or a scroll-triggered reveal) rather than scattered hover effects everywhere. Take a real point of view on type and layout rather than defaulting to a centered hero + card grid.

## Content data

**Name:** Viktor

**One-line identity:**
Solution Architect working across software and game development.

**Location / origin line:**
Ukrainian, based in Stockholm, Sweden.

**Languages:** Ukrainian, English, Swedish.

**About (short, high-level — 2–4 sentences, do not expand into a career history):**
- PhD in Computer Science
- Working in software and game development since 2012
- Solution Architecture background, including experience managing engineering teams
- PMP and CSPO (Certified Scrum Product Owner) certified

**Interest line (use verbatim, this is a fixed quote):**
"Open to hearing about interesting problems — especially anything at the edge of frontend architecture, agentic systems, and robotics."

**Support note (small, secondary placement — e.g. near the footer, not the hero):**
A short note expressing support for Ukraine, with a link to:
https://savelife.in.ua/en/ (Come Back Alive — Ukrainian charitable foundation)
Keep this understated and sincere, not a banner or a call-to-action button. One or two sentences is enough, e.g. framing it as supporting Ukraine's defense/resilience, with the link as the action.

**Contact:**
- LinkedIn link — labelled as the place for more on his career (placeholder URL to be filled in by Viktor before deploy)
- Email link (mailto:) for direct contact (placeholder address to be filled in by Viktor before deploy)

**Explicitly excluded from this page:**
- No project list or portfolio section
- No mention of current employer name
- No future plans, career transition goals, or roadmap
- No blog/writing links unless later specified

## Deliverable
- A complete, ready-to-launch git repository (per the repo & tooling requirements above), not a loose HTML file — structured so connecting it to Netlify gives working CI/CD out of the box.
- Runs locally for debugging via the `dev` script.
- Leave clearly marked placeholders (e.g. `TODO: LinkedIn URL`, `TODO: email`) for the two links above so Viktor can drop in the real values before deploy.
