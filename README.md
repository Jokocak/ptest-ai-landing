# ptest landing page

One-page landing site for ptest (getptest.com). React + TypeScript, built with Vite as a static site. No backend.

## Edit the wording

All copy is in `src/copy.ts`, including the contact email, the Tally form id and the example report data. Layout is in `src/App.tsx`, styles in `src/styles.css`.

Product claims come from `docs/mvp-design.md` and from the proposed launch terms in the `pricing` block of `src/copy.ts` (free collection, pay for the analysis you select). ptest is pre-launch: only the pay-as-you-go rate has a number, and it is an estimate. Do not add prices, sizes or allowances for Packs, Studio or free storage until they are decided.

## Run locally

```
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then writes the static site to dist/
npm run preview   # serves dist/
```

## Deploy to Cloudflare

The site deploys as a Cloudflare Worker that serves the static files in `dist/`. `wrangler.jsonc` holds the config.

In the Cloudflare dashboard: Workers & Pages → Create → import this repository, then:

- Project name: `ptest-ai-landing` (must match `name` in `wrangler.jsonc`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` then builds and deploys. Add `getptest.com` under the project's Settings → Domains & Routes.

Or from the command line:

```
npm run build
npx wrangler deploy
```

## Early access request form

The form is a Tally form (`https://tally.so/r/X5eEJj`) embedded in the page. Responses arrive in Tally. To change its fields, edit it in Tally; to point the page at another form, change `formId` and `formUrl` in `src/copy.ts`.

## Mascot

`public/mascot/*.png` are the original mascot files. The `.webp` files are smaller copies of the same images, served to browsers that support WebP.
