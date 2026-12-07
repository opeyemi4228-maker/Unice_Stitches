import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Our story",
  description: "Unice Stitches is a fashion house making tailored African clothing for women, men and children.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The house"
        title="Our story"
        image="/images/hero/velvet-wide.jpg"
        imagePosition="center 30%"
      />

      <section className="container-page grid gap-12 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow">Since 2023</p>
          <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Clothes for the moments you remember</h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/75">
            <p>
              Unice Stitches began with one woman, a sewing machine and a simple belief: that what you wear to
              the most important days of your life should fit you perfectly and say something about where you come from.
            </p>
            <p>
              Today we make occasion wear, everyday pieces and children&apos;s clothing in aso-oke, lace, atiku and
              ankara. Each one is cut and finished by hand, and each one can be made to measure.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/5] bg-sand">
          <Image
            src="/images/editorial/look-women.jpg"
            alt="A woman in a striped atiku dress in a hotel corridor"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="relative h-24 md:h-32">
        <Image src="/images/editorial/kente.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </section>

      <section className="container-page grid gap-10 py-20 md:grid-cols-3">
        {[
          { title: "Fit first", text: "We would rather spend an extra hour on a fitting than send out a piece that is almost right." },
          { title: "Heritage cloth", text: "We work with hand-woven aso-oke and fine lace, and we choose fabric for how it wears as much as how it looks." },
          { title: "For the whole family", text: "Matching looks for couples, parents and children, made to be photographed together." },
        ].map((v) => (
          <div key={v.title} className="border-t border-ink pt-5">
            <h3 className="text-2xl">{v.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{v.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-ink py-20 text-center text-ivory">
        <h2 className="text-4xl">Have something in mind?</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/made-to-measure" className="btn-light">Start a commission</Link>
          <Link href="/shop" className="btn border border-ivory text-ivory hover:bg-ivory hover:text-ink">Shop the collection</Link>
        </div>
      </section>
    </>
  );
}
