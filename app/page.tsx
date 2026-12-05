"use client";

import { useEffect } from "react";

const storefrontUrl =
  process.env.NEXT_PUBLIC_STOREFRONT_URL?.replace(/\/+$/, "") ||
  "https://acemarks.com";

const links = [
  {
    label: "Clothing, shoes & jewelry",
    description: "Explore the collection",
    href: `${storefrontUrl}/collections/all`,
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
      };
    };
  }
}

export default function Home() {
  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return;

    webApp.ready();
    webApp.expand();
    webApp.setHeaderColor("#ffffff");
    webApp.setBackgroundColor("#ffffff");
  }, []);

  return (
    <main className="shell">
      <header className="topline">
        <span className="brand-mark" aria-hidden="true">
          T
        </span>
        <span className="brand-name">Tomi Fashion</span>
        <span className="topline-note">EVERYDAY LUXURY</span>
      </header>

      <section className="hero" aria-labelledby="welcome-heading">
        <p className="eyebrow">WELCOME TO TOMI FASHION</p>
        <h1 id="welcome-heading">
          Style for
          <br />
          <em>every moment</em>
          <br />
          that matters.
        </h1>
        <p className="intro">
          Discover clothing, shoes and jewelry chosen to bring a touch of
          luxury to every look.
        </p>
        <a className="shop-button" href={storefrontUrl}>
          Shop the collection <span aria-hidden="true">↗</span>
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
        <span>TOMI FASHION</span>
        <span>A TOUCH OF LUXURY, EVERY DAY</span>
      </footer>
    </main>
  );
}
