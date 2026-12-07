import { site } from "@/config/site";
import { getProducts } from "@/lib/products";

export const revalidate = 3600;

const STATIC = [
  "", "/shop", "/shop/women", "/shop/men", "/shop/kids", "/made-to-measure", "/about",
  "/contact", "/size-guide", "/care-guide", "/shipping-returns", "/track-order", "/privacy", "/terms",
];

export default async function sitemap() {
  const products = await getProducts();
  return [
    ...STATIC.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "weekly", priority: path ? 0.7 : 1 })),
    ...products.map((p) => ({
      url: `${site.url}/product/${p._id}`,
      lastModified: p.createdAt || undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    })),
  ];
}
