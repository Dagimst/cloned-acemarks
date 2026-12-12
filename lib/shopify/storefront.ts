const API_VERSION = "2026-10";
const STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ?? "acemarks.com";
const STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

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

export type ShopProduct = {
  id: string;
  title: string;
  handle: string;
  featuredImage: { url: string; altText: string | null } | null;
  priceRange: { minVariantPrice: Money };
  variants: ProductVariant[];
};

export type CartLine = {
  id: string;
  quantity: number;
  merchandise: ProductVariant & {
    product: {
      title: string;
      handle: string;
      featuredImage: { url: string; altText: string | null } | null;
    };
  };
};

export type StoreCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
  };
  lines: CartLine[];
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
  }
  lines(first: 100) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            availableForSale
            price { amount currencyCode }
            selectedOptions { name value }
            product {
              title
              handle
              featuredImage { url altText }
            }
          }
        }
      }
    }
  }
`;

async function storefrontRequest<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  if (!STOREFRONT_TOKEN) {
    throw new Error(
      "Shopify is not connected yet. Add the public Storefront API token in the GitHub Actions secret SHOPIFY_STOREFRONT_ACCESS_TOKEN.",
    );
  }

  if (!/^[a-zA-Z0-9.-]+$/.test(STORE_DOMAIN)) {
    throw new Error("The Shopify store domain is invalid.");
  }

  const response = await fetch(`https://${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Shopify could not load the store (HTTP ${response.status}).`);
  }

  const result = (await response.json()) as GraphQLResponse<T>;
  if (result.errors?.length) {
    throw new Error(result.errors.map((error) => error.message).join(" "));
  }
  if (!result.data) {
    throw new Error("Shopify returned an empty response. Please try again.");
  }

  return result.data;
}

export async function fetchCollectionProducts(after: string | null = null): Promise<{
  products: ShopProduct[];
  nextCursor: string | null;
  hasNextPage: boolean;
}> {
  const data = await storefrontRequest<{
    collection: {
      products: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
        edges: Array<{
          node: Omit<ShopProduct, "variants"> & {
            variants: { edges: Array<{ node: ProductVariant }> };
          };
        }>;
      };
    } | null;
  }>(
    `query ItalianDressShoes($handle: String!, $after: String) {
      collection(handle: $handle) {
        products(first: 24, after: $after, sortKey: BEST_SELLING) {
          pageInfo { hasNextPage endCursor }
          edges {
            node {
              id
              title
              handle
              featuredImage { url altText }
              priceRange { minVariantPrice { amount currencyCode } }
              variants(first: 100) {
                edges {
                  node {
                    id
                    title
                    availableForSale
                    price { amount currencyCode }
                    selectedOptions { name value }
                  }
                }
              }
            }
          }
        }
      }
    }`,
    { handle: "italian-dress-shoes", after },
  );

  if (!data.collection) {
    throw new Error("The Italian dress shoes collection was not found in Shopify.");
  }

  return {
    products: data.collection.products.edges.map(({ node }) => ({
      ...node,
      variants: node.variants.edges.map(({ node: variant }) => variant),
    })),
    nextCursor: data.collection.products.pageInfo.endCursor,
    hasNextPage: data.collection.products.pageInfo.hasNextPage,
  };
}

export async function fetchCart(id: string): Promise<StoreCart | null> {
  const data = await storefrontRequest<{ cart: StoreCart | null }>(
    `query GetCart($id: ID!) {
      cart(id: $id) { ${CART_FIELDS} }
    }`,
    { id },
  );
  return data.cart;
}

function assertCart(
  result: { cart: StoreCart | null; userErrors: Array<{ message: string }> },
): StoreCart {
  if (result.userErrors.length) {
    throw new Error(result.userErrors.map((error) => error.message).join(" "));
  }
  if (!result.cart) {
    throw new Error("Shopify could not update your cart. Please try again.");
  }
  return result.cart;
}

export async function addCartLine(
  cartId: string | null,
  merchandiseId: string,
  quantity: number,
): Promise<StoreCart> {
  const variables = {
    lines: [{ merchandiseId, quantity }],
  };

  if (!cartId) {
    const data = await storefrontRequest<{
      cartCreate: { cart: StoreCart | null; userErrors: Array<{ message: string }> };
    }>(
      `mutation CreateCart($lines: [CartLineInput!]!) {
        cartCreate(input: { lines: $lines }) {
          cart { ${CART_FIELDS} }
          userErrors { message }
        }
      }`,
      variables,
    );
    return assertCart(data.cartCreate);
  }

  const data = await storefrontRequest<{
    cartLinesAdd: { cart: StoreCart | null; userErrors: Array<{ message: string }> };
  }>(
    `mutation AddCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    { cartId, ...variables },
  );
  return assertCart(data.cartLinesAdd);
}

export async function updateCartLine(lineId: string, quantity: number, cartId: string): Promise<StoreCart> {
  const data = await storefrontRequest<{
    cartLinesUpdate: { cart: StoreCart | null; userErrors: Array<{ message: string }> };
  }>(
    `mutation UpdateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    { cartId, lines: [{ id: lineId, quantity }] },
  );
  return assertCart(data.cartLinesUpdate);
}

export async function removeCartLine(lineId: string, cartId: string): Promise<StoreCart> {
  const data = await storefrontRequest<{
    cartLinesRemove: { cart: StoreCart | null; userErrors: Array<{ message: string }> };
  }>(
    `mutation RemoveCartLine($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { message }
      }
    }`,
    { cartId, lineIds: [lineId] },
  );
  return assertCart(data.cartLinesRemove);
}
