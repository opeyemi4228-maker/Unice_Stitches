import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";
import NewsletterForm from "@/components/NewsletterForm";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "New in" },
      { href: "/shop/women", label: "Women" },
      { href: "/shop/men", label: "Men" },
      { href: "/shop/kids", label: "Kids" },
      { href: "/made-to-measure", label: "Made to measure" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/size-guide", label: "Size guide" },
      { href: "/care-guide", label: "Garment care" },
      { href: "/shipping-returns", label: "Delivery and returns" },
      { href: "/track-order", label: "Track an order" },
    ],
  },
  {
    title: "House",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of sale" },
    ],
  },
];

const SOCIAL_LABELS = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", x: "X" };

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr] lg:py-20">
        <div className="space-y-6">
          <Image
            src="/images/brand/logo-white.png"
            alt={site.name}
            width={1800}
            height={1200}
            className="h-20 w-auto -ml-3"
          />
          <p className="max-w-sm text-sm leading-relaxed text-ivory/70">
            New collections, restocks and private appointments. Straight to your inbox, never more than twice a month.
          </p>
          <NewsletterForm dark />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-label text-ivory/50">{col.title}</p>
              <ul className="space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-ivory/85 transition-colors hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>
              Built by{" "}
              <a href="https://www.bitlayerx.com" target="_blank" rel="noopener noreferrer" className="text-ivory/70 hover:text-gold">
                BitLayerX Technologies
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className="hover:text-ivory">
                {site.contact.email}
              </a>
            )}
            {site.contact.phone && (
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-ivory">
                {site.contact.phone}
              </a>
            )}
            {socials.map(([key, url]) => (
              <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                {SOCIAL_LABELS[key]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
