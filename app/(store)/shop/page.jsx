import PageHero from "@/components/PageHero";
import ShopView from "@/components/shop/ShopView";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export const metadata = {
  title: "Shop the collection",
  description: "Aso-oke, lace, atiku and evening wear for women, men and children.",
};

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero eyebrow="The collection" title="New in" intro="Every piece is cut and finished by hand in our studio, and every piece can be made to your measurements." />
      <ShopView products={products} />
    </>
  );
}
