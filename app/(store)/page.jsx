import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

const CATEGORIES = [
  {
    href: "/shop/women",
    label: "Women",
    line: "Gowns, iro and buba, co-ords",
    image: "/images/editorial/look-women.jpg",
    alt: "A woman in a striped blue atiku dress",
  },
  {
    href: "/shop/men",
    label: "Men",
    line: "Agbada, kaftan, senator",
    image: "/images/editorial/look-men.jpg",
    alt: "A man in a blue and red aso-oke agbada holding a cane",
  },
  {
    href: "/shop/kids",
    label: "Kids",
    line: "Sets for the little ones",
    image: "/images/editorial/look-kids.jpg",
    alt: "A boy in a printed two-piece seated on vintage trunks",
  },
];

export default async function HomePage() {
  const products = await getProducts();
  const newIn = products.filter((p) => p.inStock).slice(0, 8);

  return (
    <>
      <Hero />

      <section className="container-page py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Shop by</p>
            <h2 className="mt-2 text-4xl md:text-5xl">The wardrobe</h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link key={c.href} href={c.href} className="group relative block aspect-[3/4] overflow-hidden bg-sand">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-3xl">{c.label}</h3>
                <p className="mt-1 text-xs uppercase tracking-label text-white/80">{c.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-20 md:pb-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Just landed</p>
            <h2 className="mt-2 text-4xl md:text-5xl">New in</h2>
          </div>
          <Link href="/shop" className="text-xs font-semibold uppercase tracking-label link-underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {newIn.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-sand">
        <div className="container-page grid items-center gap-10 py-20 md:grid-cols-2 md:py-24">
          <div className="relative order-2 aspect-[3/2] md:order-1">
            <Image
              src="/images/editorial/sewing-machine.png"
              alt="A vintage sewing machine"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="eyebrow">Made to measure</p>
            <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Cut for you, and only you</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/75">
              Every piece in the collection can be made to your measurements. Bring us an occasion, a
              colour or a picture you love. We take it from fabric to final fitting.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/made-to-measure" className="btn-dark">Start a request</Link>
              <Link href="/size-guide" className="btn-outline">Size guide</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 text-center md:py-28">
        <p className="eyebrow">The list</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-4xl md:text-5xl">First look at every new collection</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/70">
          Join for early access to new pieces, restocks and appointment openings.
        </p>
        <div className="mt-8 flex justify-center">
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
