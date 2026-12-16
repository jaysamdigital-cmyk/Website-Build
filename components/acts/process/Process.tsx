import { howWeWork as process } from "@/content/copy";

/* Act 6: bone and ink. The breath before the call to action. */
export function Process() {
  return (
    <section id="process" className="act act-process process" aria-labelledby="process-title">
      <div className="wrap" style={{ maxWidth: 900 }}>
        <h2 id="process-title">{process.title}</h2>
        <ol className="steps">
          {process.steps.map((s) => (
            <li key={s.name}><h3>{s.name}</h3><p>{s.line}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
