import Image from "next/image";

// Page header. With an image it becomes a full-width banner.
export default function PageHero({ eyebrow, title, intro, image, imagePosition = "center" }) {
  if (!image) {
    return (
      <section className="container-page pb-10 pt-12 text-center md:pb-14 md:pt-16">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
        {intro && <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink/70">{intro}</p>}
      </section>
    );
  }
  return (
    <section className="relative flex min-h-[320px] items-end overflow-hidden md:min-h-[440px]">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
      <div className="container-page relative pb-10 text-white md:pb-14">
        {eyebrow && <p className="text-[11px] font-medium uppercase tracking-label text-white/80">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">{intro}</p>}
      </div>
    </section>
  );
}
