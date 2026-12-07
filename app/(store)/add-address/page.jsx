import { Suspense } from "react";
import AddressForm from "@/components/forms/AddressForm";

export const metadata = { title: "Delivery address", robots: { index: false } };

export default function AddAddressPage() {
  return (
    <div className="container-page pb-24 pt-10">
      <p className="eyebrow">Checkout</p>
      <h1 className="mb-10 mt-2 text-4xl md:text-5xl">Delivery address</h1>
      <Suspense>
        <AddressForm />
      </Suspense>
    </div>
  );
}
