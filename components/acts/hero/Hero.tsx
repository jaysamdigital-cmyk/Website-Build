import { hero } from "@/content/copy";

/* Act 0. The headline is real HTML and the LCP element. The WebGL scene (Phase 2) fades in behind it;
   until then .hero-poster is the static poster. */
export function Hero() {
  return (
    <section className="act act-hero hero" aria-labelledby="hero-title">
      <div className="hero-poster" aria-hidden="true" />
      <div className="wrap hero-inner">
        <h1 id="hero-title">
          <span className="line">{hero.line1}</span>{" "}
          <span className="line line2">{hero.line2}</span>
        </h1>
        <p className="hero-intro">{hero.intro}</p>
        <a className="scroll-cue" href="#services">{hero.scrollCue}</a>
      </div>
    </section>
  );
}
