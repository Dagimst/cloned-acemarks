# acemarks Telegram Mini App

A mobile-first Telegram Mini App entry point for the AceMarks storefront.

```
npm install
npm run dev
```

Open http://localhost:3411. The entry page calls Telegram's Web App `ready` and
`expand` methods when opened inside Telegram, adopts the Telegram theme colors,
and links to the live storefront. Outside Telegram it remains usable as a
regular mobile web page.

Set `NEXT_PUBLIC_STOREFRONT_URL` to override the default `https://acemarks.com`
destination, then deploy this app to an HTTPS host. In Telegram, create or select
a bot with [@BotFather](https://t.me/BotFather), configure its Mini App to use
the deployed URL (or assign it as the bot's menu button). Telegram bot
creation and deployment require the owner's Telegram credentials and hosting
account; neither is included in this repository.
