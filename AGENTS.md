# Ternary Club documentation website

The documentation website of Ternary Club at https://ternary.cdias.dev: a Docusaurus 3 site in English and
Portuguese (pt-BR) with a live demo that runs the real TERRY assembler and TAYLOR processor through
WebAssembly.

## Requirements

- Project requirements: `~/dev/projects/ternary-club/SPEC.md` (the Documentation website and Hosting
  sections, user stories 1 to 10, and the thesis errata list in Further Notes).
- Sourced research behind the primer and prior art pages:
  `~/dev/projects/ternary-club/research/ternary-computing.md`.
- Contracts documented here, never copied: `taylor/spec/contract.md` and `taylor/spec/isa.json`,
  `terryc/spec/terry.md`, `truman/spec/truman.md`. The site documents them; change them in their own
  repositories.

## Layout

The build expects `taylor`, `truman` and `playground-frontend` checked out next to this repository, on their
`v1` branches, with the playground's own siblings (`terryc`) beside them. `truman` must be built
(`build/truman`). `TAYLOR_DIR`, `TRUMAN_DIR` and `PLAYGROUND_DIR` override the paths.

| Path | Role |
|---|---|
| `docs/`, `i18n/pt-BR/` | The documentation and its Portuguese translation, one file each |
| `src/pages/` | The home page and the About page |
| `src/components/Isa/` | Components that render generated reference data |
| `programs/` | Every tutorial and demo program as a `.try` or `.tru` file with its `.out` expected output |
| `scripts/` | Generation, sync and check scripts, all TypeScript |
| `e2e/` | Headless Playwright tests |

## Build

```sh
npm ci
npm run prepare-site   # sync the toolchain, then generate
npm run typecheck
npm run build          # static site in build/
npm run serve          # serves build/ for every locale
npm start              # development server
```

- `npm run sync` copies `public/toolchain.wasm` and `src/toolchain/protocol.ts` from
  `playground-frontend`, and bundles the playground's own worker into `static/toolchain-worker.js`. If
  the wasm is missing it runs the playground's `wasm/build.sh` (needs zig). The copies are git-ignored; never
  edit them.
- `npm run generate` reads `taylor/spec/isa.json` into `src/generated/isa.json`, and assembles and runs every
  program in `programs/` through the wasm, failing if a program does not print its `.out` file. A `.tru` program is compiled with the `truman` CLI
  and its generated TERRY is what gets assembled, run and shown. Never write
  instruction tables, truth tables, faults or host calls by hand.
- The English text of instruction effects, fault descriptions and host call arguments comes from
  `isa.json`. Their Portuguese text is `scripts/isa-pt-BR.json`, keyed by the English string. Generation
  fails on a missing, unused or outdated entry, so when `isa.json` changes, update that file.
- `npm run check:i18n` fails when an English page has no pt-BR file, because Docusaurus would silently fall
  back to English.

## Tests

```sh
npx playwright install chromium
npm test            # tests build/, so run npm run build first
```

The tests run headless Chromium against `docusaurus serve` of `build/` on port 4721. They cover the home
page, the live demo (hello world and an edited rerun), the instruction reference against `isa.json`
itself, the locale switch and a phone viewport. Never run a browser headed or in a way that takes focus on
the Mac, and close browsers when done.

CI (`.github/workflows/ci.yml`) checks out `taylor`, `terryc`, `truman` and `playground-frontend` at `v1`, builds `truman`, installs zig,
builds the wasm, generates, typechecks, builds and
tests.

## Content rules

- Machine facts come only from `contract.md` and `isa.json`. The SPEC and research notes describe the 2021
  state and proposals, so check them against the contract before writing a fact.
- State metrics and their limits: radix economy always names its metric.
- TRUMAN output shown on the site comes from the compiler through `npm run generate`, never by hand.
- Every page exists in English and pt-BR. Translate with the thesis's Portuguese terms where they exist.

## Deploys

`ternary.cdias.dev` is a static Caddy container on ubuntu-apps, deployed through GitHub Actions and the deploy hook
(load the `ubuntu-apps-deploy` skill before changing any of it).

- A push to `main` (`.github/workflows/deploy.yml`) builds the x86-64 image from the `Dockerfile`, pushes
  `ghcr.io/ternary-club/documentation-website:sha-<7>` and asks the hook to deploy project `ternary-docs`. A push to `v1` builds
  and pushes without deploying. Root Markdown and `e2e/` changes are ignored.
- The image clones the sibling toolchain repositories at `TOOLCHAIN_REF`, builds the WebAssembly toolchain
  and the site, and serves it with the `Caddyfile` on port 8080, published on host port 3310.
- `deploy.sh` pulls the tag, records it in the server `.env`, runs `docker compose up -d --wait` and prunes
  old images. It never builds and is safe to run by hand.
- Roll back on the server with `IMAGE_TAG=sha-<previous> ./deploy.sh`; each deploy log names the tag it
  replaced.
- `.github/workflows/ubuntu-apps-deploy.yml` and `.github/actions/ubuntu-apps-deploy` are this
  organization's copy of the shared deploy workflow, since organization repositories cannot call it.

## Branching

All v1 work lives on the `v1` branch. Nothing merges into `main` until every Ternary Club repository's v1
work is done. The deploy to `ternary.cdias.dev` happens only after that joint merge, as a static container
on ubuntu-apps through GitHub Actions and the deploy hook (load the `ubuntu-apps-deploy` skill first).

## Repository rules

- TypeScript only for scripts and components. No code comments. No em dashes anywhere, site copy included.
- The README is the product showcase. Update it and the GitHub description, topics and homepage whenever a
  user-facing feature, the stack or the release status changes.
