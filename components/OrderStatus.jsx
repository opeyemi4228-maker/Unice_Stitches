const STEPS = ["Order Placed", "Confirmed", "In Production", "Shipped", "Delivered"];

export default function OrderStatus({ status }) {
  if (status === "Cancelled") {
    return <p className="text-sm font-medium text-red-700">This order was cancelled.</p>;
  }
  const current = STEPS.indexOf(status);
  return (
    <ol className="grid grid-cols-5 gap-1" aria-label={`Order status: ${status}`}>
      {STEPS.map((step, i) => (
        <li key={step} className="text-center">
          <span className={`block h-1 ${i <= current ? "bg-ink" : "bg-ink/15"}`} />
          <span className={`mt-2 block text-[10px] uppercase tracking-wide ${i <= current ? "text-ink" : "text-stone"}`}>
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
