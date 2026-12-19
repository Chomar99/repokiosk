# RepoKiosk

The best open-source tools on GitHub, curated and explained — https://www.repokiosk.com

Static, multilingual site (EN, FR, ES, DE, AR) generated with plain Node.js. No framework, no database, no npm dependencies.

## Local

```bash
npm run build   # generates public/
npm run serve   # http://localhost:5180
```

## Deploy on Cloudflare Pages

Workers & Pages → Create → Pages → Connect to Git → select this repo:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `public` |
| Environment variable | `NODE_VERSION` = `20` |

Every push to `main` redeploys the site. A GitHub Action refreshes star counts every Monday and pushes the update, which triggers a rebuild.

## Structure

- `site.config.json` — site URL, name, contact email, AdSense ID
- `data/all.json` — repository list
- `data/articles/` — English presentations (`<lang>/` for translations)
- `tools/` — build, translation and refresh scripts
- `src/` — CSS and browser JavaScript
