"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { formatDate } from "@/lib/format";
import Loading from "@/components/Loading";

const STATUSES = ["New", "In Progress", "Closed"];

export default function RequestsPage() {
  const { authHeaders } = useAppContext();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showClosed, setShowClosed] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get("/api/inquiry", await authHeaders());
        setItems(data.inquiries);
      } catch (error) {
        toast.error(error.response?.data?.message || "Couldn't load requests.");
      } finally {
        setLoading(false);
      }
    })();
  }, [authHeaders]);

  const setStatus = async (id, status) => {
    try {
      await axios.patch("/api/inquiry", { id, status }, await authHeaders());
      setItems((cur) => cur.map((i) => (i._id === id ? { ...i, status } : i)));
    } catch (error) {
      toast.error(error.response?.data?.message || "Couldn't update.");
    }
  };

  if (loading) return <Loading />;
  const visible = items.filter((i) => showClosed || i.status !== "Closed");

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl">Requests</h1>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={showClosed} onChange={(e) => setShowClosed(e.target.checked)} className="accent-ink" />
          Show closed
        </label>
      </div>
      {visible.length === 0 ? (
        <p className="bg-white p-8 text-sm text-stone">No open requests.</p>
      ) : (
        <ul className="space-y-4">
          {visible.map((r) => (
            <li key={r._id} className="bg-white p-5 text-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className={`mr-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-label ${r.type === "made-to-measure" ? "bg-gold text-white" : "bg-sand"}`}>
                    {r.type === "made-to-measure" ? "Made to measure" : "Message"}
                  </span>
                  <span className="text-xs text-stone">{formatDate(r.createdAt)}</span>
                  <p className="mt-2 font-medium">{r.name}</p>
                  <p className="text-ink/75">
                    <a href={`mailto:${r.email}`} className="link-underline">{r.email}</a>
                    {r.phone && (
                      <>
                        {" · "}
                        <a href={`tel:${r.phone}`} className="link-underline">{r.phone}</a>
                      </>
                    )}
                  </p>
                </div>
                <select value={r.status} onChange={(e) => setStatus(r._id, e.target.value)} aria-label="Request status" className="field w-36 py-2">
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-ink/80 sm:grid-cols-[auto_1fr]">
                {r.garmentType && (<><dt className="text-stone">Garment</dt><dd>{r.garmentType}</dd></>)}
                {r.color && (<><dt className="text-stone">Fabric / colour</dt><dd>{r.color}</dd></>)}
                {r.occasionDate && (<><dt className="text-stone">Needed by</dt><dd>{r.occasionDate}</dd></>)}
                {r.measurements && (<><dt className="text-stone">Measurements</dt><dd className="whitespace-pre-line">{r.measurements}</dd></>)}
                {r.message && (<><dt className="text-stone">Message</dt><dd className="whitespace-pre-line">{r.message}</dd></>)}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
