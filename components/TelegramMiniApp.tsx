"use client";

import { useEffect } from "react";

type TelegramWebApp = {
  ready(): void;
  expand(): void;
  setHeaderColor(color: "bg_color" | "secondary_bg_color"): void;
  openLink?(url: string): void;
};

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

export default function TelegramMiniApp() {
  useEffect(() => {
    const app = window.Telegram?.WebApp;
    if (!app) return;

    app.ready();
    app.expand();
    app.setHeaderColor("bg_color");
  }, []);

  return null;
}
