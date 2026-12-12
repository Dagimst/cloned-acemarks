"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  fetchCart,
  removeCartLine,
  updateCartLine,
  type StoreCart,
} from "@/lib/storefront/client";

const CART_STORAGE_KEY = "acemarks-storefront-cart-id";
const CART_QUANTITY_KEY = "acemarks-storefront-cart-quantity";
const CART_UPDATED_EVENT = "acemarks-storefront-cart-updated";

function formatMoney(money: { amount: string; currencyCode: string }) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: money.currencyCode,
  }).format(Number(money.amount));
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export default function StorefrontBag() {
  const [cart, setCart] = useState<StoreCart | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cartId = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!cartId) {
      setLoading(false);
      return;
    }

    fetchCart(cartId)
      .then((savedCart) => {
        if (!savedCart) {
          window.localStorage.removeItem(CART_STORAGE_KEY);
          setError("Your saved bag has expired. Add your shoes again to continue.");
          return;
        }
        setCart(savedCart);
      })
      .catch((requestError: unknown) =>
        setError(getErrorMessage(requestError, "Your saved bag could not be loaded.")),
      )
      .finally(() => setLoading(false));
  }, []);

  async function changeQuantity(lineId: string, quantity: number) {
    if (!cart) return;
    setBusy(true);
    setError(null);
    try {
      const updatedCart =
        quantity < 1
          ? await removeCartLine(lineId, cart.id)
          : await updateCartLine(lineId, quantity, cart.id);
      setCart(updatedCart);
      if (updatedCart.totalQuantity === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
        window.localStorage.removeItem(CART_QUANTITY_KEY);
      } else {
        window.localStorage.setItem(CART_STORAGE_KEY, updatedCart.id);
        window.localStorage.setItem(CART_QUANTITY_KEY, String(updatedCart.totalQuantity));
      }
      window.dispatchEvent(new Event(CART_UPDATED_EVENT));
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError, "Your bag could not be updated."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="row py-0 px-[11px] max-w-360 mr-auto ml-auto min-[768px]:px-[35px]">
      <div className="small-12 columns py-0 px-1 min-[768px]:px-[15px]">
        <div className="flex items-end justify-between gap-4 border-b border-[color:var(--color-border,#dedede)] py-5">
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-[.12em] text-[color:#777]">ACE MARKS</p>
            <h1 className="m-0 text-[length:clamp(24px,5vw,36px)] font-[500]">Your bag</h1>
          </div>
          <Link className="text-[13px] underline underline-offset-4" href="/shop">
            Continue shopping
          </Link>
        </div>

        {error && (
          <p role="alert" className="my-4 border border-[#d7aaa2] bg-[#fff8f6] p-3 text-[13px] text-[#702c1e]">
            {error}
          </p>
        )}
        {loading ? (
          <p role="status" className="py-8 text-[14px]">Loading your bag…</p>
        ) : !cart || cart.lines.length === 0 ? (
          <div className="py-12 text-center">
            <p className="mb-5 text-[14px]">Your bag is empty.</p>
            <Link
              className="inline-flex min-h-11 items-center bg-[color:var(--color-accent,#1c1c1c)] px-6 text-[12px] font-[600] uppercase text-white"
              href="/shop"
            >
              Shop shoes
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 py-6 min-[900px]:grid-cols-[minmax(0,1fr)_320px]">
            <div className="grid content-start gap-5">
              {cart.lines.map((line) => (
                <article
                  className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-b border-[color:var(--color-border,#dedede)] pb-5 min-[600px]:grid-cols-[140px_minmax(0,1fr)]"
                  key={line.id}
                >
                  <div className="aspect-[.82] overflow-hidden bg-[color:#f5f4f1]">
                    {line.merchandise.product.featuredImage && (
                      <img
                        src={line.merchandise.product.featuredImage.url}
                        alt={line.merchandise.product.featuredImage.altText ?? line.merchandise.product.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-col items-start gap-2 text-[13px]">
                    <h2 className="m-0 font-[500]">{line.merchandise.product.title}</h2>
                    {line.merchandise.title !== "Default Title" && <p className="m-0">{line.merchandise.title}</p>}
                    <strong>{formatMoney(line.merchandise.price)}</strong>
                    <div className="mt-1 flex min-h-10 items-center border border-[color:var(--color-border,#dedede)]">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${line.merchandise.product.title}`}
                        className="h-10 w-10 text-[18px] disabled:opacity-40"
                        disabled={busy}
                        onClick={() => changeQuantity(line.id, line.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center" aria-live="polite">{line.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${line.merchandise.product.title}`}
                        className="h-10 w-10 text-[18px] disabled:opacity-40"
                        disabled={busy}
                        onClick={() => changeQuantity(line.id, line.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="text-[12px] underline underline-offset-4 disabled:opacity-40"
                      disabled={busy}
                      onClick={() => changeQuantity(line.id, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit border-t border-[color:var(--color-border,#dedede)] pt-4 min-[900px]:sticky min-[900px]:top-4">
              <h2 className="mb-4 text-[15px] font-[600]">Order summary</h2>
              <div className="flex justify-between gap-4 text-[14px]">
                <span>Subtotal ({cart.totalQuantity} items)</span>
                <strong>{formatMoney(cart.cost.subtotalAmount)}</strong>
              </div>
              <p className="my-3 text-[12px] leading-5 text-[color:#666]">
                Shipping, discounts, and taxes are confirmed at checkout.
              </p>
              <a
                className="mt-3 flex min-h-12 items-center justify-center bg-[color:var(--color-accent,#1c1c1c)] px-4 text-center text-[12px] font-[600] uppercase tracking-[.04em] text-white"
                href={cart.checkoutUrl}
              >
                Continue to checkout
              </a>
              <p className="mt-3 text-center text-[11px] text-[color:#777]">
                Secure checkout with Ace Marks
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
