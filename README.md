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

### Connect live Shopify products and checkout

The `/shop` page reads live products and available variants from the `italian-dress-shoes` Shopify
collection. The bag uses Shopify's Cart API and sends customers to Shopify's hosted checkout for payment.
To connect it:

1. In Shopify Admin, open the **Headless** sales channel and create a storefront with Storefront API
   access. Create a **public** Storefront API access token with product and cart access.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
   Name the secret `SHOPIFY_STOREFRONT_ACCESS_TOKEN` and paste the public Storefront API token there.
3. Rerun the **Deploy Telegram Mini App** workflow from the Actions tab. The deployment builds the app with
   the token and uploads it to Telegram Serverless.

The token is a public storefront token: Shopify requires it in browser requests, so it will be visible in
the app's downloaded JavaScript. Never use a private Storefront token or Admin API token here. The app
doesn't receive or store card details; Shopify handles payment, tax, shipping, and order completion at its
hosted checkout. A local `.env.local` can set
`NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` for development and is ignored by Git.

- `app/`: the five pages, each with its own layout and styles.
- `components/`: the sections and repeated items.
- `public/`: images, fonts and media.
- `.livery-build/`: reference captures are excluded from this repository; motion comparison checks that
  use them require the original source archive. Nothing in the deployed app loads them.
- `TOUR.md`: how the site is built (layout, type, motion, the menu), with links into the files.
- `AGENTS.md`: how to finish the project (for Claude Code and other coding agents).
