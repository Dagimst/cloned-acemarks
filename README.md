# Tomi Fashion Telegram Mini App

A mobile-first Telegram Mini App entry point for the Tomi Fashion storefront,
featuring clothing, shoes and jewelry in a white, black and yellow luxury
palette.

```
npm install
npm run dev
```

Open http://localhost:3411. The entry page calls Telegram's Web App `ready` and
`expand` methods when opened inside Telegram, adopts the Telegram theme colors,
and links to the live storefront. Outside Telegram it remains usable as a
regular mobile web page.

Set `NEXT_PUBLIC_STOREFRONT_URL` to Tomi Fashion's storefront URL before
deployment. The current fallback destination is still `https://acemarks.com`
and should be replaced before launch. In Telegram, create or select a bot with
[@BotFather](https://t.me/BotFather), configure its Mini App to use the deployed
URL (or assign it as the bot's menu button). Telegram bot creation and
deployment require the owner's Telegram credentials and hosting account;
neither is included in this repository.
