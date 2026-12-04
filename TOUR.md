# How acemarks.com is built

A short tour of https://acemarks.com/, a site made with React, Preact, jQuery and Shopify, as this folder has it: how the layout is put together, the type and colour, what moves and what makes it move. Every link opens the file it's about, so you can read along. It follows the home page (`/`); the folder has 5 pages.

## At a glance

- **Made with** React, Preact, jQuery and Shopify, with jQuery, GSAP, ScrollTrigger and SplitText in its scripts.
- **6 sections**, top to bottom, each a component in [`components/`](<components/>).
- **The layout changes at** 768px, 770px, 1068px and 1200px.
- **Set in** Montserrat, Helvetica, Circe and -apple-system (4 font files in [`public/`](<public/>)).
- **203 scripts of its own** drive what moves; [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>) lists them.
- **It loads 260 files** (40.5 MB), 8 of which failed during the scan.

## The page, top to bottom

The page file is [`app/(home)/page.tsx`](<app/(home)/page.tsx>). It renders these sections in order:

1. **AnnouncementBar** ([`components/layout/AnnouncementBar.tsx`](<components/layout/AnnouncementBar.tsx>)).
2. **Header** ([`components/home/layout/Header.tsx`](<components/home/layout/Header.tsx>)). Moved by `inline-50.js`.
3. **MainContentSection** ([`components/home/sections/MainContentSection.tsx`](<components/home/sections/MainContentSection.tsx>)): opens with “Ace Marks”. Moved by `standard-actions.js` and `inline-46.js`.
4. **Footer** ([`components/home/layout/Footer.tsx`](<components/home/layout/Footer.tsx>)). Moved by `restockrocket-collection.js` and `inline-2.js`.
5. **ProductDrawerSection** ([`components/home/sections/ProductDrawerSection.tsx`](<components/home/sections/ProductDrawerSection.tsx>)).
6. **SidePanelHeader2** ([`components/home/layout/SidePanelHeader2.tsx`](<components/home/layout/SidePanelHeader2.tsx>)).

## The layout

The page is laid out mostly with flexbox: 685 flex containers and 36 grids. Content sits in a column up to 767px wide.

The grids it uses most:

- `grid-template-columns: auto 1fr`
- `grid-template-columns: 1fr auto 1fr`
- `grid-template-columns: repeat(var(--gallery-columns),1fr)`

It changes shape at 768px, 770px, 1068px and 1200px: in the components these are the `min-[…]:` and `max-[…]:` prefixes (or `sm:`, `md:`, `lg:`), in the CSS the `@media` rules. Resize the browser across them to watch it happen.

2 sizes use `clamp()`, so they scale smoothly with the window between those steps.

## Type and colour

The type is **Montserrat**, **Helvetica**, **Circe** and **-apple-system**, declared in [`app/(home)/globals.css`](<app/(home)/globals.css>), with the font files themselves in [`public/`](<public/>).

The colours used most, in order: `#000`, `#fff`, `#ffffff`, `#1c1c1c`, `#000000`, `#e2e2e2`.

## What moves, and what moves it

In CSS alone: 10 keyframe animations and 467 transitions (hover states, fades, the small things).

The rest is JavaScript. This folder has the markup and styles but not this code yet: the readable copies are reference, for rebuilding it.

