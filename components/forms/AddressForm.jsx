"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";

const FIELDS = [
  { name: "fullName", label: "Full name", autoComplete: "name", required: true, span: 2 },
  { name: "phoneNumber", label: "Phone number", autoComplete: "tel", type: "tel", required: true, span: 2 },
  { name: "street", label: "Street address", autoComplete: "street-address", required: true, span: 2 },
  { name: "city", label: "City", autoComplete: "address-level2", required: true },
  { name: "state", label: "State / region", autoComplete: "address-level1", required: true },
  { name: "postalCode", label: "Postal code (optional)", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name", required: true },
];

export default function AddressForm() {
  const { authHeaders, router } = useAppContext();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const [form, setForm] = useState({
    fullName: "", phoneNumber: "", street: "", city: "", state: "", postalCode: "", country: "Nigeria",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await axios.post("/api/address", form, await authHeaders());
      toast.success(data.message);
      router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "We couldn't save this address.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid max-w-xl grid-cols-2 gap-5">
      {FIELDS.map((f) => (
        <div key={f.name} className={f.span === 2 ? "col-span-2" : "col-span-2 sm:col-span-1"}>
          <label htmlFor={f.name} className="label">{f.label}</label>
          <input
            id={f.name}
            name={f.name}
            type={f.type || "text"}
            autoComplete={f.autoComplete}
            required={f.required}
            value={form[f.name]}
            onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
            className="field"
          />
        </div>
      ))}
      <div className="col-span-2 pt-2">
        <button type="submit" disabled={saving} className="btn-dark w-full sm:w-auto">
          {saving ? "Saving..." : "Save address"}
        </button>
      </div>
    </form>
  );
}
