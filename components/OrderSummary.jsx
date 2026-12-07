"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";
import { SignInButton } from "@clerk/nextjs";
import { useAppContext } from "@/context/AppContext";
import { formatPrice } from "@/lib/format";
import { site } from "@/config/site";

export default function OrderSummary() {
  const { user, authHeaders, cartLines, cartCount, cartAmount, clearCart, router } = useAppContext();
  const [addresses, setAddresses] = useState([]);
  const [addressId, setAddressId] = useState("");
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      setLoadingAddresses(true);
      try {
        const { data } = await axios.get("/api/address", await authHeaders());
        if (!cancelled && data.success) {
          setAddresses(data.addresses);
          setAddressId((current) => current || data.addresses[0]?._id || "");
        }
      } catch {
        if (!cancelled) toast.error("We couldn't load your addresses.");
      } finally {
        if (!cancelled) setLoadingAddresses(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, authHeaders]);

  const shipping = site.shippingFee;
  const total = cartAmount + shipping;

  const placeOrder = async () => {
    if (!addressId) return toast.error("Add a delivery address first.");
    setPlacing(true);
    try {
      const items = Object.fromEntries(cartLines.map((l) => [l.key, l.quantity]));
      const { data } = await axios.post("/api/order/create", { addressId, items }, await authHeaders());
      clearCart();
      router.push(`/order-placed?order=${encodeURIComponent(data.orderNumber)}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "We couldn't place your order. Please try again.");
      setPlacing(false);
    }
  };

  return (
    <aside className="h-fit w-full bg-white p-6 md:p-8 lg:sticky lg:top-28 lg:w-96">
      <h2 className="text-2xl">Order summary</h2>

      <dl className="mt-6 space-y-3 border-b border-ink/10 pb-6 text-sm">
        <div className="flex justify-between">
          <dt>Items ({cartCount})</dt>
          <dd>{formatPrice(cartAmount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
      </dl>
      <div className="flex justify-between py-5 text-base font-semibold">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      {!user ? (
        <div className="space-y-3">
          <SignInButton mode="modal">
            <button type="button" className="btn-dark w-full">Sign in to check out</button>
          </SignInButton>
          <p className="text-center text-xs text-stone">Your bag will be saved to your account.</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <p className="label">Deliver to</p>
            {loadingAddresses ? (
              <p className="text-sm text-stone">Loading addresses...</p>
            ) : addresses.length === 0 ? (
              <Link href="/add-address?next=/cart" className="btn-outline w-full">Add a delivery address</Link>
            ) : (
              <div className="space-y-2">
                {addresses.map((a) => (
                  <label
                    key={a._id}
                    className={`flex cursor-pointer gap-3 border p-3 text-sm ${
                      addressId === a._id ? "border-ink" : "border-ink/15"
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value={a._id}
                      checked={addressId === a._id}
                      onChange={() => setAddressId(a._id)}
                      className="mt-1 accent-ink"
                    />
                    <span className="leading-snug">
                      <span className="font-medium">{a.fullName}</span>
                      <br />
                      <span className="text-ink/70">
                        {a.street}, {a.city}, {a.state} {a.postalCode}, {a.country}
                      </span>
                    </span>
                  </label>
                ))}
                <Link href="/add-address?next=/cart" className="inline-block pt-1 text-xs link-underline">
                  Add another address
                </Link>
              </div>
            )}
          </div>

          <div className="bg-ivory p-3 text-xs leading-relaxed text-ink/75">
            <span className="font-semibold text-ink">Payment:</span> pay on delivery. We will call to confirm your
            order and measurements before it is dispatched.
          </div>

          <button
            type="button"
            onClick={placeOrder}
            disabled={placing || cartLines.length === 0 || !addressId}
            className="btn-dark w-full"
          >
            {placing ? "Placing order..." : "Place order"}
          </button>
        </div>
      )}
    </aside>
  );
}