- [`apple-pay-button.js`](<.livery-build/handoff/original/external/applepay.cdn-apple.com/jsapi/1.latest/apple-pay-button.js>) (4704 lines, from a file from applepay.cdn-apple.com): uses jQuery; listens for `DOMContentLoaded` and `click`; runs every frame (requestAnimationFrame); switches `.hidden`, `.open` and `.aria-hidden`; touches [`page.tsx`](<app/(cart)/cart/page.tsx>), [`page.tsx`](<app/(collections-italian-dress-shoes)/collections/italian-dress-shoes/page.tsx>) and [`page.tsx`](<app/(home)/page.tsx>).
- [`apple-pay-merchandising.js`](<.livery-build/handoff/original/external/applepay.cdn-apple.com/jsapi/1.latest/apple-pay-merchandising.js>) (1292 lines, from a file from applepay.cdn-apple.com): listens for `change`, `click` and `resize`; runs every frame (requestAnimationFrame); uses timers; switches `.widget-content`, `.widget-text` and `.theme-light`.
- [`apple-wallet-sdk.js`](<.livery-build/handoff/original/external/applepay.cdn-apple.com/jsapi/1.latest/apple-wallet-sdk.js>) (1761 lines, from a file from applepay.cdn-apple.com): uses jQuery; listens for `DOMContentLoaded`; runs every frame (requestAnimationFrame); uses timers; switches `.small-one-line-btn`, `.open` and `.disabled`; touches [`page.tsx`](<app/(cart)/cart/page.tsx>), [`page.tsx`](<app/(collections-italian-dress-shoes)/collections/italian-dress-shoes/page.tsx>) and [`page.tsx`](<app/(home)/page.tsx>).
- [`unveild-d694083dab4e.js`](<.livery-build/handoff/original/external/assets.usesneakpeek.com/unveild-d694083dab4e.js>) (5273 lines, from a file from assets.usesneakpeek.com): listens for `storage`, `load`, `beforeunload` and `popstate`; switches `.visible`, `.active` and `.hidden`; touches [`page.tsx`](<app/(cart)/cart/page.tsx>), [`page.tsx`](<app/(collections-italian-dress-shoes)/collections/italian-dress-shoes/page.tsx>) and [`page.tsx`](<app/(home)/page.tsx>).
- [`loader.js`](<.livery-build/handoff/original/external/bundle.9gtb.com/loader.js>) (102 lines, from a file from bundle.9gtb.com): listens for `DOMContentLoaded`; switches `.loading`.
- [`dtag.js`](<.livery-build/handoff/original/external/cdn.attn.tv/acemarks/dtag.js>) (178 lines, from a file from cdn.attn.tv): listens for `DOMContentLoaded`; uses timers; switches `.loading`.
- [`tag-debug.js`](<.livery-build/handoff/original/external/cdn.attn.tv/acemarks/tag-debug.js>) (1 line, from a file from cdn.attn.tv).
- [`rebuy.js`](<.livery-build/handoff/original/external/cdn.rebuyengine.com/onsite/js/rebuy.js>) (2252 lines, from a file from cdn.rebuyengine.com): uses jQuery.
- …and 195 more in [`inventory.md`](<.claude/skills/rewrite-site-js/inventory.md>).

What those scripts actually do on the live page (durations, easings, start and end values) was measured in Chrome: [`.livery-build/recordings/`](<.livery-build/recordings/>).

## How the menu opens

[`apple-pay-button.js`](<.livery-build/handoff/original/external/applepay.cdn-apple.com/jsapi/1.latest/apple-pay-button.js>) opens it on `DOMContentLoaded` and `click`: it adds or removes `.hidden`, `.open` and `.aria-hidden` on the elements in [`app/(cart)/cart/page.tsx`](<app/(cart)/cart/page.tsx>) and [`app/(collections-italian-dress-shoes)/collections/italian-dress-shoes/page.tsx`](<app/(collections-italian-dress-shoes)/collections/italian-dress-shoes/page.tsx>), and the CSS does the rest.

The rules that style it open:

- `.price .unit-price.hidden` in [`app/(collections-italian-dress-shoes)/globals.css`](<app/(collections-italian-dress-shoes)/globals.css>)

## Read next

- [`.livery-build/handoff/`](<.livery-build/handoff/>): the site's own scripts made readable, and its HTML as the server sends it.
- [`.livery-build/site/assets.json`](<.livery-build/site/assets.json>): every file the page loads, with its size.
- [`AGENTS.md`](<AGENTS.md>): how to finish the project with Claude Code (or any coding agent).
