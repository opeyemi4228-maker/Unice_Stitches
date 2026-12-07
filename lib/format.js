const currency = process.env.NEXT_PUBLIC_CURRENCY || "$";

export function formatPrice(value) {
  const n = Number(value) || 0;
  const hasCents = Math.round(n * 100) % 100 !== 0;
  return (
    currency +
    n.toLocaleString("en-US", {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

export function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Cart keys combine product and size so one product can sit in the bag in several sizes.
export const cartKey = (productId, size) => `${productId}|${size || ""}`;
export const parseCartKey = (key) => {
  const [productId, size = ""] = String(key).split("|");
  return { productId, size };
};

export const categorySlug = (category) => String(category || "").toLowerCase();
