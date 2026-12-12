"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { readBag, saveBag } from "@/lib/storefront/bag";
import { parseStoreProducts, type BagItem, type StoreProduct } from "@/lib/storefront/types";

type Props = {
  mode?: "shop" | "search";
};

function formatMoney(money: { amount: string; currencyCode: string }) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: money.currencyCode,
  }).format(Number(money.amount));
}

function variantLabel(variant: StoreProduct["variants"][number]) {
  if (variant.title !== "Default Title") return variant.title;
  return variant.selectedOptions.map((option) => option.value).join(" / ");
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export default function StorefrontCatalog({ mode = "shop" }: Props) {
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [size, setSize] = useState("");
  const [loading, setLoading] = useState(true);
  const [bagLoading, setBagLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch("/storefront-products.json")
      .then(async (response) => {
        if (!response.ok) throw new Error("The current shoe catalog has not been synced yet.");
        const catalog: unknown = await response.json();
        setProducts(parseStoreProducts(catalog));
      })
      .catch((requestError: unknown) =>
        setError(getErrorMessage(requestError, "The shoe collection could not be loaded.")),
      )
      .finally(() => setLoading(false));

    try {
      setBag(readBag());
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError, "Your saved bag could not be loaded."));
    } finally {
      setBagLoading(false);
    }
  }, []);

  const availableSizes = useMemo(() => {
    const values = products.flatMap((product) =>
      product.variants
        .filter((variant) => variant.availableForSale)
        .flatMap((variant) => variant.selectedOptions.map((option) => option.value)),
    );
    return [...new Set(values)].sort((left, right) =>
      left.localeCompare(right, undefined, { numeric: true }),
    );
  }, [products]);

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesSearch = product.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
        const matchesSize =
          !size ||
          product.variants.some(
            (variant) =>
              variant.availableForSale &&
              variant.selectedOptions.some((option) => option.value === size),
          );
        return matchesSearch && matchesSize;
      }),
    [products, search, size],
  );

  function addToBag(product: StoreProduct, variantId: string) {
    setError(null);
    setNotice(null);
    const variant = product.variants.find((candidate) => candidate.id === variantId);
    if (!variant || !variant.availableForSale) {
      setError("That size is no longer available. Please choose another size.");
      return;
    }

    const existing = bag.find((item) => item.variantId === variantId);
    const nextBag = existing
      ? bag.map((item) =>
          item.variantId === variantId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...bag, { variantId, quantity: 1, product, variant }];

    setBag(nextBag);
    try {
      saveBag(nextBag);
      setNotice(`${product.title} was added to your bag.`);
    } catch (storageError: unknown) {
      setError(
        getErrorMessage(storageError, "The item was added, but your bag could not be saved on this device."),
      );
    }
  }

  return (
    <section className="row py-0 px-[11px] max-w-360 mr-auto ml-auto min-[768px]:px-[35px]">
      <div className="small-12 columns py-0 px-1 min-[768px]:px-[15px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[color:var(--color-border,#dedede)] py-5">
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-[.12em] text-[color:#777]">
              HANDCRAFTED IN ITALY
            </p>
            <h2 className="m-0 text-[length:clamp(24px,5vw,36px)] font-[500]">
              {mode === "search" ? "Search shoes" : "Shop Italian dress shoes"}
            </h2>
          </div>
          <Link className="text-[13px] underline underline-offset-4" href="/cart">
            Your bag{bag.length ? ` (${bag.reduce((total, item) => total + item.quantity, 0)})` : ""}
          </Link>
        </div>

        <div className="my-5 flex flex-wrap gap-3">
          <label className="min-w-[220px] flex-1">
            <span className="sr-only">Search shoes</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search shoes"
              className="min-h-11 w-full border border-[color:var(--color-border,#dedede)] bg-white px-3 text-[14px]"
            />
          </label>
          <label>
            <span className="sr-only">Filter by available size</span>
            <select
              value={size}
              onChange={(event) => setSize(event.target.value)}
              className="min-h-11 min-w-36 border border-[color:var(--color-border,#dedede)] bg-white px-3 text-[14px]"
            >
              <option value="">All available sizes</option>
              {availableSizes.map((availableSize) => (
                <option key={availableSize} value={availableSize}>
                  Size {availableSize}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && (
          <p role="alert" className="my-4 border border-[#d7aaa2] bg-[#fff8f6] p-3 text-[13px] text-[#702c1e]">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="my-4 border border-[#b8c5a5] bg-[#f7faf4] p-3 text-[13px]">
            {notice} <Link className="underline underline-offset-4" href="/cart">View bag</Link>
          </p>
        )}
        {loading ? (
          <p role="status" className="py-8 text-[14px]">Loading current shoes and sizes…</p>
        ) : visibleProducts.length === 0 ? (
          <p className="py-8 text-[14px]">No shoes match those filters.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 min-[768px]:grid-cols-3 min-[1024px]:grid-cols-4 min-[768px]:gap-x-5">
            {visibleProducts.map((product) => {
              const availableVariants = product.variants.filter((variant) => variant.availableForSale);
              const matchingVariant = size
                ? availableVariants.find((variant) =>
                    variant.selectedOptions.some((option) => option.value === size),
                  )
                : undefined;
              const selectedVariant =
                product.variants.find((variant) => variant.id === selectedVariants[product.id]) ??
                matchingVariant ??
                availableVariants[0];

              return (
                <article className="product-card min-w-0 text-center" key={product.id}>
                  <div className="product-featured-image relative mb-3 overflow-hidden bg-[color:#f5f4f1]">
                    {product.featuredImage ? (
                      <img
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText ?? product.title}
                        loading="lazy"
                        className="aspect-[.82] h-auto w-full object-cover"
                      />
                    ) : (
                      <div className="grid aspect-[.82] place-items-center text-[11px] tracking-[.12em]">
                        ACE MARKS
                      </div>
                    )}
                  </div>
                  <h3 className="m-0 text-[14px] font-[500] leading-[1.4]">{product.title}</h3>
                  <p className="my-2 text-[13px]">
                    {formatMoney(selectedVariant?.price ?? product.priceRange.minVariantPrice)}
                  </p>
                  <label className="block text-left text-[11px]">
                    <span className="sr-only">Choose size for {product.title}</span>
                    <select
                      value={selectedVariant?.id ?? ""}
                      onChange={(event) =>
                        setSelectedVariants((current) => ({ ...current, [product.id]: event.target.value }))
                      }
                      disabled={availableVariants.length === 0}
                      className="min-h-10 w-full border border-[color:var(--color-border,#dedede)] bg-white px-2"
                    >
                      {availableVariants.length === 0 ? (
                        <option value="">Sold out</option>
                      ) : (
                        availableVariants.map((variant) => (
                          <option key={variant.id} value={variant.id}>
                            {variantLabel(variant)}
                          </option>
                        ))
                      )}
                    </select>
                  </label>
                  <button
                    className="mt-2 min-h-11 w-full bg-[color:var(--color-accent,#1c1c1c)] px-3 text-[12px] font-[600] uppercase tracking-[.05em] text-white disabled:opacity-50"
                    type="button"
                    disabled={!selectedVariant || bagLoading}
                    onClick={() => selectedVariant && addToBag(product, selectedVariant.id)}
                  >
                    Add to bag
                  </button>
                </article>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
