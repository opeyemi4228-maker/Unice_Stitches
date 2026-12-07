"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { formatPrice } from "@/lib/format";
import QuantityStepper from "@/components/QuantityStepper";

export default function BagDrawer() {
  const { bagOpen, setBagOpen, cartLines, cartCount, cartAmount, updateCartQuantity } = useAppContext();
  const pathname = usePathname();

  useEffect(() => setBagOpen(false), [pathname, setBagOpen]);

  useEffect(() => {
    if (!bagOpen) return;
    const onKey = (e) => e.key === "Escape" && setBagOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [bagOpen, setBagOpen]);

  if (!bagOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="absolute inset-0 animate-fadeIn bg-black/40" onClick={() => setBagOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slideIn flex-col bg-ivory">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-label">Your bag ({cartCount})</p>
          <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" className="-mr-2 p-2">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {cartLines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-display text-2xl">Your bag is empty</p>
            <Link href="/shop" className="btn-dark">Shop the collection</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
              {cartLines.map(({ key, product, size, quantity }) => (
                <li key={key} className="flex gap-4 py-5">
                  <Link href={`/product/${product._id}`} className="relative aspect-[4/5] w-20 shrink-0 bg-sand">
                    <Image src={product.image[0]} alt={product.name} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <Link href={`/product/${product._id}`} className="text-sm font-medium leading-snug">
                        {product.name}
                      </Link>
                      <p className="text-sm">{formatPrice(product.offerPrice * quantity)}</p>
                    </div>
                    {size && <p className="mt-1 text-xs text-stone">Size {size}</p>}
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QuantityStepper value={quantity} onChange={(q) => updateCartQuantity(key, q)} />
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(key, 0)}
                        className="text-xs text-stone underline underline-offset-4 hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-4 border-t border-ink/10 px-6 py-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(cartAmount)}</span>
              </div>
              <p className="text-xs text-stone">Delivery is calculated at checkout.</p>
              <Link href="/cart" className="btn-dark w-full">Checkout</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
