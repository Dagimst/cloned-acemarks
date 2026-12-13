export type Money = {
  amount: string;
  currencyCode: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: Array<{ name: string; value: string }>;
};

export type StoreProduct = {
  id: string;
  title: string;
  handle: string;
  featuredImage: { url: string; altText: string | null } | null;
  priceRange: { minVariantPrice: Money };
  variants: ProductVariant[];
};

export type BagItem = {
  variantId: string;
  quantity: number;
  product: StoreProduct;
  variant: ProductVariant;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isMoney(value: unknown): value is Money {
  return (
    isRecord(value) &&
    typeof value.amount === "string" &&
    Number.isFinite(Number(value.amount)) &&
    typeof value.currencyCode === "string"
  );
}

export function isProductVariant(value: unknown): value is ProductVariant {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    /^\d+$/.test(value.id) &&
    typeof value.title === "string" &&
    typeof value.availableForSale === "boolean" &&
    isMoney(value.price) &&
    Array.isArray(value.selectedOptions) &&
    value.selectedOptions.every(
      (option) =>
        isRecord(option) && typeof option.name === "string" && typeof option.value === "string",
    )
  );
}

export function isStoreProduct(value: unknown): value is StoreProduct {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.handle === "string" &&
    (value.featuredImage === null ||
      (isRecord(value.featuredImage) &&
        typeof value.featuredImage.url === "string" &&
        (typeof value.featuredImage.altText === "string" || value.featuredImage.altText === null))) &&
    isRecord(value.priceRange) &&
    isMoney(value.priceRange.minVariantPrice) &&
    Array.isArray(value.variants) &&
    value.variants.length > 0 &&
    value.variants.every(isProductVariant)
  );
}

export function parseStoreProducts(value: unknown): StoreProduct[] {
  if (!Array.isArray(value) || !value.every(isStoreProduct)) {
    throw new Error("The shoe catalog returned an invalid response.");
  }
  return value;
}
