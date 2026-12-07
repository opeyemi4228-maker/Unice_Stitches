import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ShopView from "@/components/shop/ShopView";
import { getProducts } from "@/lib/products";
import { CATEGORIES } from "@/config/site";

export const revalidate = 60;

const COPY = {
  women: {
    title: "Women",
    intro: "Gowns, iro and buba, boubous and co-ords for celebrations, evenings and everything in between.",
    image: "/images/hero/azure-wide.jpg",
  },
  men: {
    title: "Men",
    intro: "Agbada, kaftan and senator, tailored in aso-oke and fine cotton and finished with a matching fila.",
    image: "/images/hero/family-wide.jpg",
  },
  kids: {
    title: "Kids",
    intro: "Sets made for photos, parties and the day after, in sizes from two to thirteen.",
    image: "/images/editorial/kente.jpg",
  },
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const copy = COPY[category];
  if (!copy) return {};
  return { title: `Shop ${copy.title}`, description: copy.intro };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const copy = COPY[category];
  if (!copy) notFound();

  const products = (await getProducts()).filter((p) => p.category.toLowerCase() === category);

  return (
    <>
      <PageHero eyebrow="Shop" title={copy.title} intro={copy.intro} image={copy.image} imagePosition="center 30%" />
      <div className="pt-10" />
      <ShopView products={products} active={category} />
    </>
  );
}
