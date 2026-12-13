import { isProductVariant, isStoreProduct, type BagItem } from "./types";

export const BAG_STORAGE_KEY = "acemarks-storefront-bag";
export const CART_QUANTITY_KEY = "acemarks-storefront-cart-quantity";
export const CART_UPDATED_EVENT = "acemarks-storefront-cart-updated";

function isBagItem(value: unknown): value is BagItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Partial<BagItem>;
  return (
    typeof item.variantId === "string" &&
    /^\d+$/.test(item.variantId) &&
    Number.isInteger(item.quantity) &&
    (item.quantity ?? 0) > 0 &&
    isStoreProduct(item.product) &&
    isProductVariant(item.variant) &&
    item.variantId === item.variant.id &&
    item.product.variants.some((variant) => variant.id === item.variantId)
  );
}

export function readBag(): BagItem[] {
  const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
  if (!saved) return [];

  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isBagItem)) {
    throw new Error("Your saved bag could not be read. Clear it and add your shoes again.");
  }
  return parsed;
}

export function saveBag(items: BagItem[]) {
  if (items.length === 0) {
    window.localStorage.removeItem(BAG_STORAGE_KEY);
    window.localStorage.removeItem(CART_QUANTITY_KEY);
  } else {
    window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(items));
    const quantity = items.reduce((total, item) => total + item.quantity, 0);
    window.localStorage.setItem(CART_QUANTITY_KEY, String(quantity));
  }
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
}

export function createCheckoutUrl(items: BagItem[]) {
  if (items.length === 0) {
    throw new Error("Add a shoe to your bag before checking out.");
  }
  const itemsPath = items
    .map(({ variantId, quantity }) => {
      if (!/^\d+$/.test(variantId) || !Number.isInteger(quantity) || quantity < 1) {
        throw new Error("A shoe in your bag has an invalid size or quantity. Please remove it and add it again.");
      }
      return `${variantId}:${quantity}`;
    })
    .join(",");
  const checkoutUrl = new URL(`https://www.acemarks.com/cart/${itemsPath}`);
  checkoutUrl.searchParams.set("storefront", "true");
  return checkoutUrl.toString();
}
