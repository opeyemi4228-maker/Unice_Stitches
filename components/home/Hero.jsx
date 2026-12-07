"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDES = [
  {
    wide: "/images/hero/family-wide.jpg",
    tall: "/images/hero/agbada-portrait.jpg",
    alt: "A family dressed in matching blue and red aso-oke",
    eyebrow: "The Celebration Edit",
    title: "Dressed for the occasion",
    cta: { href: "/shop", label: "Shop new in" },
  },
  {
    wide: "/images/hero/velvet-wide.jpg",
    tall: "/images/hero/velvet-portrait.jpg",
    alt: "A woman in a black velvet gown with a jewelled choker",
    eyebrow: "Evening",
    title: "Velvet after dark",
    cta: { href: "/shop/women", label: "Shop women" },
  },
  {
    wide: "/images/hero/azure-wide.jpg",
    tall: "/images/hero/azure-portrait.jpg",
    alt: "A woman in a striped blue atiku co-ord seated in a drawing room",
    eyebrow: "Atiku and aso-oke",
    title: "Heritage, cut close",
    cta: { href: "/shop/women", label: "Discover the edit" },
  },
];

const INTERVAL = 6000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      className="relative h-[88svh] min-h-[520px] overflow-hidden bg-ink md:h-auto md:min-h-[560px] md:aspect-[20/7]"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.wide}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.tall}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover object-top md:hidden"
          />
          <Image
            src={s.wide}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="hidden object-cover md:block"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/30" />

      <div className="container-page absolute inset-x-0 bottom-0 pb-14 text-white md:pb-12 lg:pb-16">
        <div key={index} className="max-w-xl animate-fadeUp">
          <p className="text-[11px] font-medium uppercase tracking-label text-white/80">{slide.eyebrow}</p>
          <h1 className="mt-3 text-5xl leading-[1.05] md:text-6xl lg:text-7xl">{slide.title}</h1>
          <Link href={slide.cta.href} className="btn-light mt-7">
            {slide.cta.label}
          </Link>
        </div>

        <div className="mt-10 flex gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button
              key={s.wide}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.title}`}
              onClick={() => setIndex(i)}
              className="py-2"
            >
              <span
                className={`block h-px transition-all duration-500 ${
                  i === index ? "w-12 bg-white" : "w-6 bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
