"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/config/site";

const SORTS = {
  newest: { label: "Newest", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a, b) => a.offerPrice - b.offerPrice },
  "price-desc": { label: "Price: high to low", fn: (a, b) => b.offerPrice - a.offerPrice },
};

export default function ShopView({ products, active }) {
  const [sort, setSort] = useState("newest");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? products.filter((p) => `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q))
      : products;
    return [...list].sort(SORTS[sort].fn);
  }, [products, sort, query]);

  const tabs = [{ slug: "", label: "All" }, ...CATEGORIES];

  return (
    <div className="container-page pb-24">
      <div className="flex flex-col gap-5 border-y border-ink/10 py-4 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Categories" className="-mx-1 flex gap-1 overflow-x-auto">
          {tabs.map((t) => {
            const isActive = (active || "") === t.slug;
            return (
              <Link
                key={t.slug || "all"}
                href={t.slug ? `/shop/${t.slug}` : "/shop"}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap px-3 py-2 text-[11px] font-semibold uppercase tracking-label transition-colors ${
                  isActive ? "bg-ink text-ivory" : "text-ink/70 hover:text-ink"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64 md:flex-none">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
            <label htmlFor="shop-search" className="sr-only">Search</label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="field py-2 pl-9"
            />
          </div>
          <label htmlFor="shop-sort" className="sr-only">Sort by</label>
          <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value)} className="field w-auto py-2">
            {Object.entries(SORTS).map(([key, s]) => (
              <option key={key} value={key}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="py-5 text-xs text-stone">
        {visible.length} {visible.length === 1 ? "piece" : "pieces"}
      </p>

      {visible.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-2xl">Nothing here yet</p>
          <p className="mt-2 text-sm text-ink/70">
            {query ? "Try a different search." : "New pieces are on the way."} Or{" "}
            <Link href="/made-to-measure" className="link-underline">request something made to measure</Link>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((p, i) => (
            <ProductCard key={p._id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
