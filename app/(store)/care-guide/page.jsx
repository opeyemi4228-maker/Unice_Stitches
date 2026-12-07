import PageHero from "@/components/PageHero";
import Prose from "@/components/Prose";

export const metadata = { title: "Garment care", description: "How to look after aso-oke, lace, satin and cotton pieces." };

export default function CareGuidePage() {
  return (
    <>
      <PageHero eyebrow="Help" title="Garment care" intro="A little care keeps hand-finished pieces looking new for years." />
      <Prose>
        <h2>Aso-oke</h2>
        <ul>
          <li>Dry clean only. Water can loosen the weave and dull metallic threads.</li>
          <li>Store flat or rolled, never folded along the same line for long periods.</li>
          <li>Keep gele and fila in their shape with acid-free tissue.</li>
        </ul>
        <h2>Lace and beaded pieces</h2>
        <ul>
          <li>Dry clean, and point out any beading or stonework to your cleaner.</li>
          <li>Hang on padded hangers inside a breathable cotton garment bag.</li>
          <li>Steam from the reverse side. Do not press an iron directly on beads.</li>
        </ul>
        <h2>Satin, crepe and velvet</h2>
        <ul>
          <li>Dry clean. Steam rather than iron to lift creases.</li>
          <li>Velvet should hang freely so the pile is not crushed.</li>
        </ul>
        <h2>Atiku, ankara and cotton</h2>
        <ul>
          <li>Hand wash or machine wash cold on a gentle cycle, inside out.</li>
          <li>Dry in the shade to protect the colour.</li>
          <li>Iron on the reverse while slightly damp.</li>
        </ul>
        <p>Not sure about a particular piece? Check the care note on its product page or contact us.</p>
      </Prose>
    </>
  );
}
