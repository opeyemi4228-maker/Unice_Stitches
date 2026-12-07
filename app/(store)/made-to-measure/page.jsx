import { Suspense } from "react";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata = {
  title: "Made to measure",
  description: "Commission a piece cut to your measurements: agbada, kaftan, iro and buba, gowns and more.",
};

const STEPS = [
  { n: "01", title: "Tell us the idea", text: "Choose a garment from the collection or describe your own. Share the occasion, fabric and colour." },
  { n: "02", title: "Consultation", text: "We call to talk through the design, agree a price and take or confirm your measurements." },
  { n: "03", title: "Cutting and sewing", text: "Your piece is cut and finished by hand. Most commissions are ready in two to three weeks." },
  { n: "04", title: "Fitting and delivery", text: "We check the fit, make any adjustments, then deliver to your door." },
];

export default function MadeToMeasurePage() {
  return (
    <>
      <PageHero
        eyebrow="Bespoke"
        title="Made to measure"
        intro="Any piece in the collection, or one entirely your own, cut to your measurements."
        image="/images/hero/family-wide.jpg"
        imagePosition="center 25%"
      />

      <section className="container-page py-20">
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n}>
              <p className="font-display text-4xl text-gold">{s.n}</p>
              <h2 className="mt-3 font-sans text-sm font-semibold uppercase tracking-label">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-sand">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="mt-3 text-4xl">Request a commission</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/75">
              Fill in what you know. Measurements are optional at this stage. We reply within two working days.
            </p>
            <div className="relative mt-10 hidden aspect-[4/3] max-w-sm lg:block">
              <Image src="/images/editorial/thread.png" alt="Spools of thread and a thimble" fill sizes="384px" className="object-contain" />
            </div>
          </div>
          <Suspense>
            <InquiryForm type="made-to-measure" />
          </Suspense>
        </div>
      </section>
    </>
  );
}
