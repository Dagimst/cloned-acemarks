"use client";

import { useEffect, useState } from "react";
import { CART_QUANTITY_KEY, CART_UPDATED_EVENT } from "@/lib/storefront/bag";

export default function StorefrontCartCount() {
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    const updateQuantity = () => {
      const savedQuantity = Number(window.localStorage.getItem(CART_QUANTITY_KEY) ?? "0");
      setQuantity(Number.isFinite(savedQuantity) && savedQuantity > 0 ? savedQuantity : 0);
    };

    updateQuantity();
    window.addEventListener("storage", updateQuantity);
    window.addEventListener(CART_UPDATED_EVENT, updateQuantity);
    return () => {
      window.removeEventListener("storage", updateQuantity);
      window.removeEventListener(CART_UPDATED_EVENT, updateQuantity);
    };
  }, []);

  return <>{quantity}</>;
}
