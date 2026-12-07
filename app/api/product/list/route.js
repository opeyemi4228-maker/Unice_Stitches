import { getProducts } from "@/lib/products";
import { ok } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getProducts();
  return ok({ products });
}
