"use client";
import { Minus, Plus } from "lucide-react";

export default function QuantityStepper({ value, onChange, min = 1, max = 20 }) {
  return (
    <div className="inline-flex items-center border border-ink/20">
      <button
        type="button"
        className="p-2 disabled:opacity-30"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={12} />
      </button>
      <span className="w-7 text-center text-xs tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="p-2 disabled:opacity-30"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}
