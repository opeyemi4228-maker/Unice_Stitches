import Link from "next/link";
import { Check } from "lucide-react";

export const metadata = { title: "Thank you", robots: { index: false } };

export default async function OrderPlacedPage({ searchParams }) {
  const { order } = await searchParams;
  const orderNumber = typeof order === "string" ? order.slice(0, 20) : "";

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-ivory">
        <Check size={24} strokeWidth={1.5} />
      </span>
      <h1 className="mt-8 text-4xl md:text-5xl">Thank you for your order</h1>
      {orderNumber && (
        <p className="mt-4 text-sm">
          Your order number is <span className="font-semibold tracking-wide">{orderNumber}</span>
        </p>
      )}
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
        We will call you shortly to confirm your order. Keep your order number to track it at any time.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/my-orders" className="btn-dark">View my orders</Link>
        <Link href="/shop" className="btn-outline">Continue shopping</Link>
      </div>
    </div>
  );
}
