import { brand } from "@/content/copy";
import { Mark } from "@/components/ui/Logo";

const CELL_COLOURS = ["cell-red", "cell-ink", "cell-cobalt", "cell-bone"];

/* Act 1: bold brutalist. Hard grid with visible lines, condensed type that fills the width. */
export function ActBrand() {
  return (
    <section id="brand" className="act act-brand brand" aria-labelledby="brand-title">
      <div className="brand-grid-lines" aria-hidden="true"><div>{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div></div>
      <div className="wrap" style={{ position: "relative" }}>
        <h2 id="brand-title" className="brand-service">{brand.service}</h2>
        <ul className="brand-words" aria-label={brand.words.join(" ")}>
          {brand.words.map((w) => <li key={w}>{w}</li>)}
        </ul>
        <p className="brand-line">{brand.line}</p>
        <div className="brand-cols">
          <p className="brand-body">{brand.body}</p>
          <div>
            <h3 className="get-title">{brand.getTitle}</h3>
            <ul className="get-list">{brand.get.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
        <ul className="applied" aria-label="The mark applied">
          {brand.applied.map((a, i) => (
            <li key={a} className={`applied-cell ${CELL_COLOURS[i]}`}>
              <Mark />
              <span className="label">{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
