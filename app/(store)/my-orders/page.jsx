"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { formatDate, formatPrice } from "@/lib/format";
import Loading from "@/components/Loading";
import OrderStatus from "@/components/OrderStatus";

export default function MyOrdersPage() {
  const { user, authHeaders } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data } = await axios.get("/api/order/list", await authHeaders());
        setOrders(data.orders);
      } catch (error) {
        toast.error(error.response?.data?.message || "We couldn't load your orders.");
      } finally {
        setLoading(false);
      }
    })();
  }, [user, authHeaders]);

  return (
    <div className="container-page pb-24 pt-10">
      <p className="eyebrow">Account</p>
      <h1 className="mt-2 text-4xl md:text-5xl">My orders</h1>

      {loading ? (
        <Loading label="Loading orders" />
      ) : orders.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-2xl">No orders yet</p>
          <Link href="/shop" className="btn-dark mt-6">Shop the collection</Link>
        </div>
      ) : (
        <ul className="mt-10 space-y-6">
          {orders.map((order) => (
            <li key={order._id} className="bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <p className="text-sm font-semibold tracking-wide">{order.orderNumber}</p>
                  <p className="mt-1 text-xs text-stone">Placed {formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatPrice(order.amount)}</p>
                  <p className="mt-1 text-xs text-stone">
                    {order.paymentMethod} · {order.isPaid ? "Paid" : "Unpaid"}
                  </p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-5 py-5">
                {order.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    {item.image && (
                      <span className="relative block aspect-[4/5] w-12 bg-sand">
                        <Image src={item.image} alt="" fill sizes="48px" className="object-cover object-top" />
                      </span>
                    )}
                    <span className="text-sm">
                      {item.name}
                      <span className="block text-xs text-stone">
                        {item.size && `Size ${item.size} · `}Qty {item.quantity}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <OrderStatus status={order.status} />
              <p className="mt-5 text-xs text-stone">
                Delivering to {order.address.fullName}, {order.address.street}, {order.address.city}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
