# ptest landing page

One-page landing site for ptest (getptest.com). React + TypeScript, built with Vite as a static site. No backend.

## Edit the wording

All copy is in `src/copy.ts`, including the contact email, the Tally form id and the example report data. Layout is in `src/App.tsx`, styles in `src/styles.css`.

Product claims come from `docs/mvp-design.md`. Keep the two in step.

## Run locally

```
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then writes the static site to dist/
npm run preview   # serves dist/
```

## Deploy to Cloudflare Pages

In the Cloudflare dashboard: Workers & Pages → Create → Pages → Connect to Git, pick this repository, then:

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

Then add `getptest.com` under the project's Custom domains.

Or from the command line:

```
npm run build
npx wrangler pages deploy dist --project-name ptest-landing
```

## Pilot request form

The form is a Tally form (`https://tally.so/r/X5eEJj`) embedded in the page. Responses arrive in Tally. To change its fields, edit it in Tally; to point the page at another form, change `formId` and `formUrl` in `src/copy.ts`.

## Mascot

`public/mascot/*.png` are the original mascot files. The `.webp` files are smaller copies of the same images, served to browsers that support WebP.
