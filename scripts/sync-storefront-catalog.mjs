import { mkdir, writeFile } from "node:fs/promises";

const catalogUrl = "https://www.acemarks.com/collections/italian-dress-shoes/products.json?limit=250";
const outputPath = new URL("../public/storefront-products.json", import.meta.url);

const response = await fetch(catalogUrl, {
  headers: { Accept: "application/json" },
});

if (!response.ok) {
  throw new Error(`The public shoe catalog could not be loaded (HTTP ${response.status}).`);
}

const payload = await response.json();
if (!Array.isArray(payload.products) || payload.products.length === 0) {
  throw new Error("The public shoe catalog returned no products.");
}

const products = payload.products.map((product) => {
  if (!/^\d+$/.test(String(product.id)) || !product.title || !product.handle) {
    throw new Error("The public shoe catalog contains a product with invalid details.");
  }
  if (!Array.isArray(product.variants) || product.variants.length === 0) {
    throw new Error(`Product "${product.title ?? "unknown"}" has no size options.`);
  }

  const options = Array.isArray(product.options) ? product.options : [];
  const variants = product.variants.map((variant) => {
    if (!/^\d+$/.test(String(variant.id))) {
      throw new Error(`Product "${product.title}" has an invalid variant ID.`);
    }
    const price = Number(variant.price);
    if (!Number.isFinite(price) || price < 0 || typeof variant.available !== "boolean") {
      throw new Error(`Product "${product.title}" has invalid variant pricing or availability.`);
    }

    return {
      id: String(variant.id),
      title: variant.title ?? "Default Title",
      availableForSale: variant.available,
      price: { amount: String(price), currencyCode: "USD" },
      selectedOptions: [variant.option1, variant.option2, variant.option3]
        .flatMap((value, index) =>
          value == null ? [] : [{ name: String(options[index] ?? `Option ${index + 1}`), value: String(value) }],
        ),
    };
  });
  const prices = variants.map((variant) => Number(variant.price.amount));

  const firstImage = Array.isArray(product.images) ? product.images[0] : null;
  const imageUrl = firstImage?.src
    ? firstImage.src.startsWith("//")
      ? `https:${firstImage.src}`
      : firstImage.src
    : null;

  return {
    id: String(product.id),
    title: String(product.title),
    handle: String(product.handle),
    featuredImage: imageUrl ? { url: imageUrl, altText: firstImage.alt ?? null } : null,
    priceRange: {
      minVariantPrice: {
        amount: String(Math.min(...prices)),
        currencyCode: "USD",
      },
    },
    variants,
  };
});

await mkdir(new URL("../public/", import.meta.url), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(products)}\n`);
console.log(`Synced ${products.length} products and their variants.`);
