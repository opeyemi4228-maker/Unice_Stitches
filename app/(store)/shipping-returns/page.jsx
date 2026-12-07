import Link from "next/link";
import PageHero from "@/components/PageHero";
import Prose from "@/components/Prose";

export const metadata = { title: "Delivery and returns", description: "Delivery times, costs and our returns policy." };

export default function ShippingReturnsPage() {
  return (
    <>
      <PageHero eyebrow="Help" title="Delivery and returns" />
      <Prose>
        <h2>Delivery</h2>
        <ul>
          <li>Delivery is free on every order.</li>
          <li>Ready-to-wear pieces are dispatched within 3 to 5 working days of your order being confirmed.</li>
          <li>Made-to-measure pieces are usually ready in 2 to 3 weeks. We agree a date with you before we start.</li>
          <li>Once your order ships you can follow it on the <Link href="/track-order">order tracking page</Link>.</li>
        </ul>
        <h2>Payment</h2>
        <p>
          You pay on delivery. After you place an order we call to confirm the details, and for made-to-measure
          pieces we agree the final price and measurements before any fabric is cut.
        </p>
        <h2>Returns</h2>
        <ul>
          <li>Unworn ready-to-wear pieces with tags attached can be returned within 14 days of delivery.</li>
          <li>Made-to-measure and altered pieces are made for you alone and cannot be returned. We will adjust the fit free of charge within 30 days of delivery.</li>
          <li>To start a return, <Link href="/contact">contact us</Link> with your order number.</li>
        </ul>
      </Prose>
    </>
  );
}
