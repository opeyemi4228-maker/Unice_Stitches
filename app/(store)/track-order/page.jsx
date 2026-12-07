import Link from "next/link";
import PageHero from "@/components/PageHero";
import TrackOrderForm from "@/components/forms/TrackOrderForm";
import { site } from "@/config/site";

export const metadata = { title: "Track an order", description: "Check the status of your Unice Stitches order." };

export default function TrackOrderPage() {
  return (
    <>
      <PageHero
        eyebrow="Help"
        title="Track an order"
        intro="Enter the order number from your confirmation and the email you checked out with."
      />
      <div className="container-page max-w-4xl pb-24">
        <TrackOrderForm />
        <p className="mt-12 text-sm text-ink/70">
          Can&apos;t find your order number? Sign in and visit <Link href="/my-orders" className="link-underline">My orders</Link>
          {site.contact.email && (
            <>
              , or email <a href={`mailto:${site.contact.email}`} className="link-underline">{site.contact.email}</a>
            </>
          )}
          .
        </p>
      </div>
    </>
  );
}
