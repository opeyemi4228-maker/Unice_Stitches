import { site } from "@/config/site";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/seller", "/api", "/cart", "/my-orders", "/add-address", "/order-placed", "/sign-in", "/sign-up"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
