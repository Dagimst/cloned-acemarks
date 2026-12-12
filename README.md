# acemarks.com

A Next.js project with Tailwind, made from https://acemarks.com/.

```
npm install
npm run dev
```

Then open http://localhost:3411. `npm run check` compares every page with https://acemarks.com/ in Chrome at
390, 1024 and 1440px (what differs goes in `.check/`); `npm run check:motion` compares one section's
motion and hover and click states.

## Shopping in the Telegram Mini App

The Mini App keeps Ace Marks' existing shopping journey. Its shop, collection, search, bag, and shipping
links open the matching live pages on acemarks.com, so customers use the current product details, size
availability, cart, discounts, payment, and order flow. The Mini App does not keep a second catalog or cart.

The project exports static files to `out/` and deploys them with Telegram Serverless. Automatic deployment
uses the existing GitHub Actions secret `TGCLOUD_TOKEN`; the workflow runs on pushes to `main` and can also
be started from the repository's `Actions` tab. After a successful deployment, set the printed Mini App URL
as the bot's Mini App URL in BotFather.

- `app/`: the five pages, each with its own layout and styles.
- `components/`: the sections and repeated items.
- `public/`: images, fonts and media.
- `.livery-build/`: reference captures are excluded from this repository; motion comparison checks that
  use them require the original source archive. Nothing in the deployed app loads them.
- `TOUR.md`: how the site is built (layout, type, motion, the menu), with links into the files.
- `AGENTS.md`: how to finish the project (for Claude Code and other coding agents).
