"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { ChevronDown } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { formatPrice } from "@/lib/format";
import { site } from "@/config/site";

function Disclosure({ title, children, defaultOpen = false }) {
  return (
    <details className="group border-b border-ink/10" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] font-semibold uppercase tracking-label">
        {title}
        <ChevronDown size={14} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-ink/75">{children}</div>
    </details>
  );
}

export default function ProductDetail({ product }) {
  const { addToCart, setBagOpen, router } = useAppContext();
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState("");
  const [sizeError, setSizeError] = useState(false);

  const needsSize = product.sizes.length > 0;
  const onSale = product.price > product.offerPrice;

  const add = (goToCheckout) => {
    if (needsSize && !size) {
      setSizeError(true);
      toast.error("Please choose a size.");
      return;
    }
    addToCart(product._id, size);
    if (goToCheckout) router.push("/cart");
    else setBagOpen(true);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="flex flex-col-reverse gap-3 md:flex-row">
        {product.image.length > 1 && (
          <div className="flex gap-3 md:flex-col">
            {product.image.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === activeImage}
                className={`relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-sand md:w-20 ${
                  i === activeImage ? "ring-1 ring-ink" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover object-top" />
              </button>
            ))}
          </div>
        )}
        <div className="relative aspect-[4/5] flex-1 overflow-hidden bg-sand">
          <Image
            key={product.image[activeImage]}
            src={product.image[activeImage]}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="animate-fadeIn object-cover object-top"
          />
        </div>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-label text-stone">
          <Link href="/shop" className="hover:text-ink">Shop</Link>
          <span className="mx-2">/</span>
          <Link href={`/shop/${product.category.toLowerCase()}`} className="hover:text-ink">
            {product.category}
          </Link>
        </nav>

        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">{product.name}</h1>
        <p className="mt-3 text-lg">
          {formatPrice(product.offerPrice)}
          {onSale && <span className="ml-3 text-base text-stone line-through">{formatPrice(product.price)}</span>}
        </p>

        <p className="mt-6 text-sm leading-relaxed text-ink/80">{product.description}</p>

        {needsSize && (
          <fieldset className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <legend className={`text-[11px] font-semibold uppercase tracking-label ${sizeError ? "text-red-700" : ""}`}>
                {size ? `Size: ${size}` : "Select size"}
              </legend>
              <Link href="/size-guide" className="text-xs link-underline">Size guide</Link>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  aria-pressed={size === s}
                  className={`border py-2.5 text-xs transition-colors ${
                    size === s ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-8 flex flex-col gap-3">
          {product.inStock ? (
            <>
              <button type="button" onClick={() => add(false)} className="btn-dark w-full">
                Add to bag
              </button>
              <button type="button" onClick={() => add(true)} className="btn-outline w-full">
                Buy now
              </button>
            </>
          ) : (
            <p className="border border-ink/20 py-3.5 text-center text-xs font-semibold uppercase tracking-label text-stone">
              Sold out
            </p>
          )}
          <p className="pt-1 text-center text-xs text-stone">
            Between sizes, or want a different colour?{" "}
            <Link href={`/made-to-measure?piece=${encodeURIComponent(product.name)}`} className="link-underline text-ink">
              Have it made to measure
            </Link>
          </p>
        </div>

        <div className="mt-10 border-t border-ink/10">
          {product.details && (
            <Disclosure title="Fabric and care" defaultOpen>
              {product.details}
            </Disclosure>
          )}
          <Disclosure title="Delivery and returns">
            {site.shippingFee === 0 ? "Delivery is free on every order. " : ""}
            Ready-to-wear pieces are dispatched within 3 to 5 working days. Made-to-measure pieces take 2 to 3
            weeks. See <Link href="/shipping-returns" className="link-underline">delivery and returns</Link> for details.
          </Disclosure>
          <Disclosure title="Need help?">
            Our team can advise on fit, fabric and styling.{" "}
            <Link href="/contact" className="link-underline">Get in touch</Link>.
          </Disclosure>
        </div>
      </div>
    </div>
  );
}
