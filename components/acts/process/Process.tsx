import { howWeWork as process } from "@/content/copy";

/* Act 6: the breath before the call to action. A double helix of light turns behind the steps. */
export function Process() {
  return (
    <section id="process" className="act act-process process" aria-labelledby="process-title" data-act="06" data-act-name="Process" data-theme="light" data-field="" data-form="12">
      <div className="wrap" style={{ maxWidth: 900 }}>
        <h2 id="process-title" data-reveal="lines">{process.title}</h2>
        <div className="steps-wrap" data-steps="">
          <span className="steps-line" aria-hidden="true" />
          <ol className="steps">
            {process.steps.map((s) => (
              <li key={s.name}><h3>{s.name}</h3><p>{s.line}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
