# Freedom Flow Fitness

Editable Vue 3 source code for [freedomflow.uk](https://freedomflow.uk) (Sue Gowen's exercise classes for older adults), rebuilt from the live Manus-compiled site.

## Stack

- **Vue 3** (`<script setup lang="ts">`) + **Vue Router 4**
- **Vite 6** + **TypeScript 5**
- **Tailwind CSS v4** (`@tailwindcss/vite`) using the exact `oklch` theme tokens recovered from the live stylesheet
- **Icons**: `lucide-vue-next`
- **Animations**: lightweight `MotionReveal.vue` component (`IntersectionObserver` + CSS transitions) and CSS grid-row transitions for expandable exercise instructions
- **UI primitives**: lightweight Vue 3 SFCs in `src/components/ui/` using `class-variance-authority`, `clsx`, and `tailwind-merge`

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The built static site is written to `dist/` with relative asset paths (`base: "./"`).

## What Was Removed from the Live Bundle

- `/__manus__/debug-collector.js` script and `__manus__/` folder
- Inline `<script id="manus-runtime">` (~360 KB Manus runtime script in `index.html`)
- `https://manus-analytics.com/umami` analytics script
- Unused old hashed bundles (`assets/index-CEnI16yA.js`, `assets/index-e8PWiAHd.js`, older CSS files, and duplicate hashed PNGs/JS/CSS inside `illustrations/`)

## Deploy Plan (Not Executed Automatically)

The live site is currently published to GitHub Pages by `.github/workflows/deploy.yml` in `bitman/WorkHigher` whenever `main` is pushed (the workflow uploads the repo root `.`).

When Scott is ready to publish this build:

1. Run `npm run build` in this folder to generate `dist/`.
2. Either:
   - **Option A (keep existing workflow):** replace the built files in `../WorkHigher` (`index.html`, `assets/`, `images/`, `illustrations/`, `latest-class-info.pdf`) with the contents of `dist/`, verify locally, commit to `main`, and push.
   - **Option B (recommended longer-term):** move this Vue 3 source into `bitman/WorkHigher` and update `.github/workflows/deploy.yml` to run `npm ci && npm run build` and upload `./dist`.
