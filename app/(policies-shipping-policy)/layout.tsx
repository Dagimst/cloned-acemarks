import type { Metadata } from "next";
import type { Viewport } from "next";
import Script from "next/script";
import TelegramMiniApp from "@/components/TelegramMiniApp";
import SiteLanguage from "@/components/interactions/SiteLanguage";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shipping policy\n\n      \n\n      \n\n      \n       – Ace Marks",
  description:
    "Shop the Ace Marks collection of handcrafted Italian leather dress shoes, sneakers, shoe accessories and more. Buy $600 luxury shoes for under $300 with our direct to consumer business model. Free shipping to all orders to the US.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="no-js" lang="en" dir="ltr">
      <body className=" animations-true button-uppercase-true navigation-uppercase-true product-title-uppercase-true template- template-  shipping  ">
        <Script src="https://telegram.org/js/telegram-web-app.js?59" strategy="beforeInteractive" />
        <TelegramMiniApp />
        <SiteLanguage />
        {children}
      </body>
    </html>
  );
}
