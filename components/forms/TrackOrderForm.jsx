"use client";
import { useState } from "react";
import axios from "axios";
import { formatDate, formatPrice } from "@/lib/format";
import OrderStatus from "@/components/OrderStatus";

export default function TrackOrderForm() {
  const [form, setForm] = useState({ orderNumber: "", email: "" });
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const { data } = await axios.post("/api/order/track", form);
      setOrder(data.order);
    } catch (err) {
      setError(err.response?.data?.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label htmlFor="orderNumber" className="label">Order number</label>
          <input
            id="orderNumber"
            required
            placeholder="US-XXXXXXX"
            value={form.orderNumber}
            onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
            className="field uppercase"
          />
        </div>
        <div>
          <label htmlFor="track-email" className="label">Email used at checkout</label>
          <input
            id="track-email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="field"
          />
        </div>
        <button type="submit" disabled={loading} className="btn-dark">
          {loading ? "Checking..." : "Track"}
        </button>
      </form>

      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}

      {order && (
        <div className="bg-white p-6 md:p-8" aria-live="polite">
          <div className="flex flex-wrap justify-between gap-4">
            <div>
              <p className="text-sm font-semibold tracking-wide">{order.orderNumber}</p>
              <p className="mt-1 text-xs text-stone">
                Placed {formatDate(order.createdAt)} · Last update {formatDate(order.updatedAt)}
              </p>
            </div>
            <p className="text-sm font-semibold">{formatPrice(order.amount)}</p>
          </div>
          <p className="mt-6 font-display text-3xl">{order.status}</p>
          <div className="mt-5">
            <OrderStatus status={order.status} />
          </div>
          <ul className="mt-6 space-y-1 text-sm text-ink/75">
            {order.items.map((item, i) => (
              <li key={i}>
                {item.name}
                {item.size && `, size ${item.size}`} × {item.quantity}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
