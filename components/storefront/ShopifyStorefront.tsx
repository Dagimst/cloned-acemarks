"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  addCartLine,
  fetchCart,
  fetchCollectionProducts,
  removeCartLine,
  updateCartLine,
  type ShopProduct,
  type StoreCart,
} from "@/lib/shopify/storefront";
import styles from "./ShopifyStorefront.module.css";

const CART_STORAGE_KEY = "acemarks-shopify-cart-id";

type Props = {
  view: "catalog" | "cart";
};

function formatMoney(money: { amount: string; currencyCode: string }) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: money.currencyCode,
  }).format(Number(money.amount));
}

function variantLabel(variant: ShopProduct["variants"][number]) {
  if (variant.title !== "Default Title") return variant.title;
  return variant.selectedOptions.map((option) => option.value).join(" / ");
}

export default function ShopifyStorefront({ view }: Props) {
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [cart, setCart] = useState<StoreCart | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [catalogLoading, setCatalogLoading] = useState(view === "catalog");
  const [loadingMore, setLoadingMore] = useState(false);
  const [cartLoading, setCartLoading] = useState(true);
  const [cartBusy, setCartBusy] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [cartError, setCartError] = useState<string | null>(null);

  useEffect(() => {
    if (view !== "catalog") return;
    fetchCollectionProducts()
      .then((result) => {
        setProducts(result.products);
        setNextCursor(result.nextCursor);
        setHasNextPage(result.hasNextPage);
      })
      .catch((error: unknown) =>
        setCatalogError(error instanceof Error ? error.message : "Products could not be loaded."),
      )
      .finally(() => setCatalogLoading(false));
  }, [view]);

  useEffect(() => {
    const cartId = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!cartId) {
      setCartLoading(false);
      return;
    }

    fetchCart(cartId)
      .then((savedCart) => {
        if (!savedCart) {
          window.localStorage.removeItem(CART_STORAGE_KEY);
          setCartError("Your saved cart has expired. Add your items again to continue.");
          return;
        }
        setCart(savedCart);
      })
      .catch((error: unknown) =>
        setCartError(error instanceof Error ? error.message : "Your saved cart could not be loaded."),
      )
      .finally(() => setCartLoading(false));
  }, []);

  async function addToCart(product: ShopProduct, variantId: string) {
    setCartBusy(true);
    setCartError(null);
    try {
      const updatedCart = await addCartLine(cart?.id ?? null, variantId, 1);
      setCart(updatedCart);
      window.localStorage.setItem(CART_STORAGE_KEY, updatedCart.id);
    } catch (error) {
      setCartError(error instanceof Error ? error.message : `Could not add ${product.title} to your cart.`);
    } finally {
      setCartBusy(false);
    }
  }

  async function loadMoreProducts() {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    setCatalogError(null);
    try {
      const result = await fetchCollectionProducts(nextCursor);
      setProducts((current) => [...current, ...result.products]);
      setNextCursor(result.nextCursor);
      setHasNextPage(result.hasNextPage);
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : "More products could not be loaded.");
    } finally {
      setLoadingMore(false);
    }
  }

  async function changeQuantity(lineId: string, quantity: number) {
    if (!cart) return;
    setCartBusy(true);
    setCartError(null);
    try {
      const updatedCart =
        quantity < 1
          ? await removeCartLine(lineId, cart.id)
          : await updateCartLine(lineId, quantity, cart.id);
      setCart(updatedCart);
      if (updatedCart.totalQuantity === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      } else {
        window.localStorage.setItem(CART_STORAGE_KEY, updatedCart.id);
      }
    } catch (error) {
      setCartError(error instanceof Error ? error.message : "Your cart could not be updated.");
    } finally {
      setCartBusy(false);
    }
  }

  const heading = view === "catalog" ? "Italian dress shoes" : "Your bag";

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.wordmark} href="/" aria-label="Ace Marks home">
          ACE MARKS
        </Link>
        <nav className={styles.navigation} aria-label="Shop">
          <Link href="/shop" aria-current={view === "catalog" ? "page" : undefined}>
            Shop
          </Link>
          <Link href="/cart" aria-current={view === "cart" ? "page" : undefined}>
            Bag{cart?.totalQuantity ? ` (${cart.totalQuantity})` : ""}
          </Link>
        </nav>
      </header>

      <section className={styles.content} aria-labelledby="shop-heading">
        <p className={styles.eyebrow}>HANDCRAFTED IN ITALY</p>
        <div className={styles.titleRow}>
          <h1 id="shop-heading">{heading}</h1>
          {view === "catalog" && (
            <Link className={styles.bagButton} href="/cart">
              View bag{cart?.totalQuantity ? ` (${cart.totalQuantity})` : ""}
            </Link>
          )}
        </div>
        {cartError && <p className={styles.error} role="alert">{cartError}</p>}

        {view === "catalog" ? (
          catalogLoading ? (
            <p className={styles.status} role="status">Loading current products and sizes…</p>
          ) : catalogError ? (
            <p className={styles.error} role="alert">{catalogError}</p>
          ) : products.length === 0 ? (
            <p className={styles.status}>No products are currently available in this collection.</p>
          ) : (
            <>
              <div className={styles.productGrid}>
                {products.map((product) => {
                  const availableVariants = product.variants.filter((variant) => variant.availableForSale);
                  const selectedVariant =
                    product.variants.find((variant) => variant.id === selectedVariants[product.id]) ??
                    availableVariants[0] ??
                    product.variants[0];

                  return (
                    <article className={styles.productCard} key={product.id}>
                      <div className={styles.productImage}>
                        {product.featuredImage ? (
                          <img
                            src={product.featuredImage.url}
                            alt={product.featuredImage.altText ?? product.title}
                            loading="lazy"
                          />
                        ) : (
                          <span className={styles.imagePlaceholder}>ACE MARKS</span>
                        )}
                      </div>
                      <div className={styles.productDetails}>
                        <div className={styles.productTitleRow}>
                          <h2>{product.title}</h2>
                          <span>{formatMoney(selectedVariant?.price ?? product.priceRange.minVariantPrice)}</span>
                        </div>
                        {product.variants.length > 1 && (
                          <label className={styles.variantLabel}>
                            <span>Size / option</span>
                            <select
                              value={selectedVariant?.id ?? ""}
                              onChange={(event) =>
                                setSelectedVariants((current) => ({
                                  ...current,
                                  [product.id]: event.target.value,
                                }))
                              }
                            >
                              {product.variants.map((variant) => (
                                <option key={variant.id} value={variant.id} disabled={!variant.availableForSale}>
                                  {variantLabel(variant)}
                                  {!variant.availableForSale ? " — Sold out" : ""}
                                </option>
                              ))}
                            </select>
                          </label>
                        )}
                        <button
                          className={styles.addButton}
                          type="button"
                          disabled={!selectedVariant?.availableForSale || cartBusy || cartLoading}
                          onClick={() => selectedVariant && addToCart(product, selectedVariant.id)}
                        >
                          {!selectedVariant?.availableForSale
                            ? "Sold out"
                            : cartBusy
                              ? "Updating bag…"
                              : "Add to bag"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
              {hasNextPage && (
                <button
                  className={styles.loadMoreButton}
                  type="button"
                  disabled={loadingMore}
                  onClick={loadMoreProducts}
                >
                  {loadingMore ? "Loading…" : "Load more shoes"}
                </button>
              )}
            </>
          )
        ) : cartLoading ? (
          <p className={styles.status} role="status">Loading your saved bag…</p>
        ) : !cart || cart.lines.length === 0 ? (
          <div className={styles.emptyCart}>
            <p>Your bag is empty.</p>
            <Link className={styles.addButton} href="/shop">Browse Italian dress shoes</Link>
          </div>
        ) : (
          <div className={styles.cartLayout}>
            <div className={styles.cartLines}>
              {cart.lines.map((line) => (
                <article className={styles.cartLine} key={line.id}>
                  <div className={styles.cartImage}>
                    {line.merchandise.product.featuredImage && (
                      <img
                        src={line.merchandise.product.featuredImage.url}
                        alt={line.merchandise.product.featuredImage.altText ?? line.merchandise.product.title}
                      />
                    )}
                  </div>
                  <div className={styles.cartLineDetails}>
                    <h2>{line.merchandise.product.title}</h2>
                    {line.merchandise.title !== "Default Title" && (
                      <p>{line.merchandise.title}</p>
                    )}
                    <strong>{formatMoney(line.merchandise.price)}</strong>
                    <div className={styles.quantityControls} aria-label={`Quantity for ${line.merchandise.product.title}`}>
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={cartBusy}
                        onClick={() => changeQuantity(line.id, line.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{line.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={cartBusy}
                        onClick={() => changeQuantity(line.id, line.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        className={styles.removeButton}
                        type="button"
                        disabled={cartBusy}
                        onClick={() => changeQuantity(line.id, 0)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <aside className={styles.orderSummary}>
              <h2>Order summary</h2>
              <p><span>Subtotal</span><strong>{formatMoney(cart.cost.subtotalAmount)}</strong></p>
              <p className={styles.taxNote}>Shipping, discounts, and taxes are calculated securely at checkout.</p>
              <a className={styles.checkoutButton} href={cart.checkoutUrl}>
                Continue to Shopify checkout
              </a>
              <Link className={styles.continueShopping} href="/shop">Continue shopping</Link>
            </aside>
          </div>
        )}
      </section>
      <footer className={styles.footer}>
        <span>ACE MARKS</span>
        <span>Secure payment and checkout by Shopify</span>
      </footer>
    </main>
  );
}
