# Deployment

This site is built from Vue 3 + Vite + TypeScript + Tailwind CSS v4 source and deployed automatically to GitHub Pages (`https://freedomflow.uk`) by `.github/workflows/deploy.yml`.

## Automatic Deployment

Every push or merged pull request to `main` triggers the **Deploy to GitHub Pages** workflow:

1. Checks out `main`
2. Installs dependencies with `npm ci` (Node 22 LTS)
3. Runs `npm run build` (`vue-tsc -b && vite build`), outputting static files to `dist/` (including `CNAME`, `images/`, `illustrations/`, and `latest-class-info.pdf`)
4. Uploads `./dist` as the Pages artifact and deploys it to GitHub Pages

You can also trigger a deploy manually from the **Actions** tab via **Run workflow**.

## Local Testing

```bash
npm ci
npm run dev
```

To test a production build locally:

```bash
npm run build
npm run preview
```

## Rollback

To roll back a release, revert the merge commit on `main` and push; GitHub Actions will automatically redeploy the previous state.
