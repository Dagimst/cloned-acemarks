"use client";

import { useEffect } from "react";

type Props = {
  destination: string;
  description: string;
};

export default function StoreRedirect({ destination, description }: Props) {
  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (webApp?.openLink) {
      webApp.openLink(destination);
      return;
    }

    window.location.replace(destination);
  }, [destination]);

  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeContent: "center",
        gap: "12px",
        padding: "24px",
        color: "#1c1c1c",
        background: "#fff",
        fontFamily: "Arial, Helvetica, sans-serif",
        textAlign: "center",
      }}
    >
      <p>{description}</p>
      <a
        href={destination}
        style={{
          justifySelf: "center",
          padding: "13px 20px",
          color: "#fff",
          background: "#1c1c1c",
          textDecoration: "none",
        }}
      >
        Continue to Ace Marks
      </a>
    </main>
  );
}
