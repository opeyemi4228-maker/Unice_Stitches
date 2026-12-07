"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";
import { ExternalLink, Trash2 } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { formatPrice } from "@/lib/format";
import Loading from "@/components/Loading";

function PriceEditor({ product, onSave }) {
  const [price, setPrice] = useState(product.price);
  const [offerPrice, setOfferPrice] = useState(product.offerPrice);
  const dirty = Number(price) !== product.price || Number(offerPrice) !== product.offerPrice;

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min="0"
        step="0.01"
        aria-label="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="field w-24 px-2 py-1.5"
      />
      <input
        type="number"
        min="0"
        step="0.01"
        aria-label="Sale price"
        value={offerPrice}
        onChange={(e) => setOfferPrice(e.target.value)}
        className="field w-24 px-2 py-1.5"
      />
      {dirty && (
        <button type="button" onClick={() => onSave({ price: Number(price), offerPrice: Number(offerPrice) })} className="text-xs font-semibold underline">
          Save
        </button>
      )}
    </div>
  );
}

export default function ProductListPage() {
  const { products, productsLoading, fetchProducts, authHeaders } = useAppContext();
  const [busy, setBusy] = useState(null);

  const update = async (id, body) => {
    setBusy(id);
    try {
      await axios.patch(`/api/product/${id}`, body, await authHeaders());
      await fetchProducts();
      toast.success("Saved.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Couldn't save.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async (product) => {
    if (!window.confirm(`Remove "${product.name}" from the store? This cannot be undone.`)) return;
    setBusy(product._id);
    try {
      await axios.delete(`/api/product/${product._id}`, await authHeaders());
      await fetchProducts();
      toast.success("Product removed.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Couldn't remove.");
    } finally {
      setBusy(null);
    }
  };

  if (productsLoading) return <Loading />;

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <h1 className="text-4xl">Products</h1>
        <p className="text-sm text-stone">{products.length} total</p>
      </div>
      <div className="overflow-x-auto bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-ink/10 text-[11px] uppercase tracking-label text-stone">
            <tr>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price / sale price</th>
              <th className="px-4 py-3 font-medium">In stock</th>
              <th className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className={`border-b border-ink/5 ${busy === p._id ? "opacity-50" : ""}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="relative block aspect-[4/5] w-12 shrink-0 bg-sand">
                      <Image src={p.image[0]} alt="" fill sizes="48px" className="object-cover object-top" />
                    </span>
                    <span>
                      <span className="font-medium">{p.name}</span>
                      <span className="block text-xs text-stone">Selling at {formatPrice(p.offerPrice)}</span>
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3">
                  <PriceEditor key={`${p.price}-${p.offerPrice}`} product={p} onSave={(body) => update(p._id, body)} />
                </td>
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={p.inStock}
                    onChange={(e) => update(p._id, { inStock: e.target.checked })}
                    aria-label={`${p.name} in stock`}
                    className="h-4 w-4 accent-ink"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-3">
                    <Link href={`/product/${p._id}`} target="_blank" aria-label={`View ${p.name}`} className="text-stone hover:text-ink">
                      <ExternalLink size={16} />
                    </Link>
                    <button type="button" onClick={() => remove(p)} aria-label={`Remove ${p.name}`} className="text-stone hover:text-red-700">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
