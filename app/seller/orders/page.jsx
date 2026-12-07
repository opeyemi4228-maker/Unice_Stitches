"use client";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { formatDate, formatPrice } from "@/lib/format";
import { ORDER_STATUSES } from "@/config/site";
import Loading from "@/components/Loading";

export default function SellerOrdersPage() {
  const { authHeaders } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Open");

  const load = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/order/seller", await authHeaders());
      setOrders(data.orders);
    } catch (error) {
      toast.error(error.response?.data?.message || "Couldn't load orders.");
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    load();
  }, [load]);

  const update = async (id, body) => {
    try {
      const { data } = await axios.patch(`/api/order/${id}`, body, await authHeaders());
      setOrders((cur) => cur.map((o) => (o._id === id ? data.order : o)));
      toast.success("Order updated.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Couldn't update.");
    }
  };

  if (loading) return <Loading />;

  const visible = orders.filter((o) =>
    filter === "All" ? true : filter === "Open" ? !["Delivered", "Cancelled"].includes(o.status) : o.status === filter
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl">Orders</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter orders" className="field w-auto py-2">
          <option>Open</option>
          <option>All</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="bg-white p-8 text-sm text-stone">No orders to show.</p>
      ) : (
        <ul className="space-y-4">
          {visible.map((o) => (
            <li key={o._id} className="grid gap-6 bg-white p-5 text-sm md:grid-cols-[1.4fr_1fr_auto]">
              <div>
                <p className="font-semibold tracking-wide">{o.orderNumber}</p>
                <p className="text-xs text-stone">{formatDate(o.createdAt)}</p>
                <ul className="mt-3 space-y-1">
                  {o.items.map((it, i) => (
                    <li key={i}>
                      {it.name}
                      {it.size && <span className="text-stone">, size {it.size}</span>} × {it.quantity}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-ink/80">
                <p className="font-medium text-ink">{o.address?.fullName}</p>
                <p>{o.address?.street}</p>
                <p>
                  {o.address?.city}, {o.address?.state} {o.address?.postalCode}
                </p>
                <p>{o.address?.country}</p>
                <a href={`tel:${o.address?.phoneNumber}`} className="link-underline">{o.address?.phoneNumber}</a>
                <p className="mt-1">
                  <a href={`mailto:${o.email}`} className="link-underline">{o.email}</a>
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <p className="text-base font-semibold">{formatPrice(o.amount)}</p>
                <select
                  value={o.status}
                  onChange={(e) => update(o._id, { status: e.target.value })}
                  aria-label={`Status for ${o.orderNumber}`}
                  className="field w-44 py-2"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={o.isPaid}
                    onChange={(e) => update(o._id, { isPaid: e.target.checked })}
                    className="accent-ink"
                  />
                  Paid ({o.paymentMethod})
                </label>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
