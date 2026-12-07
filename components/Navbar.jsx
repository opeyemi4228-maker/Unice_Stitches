"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Menu, Package, ShoppingBag, Truck, User, X } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { site } from "@/config/site";

const NAV = [
  { href: "/shop", label: "New In" },
  { href: "/shop/women", label: "Women" },
  { href: "/shop/men", label: "Men" },
  { href: "/shop/kids", label: "Kids" },
  { href: "/made-to-measure", label: "Made to Measure" },
];

function AnnouncementBar() {
  const items = site.announcements.slice(0, 2);
  return (
    <div className="h-8 overflow-hidden bg-ink text-center text-[10px] font-medium uppercase tracking-label text-ivory/90 sm:text-[11px]">
      <div className={items.length > 1 ? "animate-ticker" : ""}>
        {items.map((text) => (
          <p key={text} className="flex h-8 items-center justify-center px-4">
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount, isSeller, setBagOpen } = useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);
  // Close the menu whenever the page changes.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }
  const [scrolled, setScrolled] = useState(false);

  const overHero = pathname === "/";
  const solid = !overHero || scrolled || menuOpen;

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href) => (href === "/shop" ? pathname === "/shop" : pathname.startsWith(href));
  const tone = solid ? "text-ink" : "text-white";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <AnnouncementBar />
        <div
          className={`transition-colors duration-300 ${
            solid ? "border-b border-ink/10 bg-ivory/95 backdrop-blur" : "bg-gradient-to-b from-black/40 to-transparent"
          }`}
        >
          <nav className={`container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center ${tone}`} aria-label="Main">
            <div className="flex items-center gap-7">
              <button
                type="button"
                className="-ml-2 p-2 lg:hidden"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
              </button>
              <ul className="hidden items-center gap-7 lg:flex">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-[11px] font-medium uppercase tracking-label transition-opacity hover:opacity-60 ${
                        isActive(item.href) ? "underline underline-offset-8" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/" aria-label={`${site.name} home`} className="block">
              <Image
                src={solid ? "/images/brand/logo.png" : "/images/brand/logo-white.png"}
                alt={site.name}
                width={solid ? 444 : 1800}
                height={solid ? 200 : 1200}
                priority
                className={solid ? "h-9 w-auto sm:h-10" : "h-14 w-auto sm:h-16"}
              />
            </Link>

            <div className="flex items-center justify-end gap-1 sm:gap-3">
              {isSeller && (
                <Link
                  href="/seller"
                  className="hidden border border-current px-3 py-1.5 text-[10px] font-semibold uppercase tracking-label md:inline-block"
                >
                  Studio
                </Link>
              )}
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button type="button" className="p-2" aria-label="Sign in">
                    <User size={20} strokeWidth={1.5} />
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <div className="flex p-2">
                  <UserButton>
                    <UserButton.MenuItems>
                      <UserButton.Link label="My orders" labelIcon={<Package size={14} />} href="/my-orders" />
                      <UserButton.Link label="Track an order" labelIcon={<Truck size={14} />} href="/track-order" />
                    </UserButton.MenuItems>
                  </UserButton>
                </div>
              </Show>
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="relative -mr-2 p-2"
                aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </nav>
        </div>

        {menuOpen && (
          <div className="h-[calc(100dvh-6rem)] overflow-y-auto bg-ivory lg:hidden">
            <ul className="container-page divide-y divide-ink/10 py-4">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-4 font-display text-2xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="container-page space-y-3 pb-10 text-sm">
              <Link href="/my-orders" className="block py-1 text-ink/70">My orders</Link>
              <Link href="/track-order" className="block py-1 text-ink/70">Track an order</Link>
              <Link href="/size-guide" className="block py-1 text-ink/70">Size guide</Link>
              <Link href="/contact" className="block py-1 text-ink/70">Contact us</Link>
              {isSeller && (
                <Link href="/seller" className="block py-1 font-semibold">Studio</Link>
              )}
            </div>
          </div>
        )}
      </header>
      {!overHero && <div aria-hidden className="h-24" />}
    </>
  );
}
