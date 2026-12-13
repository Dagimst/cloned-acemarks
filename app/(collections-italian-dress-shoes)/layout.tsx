import type { Metadata } from "next";
import type { Viewport } from "next";
import Script from "next/script";
import TelegramMiniApp from "@/components/TelegramMiniApp";
import SiteLanguage from "@/components/interactions/SiteLanguage";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mens Italian Leather Dress Shoes - Ace Marks",
  description:
    "Handcrafted Italian leather dress shoes for men. Black, brown, tan, and cognac leather dress shoes. Oxfords, loafers, monk straps, Chelsea boots, wholecuts.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="no-js" lang="en" dir="ltr">
      <body className="collection-italian-dress-shoes animations-true button-uppercase-true navigation-uppercase-true product-title-uppercase-true template-collection template-collection  ">
        <Script src="https://telegram.org/js/telegram-web-app.js?59" strategy="beforeInteractive" />
        <TelegramMiniApp />
        <SiteLanguage />
        {children}
      </body>
    </html>
  );
}
