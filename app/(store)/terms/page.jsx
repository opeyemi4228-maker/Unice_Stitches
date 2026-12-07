import Link from "next/link";
import PageHero from "@/components/PageHero";
import Prose from "@/components/Prose";
import { site } from "@/config/site";

export const metadata = { title: "Terms of sale" };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of sale" intro="Last updated December 2026" />
      <Prose>
        <p>These terms apply to every order placed with {site.name} through this website.</p>
        <h2>Orders</h2>
        <p>
          Placing an order is an offer to buy. A contract is formed when we confirm your order by phone or
          email. We may decline an order, for example if an item is unavailable or a price was shown in error.
        </p>
        <h2>Prices and payment</h2>
        <p>
          Prices are shown in the currency displayed at checkout and include delivery unless stated otherwise.
          Payment is taken on delivery. Made-to-measure prices are agreed with you before work begins.
        </p>
        <h2>Made-to-measure pieces</h2>
        <p>
          Bespoke pieces are made from the measurements you provide or that we take with you. Please check
          them carefully. We will adjust the fit free of charge within 30 days of delivery.
        </p>
        <h2>Delivery and returns</h2>
        <p>
          Delivery times and our returns policy are set out on the{" "}
          <Link href="/shipping-returns">delivery and returns</Link> page.
        </p>
        <h2>Colour and handwork</h2>
        <p>
          Hand-woven and hand-finished cloth varies slightly from piece to piece, and colours can look different
          on screen. These variations are part of the craft and are not faults.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms? <Link href="/contact">Contact us</Link>.
        </p>
      </Prose>
    </>
  );
}
