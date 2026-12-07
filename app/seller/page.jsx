"use client";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { ImagePlus, X } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { KIDS_SIZES, SIZES } from "@/config/site";

const EMPTY = { name: "", description: "", details: "", category: "Women", price: "", offerPrice: "" };

export default function AddProductPage() {
  const { authHeaders, fetchProducts } = useAppContext();
  const [files, setFiles] = useState([null, null, null, null]);
  const [form, setForm] = useState(EMPTY);
  const [sizes, setSizes] = useState(SIZES);
  const [saving, setSaving] = useState(false);

  const previews = useMemo(() => files.map((f) => (f ? URL.createObjectURL(f) : null)), [files]);
  useEffect(() => () => previews.forEach((p) => p && URL.revokeObjectURL(p)), [previews]);

  const sizeOptions = form.category === "Kids" ? KIDS_SIZES : SIZES;
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  const setCategory = (e) => {
    const category = e.target.value;
    setForm({ ...form, category });
    setSizes(category === "Kids" ? KIDS_SIZES : SIZES);
  };

  const toggleSize = (s) =>
    setSizes((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : sizeOptions.filter((x) => [...cur, s].includes(x))));

  const setFile = (i, file) => setFiles((cur) => cur.map((f, idx) => (idx === i ? file : f)));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!files.some(Boolean)) return toast.error("Add at least one photo.");

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    sizes.forEach((s) => data.append("sizes", s));
    files.filter(Boolean).forEach((f) => data.append("images", f));

    setSaving(true);
    try {
      const res = await axios.post("/api/product/add", data, await authHeaders());
      toast.success(res.data.message);
      setForm(EMPTY);
      setFiles([null, null, null, null]);
      setSizes(SIZES);
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "The product couldn't be saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-7">
      <h1 className="text-4xl">Add a product</h1>

      <div>
        <p className="label">Photos (up to 4, first is the cover)</p>
        <div className="flex flex-wrap gap-3">
          {files.map((file, i) => (
            <div key={i} className="relative">
              <label
                htmlFor={`image-${i}`}
                className="flex aspect-[4/5] w-24 cursor-pointer items-center justify-center overflow-hidden border border-dashed border-ink/30 bg-white hover:border-ink"
              >
                {previews[i] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previews[i]} alt="" className="h-full w-full object-cover" />
                ) : (
                  <ImagePlus size={20} strokeWidth={1.5} className="text-stone" />
                )}
                <span className="sr-only">Photo {i + 1}</span>
              </label>
              <input
                id={`image-${i}`}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => setFile(i, e.target.files?.[0] || null)}
              />
              {file && (
                <button
                  type="button"
                  onClick={() => setFile(i, null)}
                  className="absolute -right-2 -top-2 rounded-full bg-ink p-1 text-ivory"
                  aria-label={`Remove photo ${i + 1}`}
                >
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="name" className="label">Name</label>
        <input id="name" required maxLength={120} value={form.name} onChange={set("name")} className="field" />
      </div>
      <div>
        <label htmlFor="description" className="label">Description</label>
        <textarea id="description" required rows={4} value={form.description} onChange={set("description")} className="field resize-y" />
      </div>
      <div>
        <label htmlFor="details" className="label">Fabric and care (optional)</label>
        <input id="details" value={form.details} onChange={set("details")} placeholder="e.g. Hand-woven aso-oke. Dry clean only." className="field" />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="category" className="label">Category</label>
          <select id="category" value={form.category} onChange={setCategory} className="field">
            <option>Women</option>
            <option>Men</option>
            <option>Kids</option>
          </select>
        </div>
        <div>
          <label htmlFor="price" className="label">Price</label>
          <input id="price" type="number" min="0" step="0.01" required value={form.price} onChange={set("price")} className="field" />
        </div>
        <div>
          <label htmlFor="offerPrice" className="label">Sale price (optional)</label>
          <input id="offerPrice" type="number" min="0" step="0.01" value={form.offerPrice} onChange={set("offerPrice")} className="field" />
        </div>
      </div>

      <fieldset>
        <legend className="label">Sizes offered</legend>
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSize(s)}
              aria-pressed={sizes.includes(s)}
              className={`min-w-12 border px-3 py-2 text-xs ${sizes.includes(s) ? "border-ink bg-ink text-ivory" : "border-ink/20 bg-white"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone">Deselect all for one-size pieces.</p>
      </fieldset>

      <button type="submit" disabled={saving} className="btn-dark">
        {saving ? "Uploading..." : "Add product"}
      </button>
    </form>
  );
}
