"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, List, Package, PlusSquare } from "lucide-react";

const ITEMS = [
  { name: "Add product", path: "/seller", icon: PlusSquare },
  { name: "Products", path: "/seller/product-list", icon: List },
  { name: "Orders", path: "/seller/orders", icon: Package },
  { name: "Requests", path: "/seller/requests", icon: Inbox },
];

export default function SellerSidebar() {
  const pathname = usePathname();
  return (
    <nav className="w-16 shrink-0 border-r border-ink/10 bg-white py-2 md:w-60" aria-label="Studio">
      {ITEMS.map(({ name, path, icon: Icon }) => {
        const active = pathname === path;
        return (
          <Link
            key={path}
            href={path}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
              active ? "border-r-2 border-ink bg-sand font-medium" : "text-ink/70 hover:bg-ivory"
            }`}
          >
            <Icon size={18} strokeWidth={1.5} />
            <span className="hidden md:block">{name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
