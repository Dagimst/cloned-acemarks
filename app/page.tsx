"use client";

import { useEffect } from "react";

const storefrontUrl =
  process.env.NEXT_PUBLIC_STOREFRONT_URL?.replace(/\/+$/, "") ||
  "https://acemarks.com";

const links = [
  {
    label: "Italian dress shoes",
    description: "Explore the collection",
    href: `${storefrontUrl}/collections/italian-dress-shoes`,
  },
  {
    label: "Your cart",
    description: "Review your bag",
    href: `${storefrontUrl}/cart`,
  },
  {
    label: "Shipping information",
    description: "Read the shipping policy",
    href: `${storefrontUrl}/policies/shipping-policy`,
  },
];

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        ready: () => void;
        expand: () => void;
        setHeaderColor: (color: string) => void;
        setBackgroundColor: (color: string) => void;
        themeParams?: {
          bg_color?: string;
          text_color?: string;
        };
      };
    };
  }
}

export default function Home() {
  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return;

    const background = webApp.themeParams?.bg_color ?? "#f5f2ec";
    webApp.ready();
    webApp.expand();
    webApp.setHeaderColor(background);
    webApp.setBackgroundColor(background);

    const theme = webApp.themeParams;
    if (theme?.bg_color) {
      document.documentElement.style.setProperty("--tg-bg", theme.bg_color);
    }
    if (theme?.text_color) {
      document.documentElement.style.setProperty("--tg-text", theme.text_color);
    }
  }, []);

  return (
    <main className="shell">
      <header className="topline">
        <span className="brand-mark" aria-hidden="true">
          A
        </span>
        <span className="brand-name">acemarks</span>
        <span className="topline-note">THE ART OF DRESSING WELL</span>
      </header>

      <section className="hero" aria-labelledby="welcome-heading">
        <p className="eyebrow">WELCOME TO ACEMARKS</p>
        <h1 id="welcome-heading">
          Made for
          <br />
          <em>the moments</em>
          <br />
          that matter.
        </h1>
        <p className="intro">
          Discover considered essentials and Italian dress shoes, selected for
          the way you move through the world.
        </p>
        <a className="shop-button" href={storefrontUrl}>
          Explore the store <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="links" aria-label="Store links">
        {links.map((link, index) => (
          <a className="link-card" href={link.href} key={link.label}>
            <span className="link-index">0{index + 1}</span>
            <span className="link-copy">
              <span className="link-title">{link.label}</span>
              <span className="link-description">{link.description}</span>
            </span>
            <span className="link-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </section>

      <footer className="footer">
        <span>ACEMARKS</span>
        <span>MADE TO MAKE AN IMPRESSION</span>
      </footer>
    </main>
  );
}
