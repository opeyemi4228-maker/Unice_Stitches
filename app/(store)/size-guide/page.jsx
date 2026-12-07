import PageHero from "@/components/PageHero";
import SizeFinder from "@/components/SizeFinder";
import { SIZE_CHARTS } from "@/lib/sizes";

export const metadata = { title: "Size guide", description: "Size charts for women, men and kids, with a size finder." };

const HOW_TO = [
  { name: "Bust / chest", text: "Around the fullest part, keeping the tape level under your arms." },
  { name: "Waist", text: "Around your natural waist, the narrowest part of your torso." },
  { name: "Hip", text: "Around the fullest part of your hips, feet together." },
  { name: "Height (kids)", text: "Standing straight against a wall, without shoes." },
];

const range = ([a, b]) => `${a}–${b}`;
const toIn = ([a, b]) => `${Math.round(a / 2.54)}–${Math.round(b / 2.54)}`;

export default function SizeGuidePage() {
  return (
    <>
      <PageHero eyebrow="Help" title="Size guide" intro="Our pieces are cut to the measurements below. Measure over light clothing with a soft tape." />
      <div className="container-page grid gap-12 pb-24 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-14">
          {Object.entries(SIZE_CHARTS).map(([key, chart]) => (
            <section key={key}>
              <h2 className="text-3xl">{chart.label}</h2>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <caption className="sr-only">{chart.label} sizes in centimetres and inches</caption>
                  <thead>
                    <tr className="border-b border-ink">
                      <th scope="col" className="py-3 pr-4 text-[11px] font-semibold uppercase tracking-label">Size</th>
                      {chart.columns.map((c) => (
                        <th key={c} scope="col" className="py-3 pr-4 text-[11px] font-semibold uppercase tracking-label">
                          {c} <span className="font-normal normal-case tracking-normal text-stone">cm / in</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.rows.map((row) => (
                      <tr key={row.size} className="border-b border-ink/10">
                        <th scope="row" className="py-3 pr-4 font-semibold">{row.size}</th>
                        {chart.columns.map((c) => (
                          <td key={c} className="py-3 pr-4 tabular-nums">
                            {range(row[c])} <span className="text-stone">/ {toIn(row[c])}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>

        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
          <SizeFinder />
          <div>
            <h2 className="text-2xl">How to measure</h2>
            <dl className="mt-4 space-y-4 text-sm">
              {HOW_TO.map((m) => (
                <div key={m.name}>
                  <dt className="font-semibold">{m.name}</dt>
                  <dd className="mt-1 text-ink/70">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
