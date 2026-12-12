import type { Metadata, Viewport } from "next";
import Script from "next/script";
import TelegramMiniApp from "@/components/TelegramMiniApp";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shop Italian Dress Shoes | Ace Marks",
  description: "Shop current Ace Marks Italian dress shoes and available sizes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function ShopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Script src="https://telegram.org/js/telegram-web-app.js?59" strategy="beforeInteractive" />
        <TelegramMiniApp />
        {children}
      </body>
    </html>
  );
}
