"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { GARMENT_TYPES } from "@/config/site";

export default function InquiryForm({ type = "contact" }) {
  const searchParams = useSearchParams();
  const piece = searchParams.get("piece");
  const isMtm = type === "made-to-measure";

  const initial = {
    name: "",
    email: "",
    phone: "",
    message: piece && isMtm ? `I'd like the ${piece.slice(0, 80)} made to my measurements.` : "",
    garmentType: "",
    color: "",
    measurements: "",
    occasionDate: "",
    company: "",
  };
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });
    try {
      const { data } = await axios.post("/api/inquiry", { ...form, type });
      setStatus({ state: "done", message: data.message });
      setForm({ ...initial, message: "" });
    } catch (error) {
      setStatus({ state: "error", message: error.response?.data?.message || "Please try again." });
    }
  };

  if (status.state === "done") {
    return (
      <div className="bg-white p-8 text-center" role="status">
        <p className="font-display text-3xl">Thank you</p>
        <p className="mt-3 text-sm text-ink/75">{status.message}</p>
        <button type="button" onClick={() => setStatus({ state: "idle", message: "" })} className="btn-outline mt-6">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-2 gap-5 bg-white p-6 md:p-8">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${type}-company`}>Company</label>
        <input id={`${type}-company`} tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} />
      </div>

      <div className="col-span-2 sm:col-span-1">
        <label htmlFor={`${type}-name`} className="label">Name</label>
        <input id={`${type}-name`} required autoComplete="name" value={form.name} onChange={set("name")} className="field" />
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label htmlFor={`${type}-email`} className="label">Email</label>
        <input id={`${type}-email`} type="email" required autoComplete="email" value={form.email} onChange={set("email")} className="field" />
      </div>
      <div className="col-span-2">
        <label htmlFor={`${type}-phone`} className="label">Phone or WhatsApp {isMtm ? "" : "(optional)"}</label>
        <input id={`${type}-phone`} type="tel" required={isMtm} autoComplete="tel" value={form.phone} onChange={set("phone")} className="field" />
      </div>

      {isMtm && (
        <>
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="garmentType" className="label">Garment</label>
            <select id="garmentType" required value={form.garmentType} onChange={set("garmentType")} className="field">
              <option value="">Choose one</option>
              {GARMENT_TYPES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="occasionDate" className="label">Needed by (optional)</label>
            <input id="occasionDate" type="date" value={form.occasionDate} onChange={set("occasionDate")} className="field" />
          </div>
          <div className="col-span-2">
            <label htmlFor="color" className="label">Fabric and colour</label>
            <input
              id="color"
              placeholder="e.g. Royal blue aso-oke with silver embroidery"
              value={form.color}
              onChange={set("color")}
              className="field"
            />
          </div>
          <div className="col-span-2">
            <label htmlFor="measurements" className="label">Measurements (optional)</label>
            <textarea
              id="measurements"
              rows={3}
              placeholder="Bust/chest, waist, hips, shoulder, sleeve and full length, in cm or inches. We can also take them with you on a call."
              value={form.measurements}
              onChange={set("measurements")}
              className="field resize-y"
            />
          </div>
        </>
      )}

      <div className="col-span-2">
        <label htmlFor={`${type}-message`} className="label">{isMtm ? "Tell us about the piece" : "Message"}</label>
        <textarea
          id={`${type}-message`}
          rows={5}
          required={!isMtm}
          value={form.message}
          onChange={set("message")}
          className="field resize-y"
        />
      </div>

      {status.state === "error" && (
        <p className="col-span-2 text-sm text-red-700" role="alert">{status.message}</p>
      )}

      <div className="col-span-2">
        <button type="submit" disabled={status.state === "loading"} className="btn-dark w-full sm:w-auto">
          {status.state === "loading" ? "Sending..." : isMtm ? "Send request" : "Send message"}
        </button>
      </div>
    </form>
  );
}
