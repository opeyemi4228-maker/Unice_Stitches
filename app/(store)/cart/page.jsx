"use client";
import Image from "next/image";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { formatPrice } from "@/lib/format";
import OrderSummary from "@/components/OrderSummary";
import QuantityStepper from "@/components/QuantityStepper";
import Loading from "@/components/Loading";

export default function CartPage() {
  const { cartLines, cartCount, cartReady, productsLoading, updateCartQuantity } = useAppContext();

  if (!cartReady || productsLoading) return <Loading label="Loading your bag" />;

  return (
    <div className="container-page pb-24 pt-10">
      <h1 className="text-4xl md:text-5xl">Your bag</h1>
      <p className="mt-2 text-sm text-stone">
        {cartCount} {cartCount === 1 ? "item" : "items"}
      </p>

      {cartLines.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-2xl">Your bag is empty</p>
          <Link href="/shop" className="btn-dark mt-6">Shop the collection</Link>
        </div>
      ) : (
        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start">
          <ul className="flex-1 divide-y divide-ink/10 border-y border-ink/10">
            {cartLines.map(({ key, product, size, quantity }) => (
              <li key={key} className="flex gap-5 py-6">
                <Link href={`/product/${product._id}`} className="relative aspect-[4/5] w-24 shrink-0 bg-sand md:w-28">
                  <Image src={product.image[0]} alt={product.name} fill sizes="112px" className="object-cover object-top" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="eyebrow">{product.category}</p>
                      <Link href={`/product/${product._id}`} className="mt-1 block font-medium">
                        {product.name}
                      </Link>
                      {size && <p className="mt-1 text-sm text-stone">Size {size}</p>}
                      {!product.inStock && <p className="mt-1 text-sm text-red-700">Sold out. Please remove to continue.</p>}
                    </div>
                    <p className="text-sm">{formatPrice(product.offerPrice * quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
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
          <OrderSummary />
        </div>
      )}
    </div>
  );
}
