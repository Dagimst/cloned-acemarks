# acemarks.com

A Next.js project with Tailwind, made from https://acemarks.com/.

```
npm install
npm run dev
```

Then open http://localhost:3411. `npm run check` compares every page with https://acemarks.com/ in Chrome at
390, 1024 and 1440px (what differs goes in `.check/`); `npm run check:motion` compares one section's
motion and hover and click states.

## Telegram Mini App deployment

The project exports static files to `out/` and deploys them with Telegram Serverless. To enable automatic
deployment, add the Telegram Serverless CLI Access token as a repository Actions secret named
`TGCLOUD_TOKEN` (`Settings` → `Secrets and variables` → `Actions`). The workflow deploys on pushes to
`main` and can also be started from the repository's `Actions` tab. It prints the Mini App URL after a
successful deployment; set that URL as the bot's Mini App URL in BotFather.

This deploys the current static Next.js storefront. It does not add a Shopify backend or restore the
original site's unfinished cart, filtering, and other JavaScript behavior.

- `app/`: the five pages, each with its own layout and styles.
- `components/`: the sections and repeated items.
- `public/`: images, fonts and media.
- `.livery-build/`: reference captures are excluded from this repository; motion comparison checks that
  use them require the original source archive. Nothing in the deployed app loads them.
- `TOUR.md`: how the site is built (layout, type, motion, the menu), with links into the files.
- `AGENTS.md`: how to finish the project (for Claude Code and other coding agents).
