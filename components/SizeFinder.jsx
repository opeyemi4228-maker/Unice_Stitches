"use client";
import { useState } from "react";
import Link from "next/link";
import { SIZE_CHARTS, recommendSize } from "@/lib/sizes";

const CM_PER_IN = 2.54;

export default function SizeFinder() {
  const [chart, setChart] = useState("women");
  const [unit, setUnit] = useState("cm");
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);

  const columns = SIZE_CHARTS[chart].columns;

  const onSubmit = (e) => {
    e.preventDefault();
    const cm = Object.fromEntries(
      columns.map((c) => [c, unit === "in" ? Number(values[c] || 0) * CM_PER_IN : Number(values[c] || 0)])
    );
    setResult(recommendSize(chart, cm));
  };

  return (
    <form onSubmit={onSubmit} className="bg-white p-6 md:p-8">
      <h2 className="text-3xl">Find your size</h2>
      <p className="mt-2 text-sm text-ink/70">Enter your body measurements, not the measurements of a garment.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {Object.entries(SIZE_CHARTS).map(([key, c]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setChart(key);
              setValues({});
              setResult(null);
            }}
            aria-pressed={chart === key}
            className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-label ${
              chart === key ? "bg-ink text-ivory" : "border border-ink/20"
            }`}
          >
            {c.label}
          </button>
        ))}
        <div className="ml-auto flex border border-ink/20">
          {["cm", "in"].map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              aria-pressed={unit === u}
              className={`px-3 py-2 text-xs ${unit === u ? "bg-ink text-ivory" : ""}`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {columns.map((c) => (
          <div key={c}>
            <label htmlFor={`m-${c}`} className="label">
              {c} ({unit})
            </label>
            <input
              id={`m-${c}`}
              type="number"
              inputMode="decimal"
              min="0"
              step="0.5"
              value={values[c] || ""}
              onChange={(e) => setValues({ ...values, [c]: e.target.value })}
              className="field"
            />
          </div>
        ))}
      </div>

      <button type="submit" className="btn-dark mt-6">Show my size</button>

      {result && (
        <div className="mt-6 border-t border-ink/10 pt-6" aria-live="polite">
          {result.size ? (
            <>
              <p className="eyebrow">Recommended size</p>
              <p className="mt-1 font-display text-5xl">{result.size}</p>
              <p className="mt-2 text-sm text-ink/70">
                Between two sizes? Choose the larger, or{" "}
                <Link href="/made-to-measure" className="link-underline">have it made to measure</Link>.
              </p>
            </>
          ) : (
            <p className="text-sm">
              Your measurements are outside our standard sizes. We would love to{" "}
              <Link href="/made-to-measure" className="link-underline">make your piece to measure</Link>.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
