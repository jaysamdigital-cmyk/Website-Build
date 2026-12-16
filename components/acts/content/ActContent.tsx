import Image from "next/image";
import { content } from "@/content/copy";
import { reel } from "@/content/reel";

/* Act 3: warm cinematic film reel. The signal winds into a film-strip spiral behind it.
   Phones and reduced motion: a native swipe carousel with scroll snap. Wide screens: the reel pins and travels sideways. */
export function ActContent() {
  return (
    <section id="content" className="act act-content content" aria-labelledby="content-title" data-act="03" data-act-name="Content" data-theme="dark" data-field="" data-form="9">
      <div className="wrap">
        <p className="label" style={{ color: "var(--accent)" }}>{content.service}</p>
        <h2 id="content-title" style={{ marginTop: 16 }} data-reveal="lines">{content.title}</h2>
        <p className="content-sub" data-reveal="up">{content.sub}</p>
        <p className="content-body muted" data-reveal="up">{content.body}</p>
      </div>

      <div className="reel" role="region" aria-label={content.reelLabel} data-hscroll="">
        <ol className="reel-track" style={{ listStyle: "none", margin: 0 }} tabIndex={0}>
          {reel.map((f, i) => (
            <li key={f.id}>
              <figure className="frame" data-ratio={f.ratio}>
                <div className="frame-media">
                  {f.video ? (
                    // decorative, muted, plays only in view (Phase 3); poster until then
                    <video aria-hidden="true" muted loop playsInline preload="none" data-autoplay="" poster={f.poster} width={f.width} height={f.height}>
                      <source src={f.video.webm} type="video/webm" />
                      <source src={f.video.mp4} type="video/mp4" />
                    </video>
                  ) : (
                    <Image src={f.poster} alt={f.alt} width={f.width} height={f.height} sizes="(min-width: 768px) 720px, 80vw" />
                  )}
                </div>
                <figcaption><span>{f.title}</span><span>{String(i + 1).padStart(2, "0")} / {String(reel.length).padStart(2, "0")}</span></figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap">
        <p className="muted label reel-foot">{content.reelCredit}</p>
        <div className="content-cols" data-reveal="up">
          <div />
          <div>
            <h3 className="get-title" style={{ color: "var(--accent)" }}>{content.getTitle}</h3>
            <ul className="get-list">{content.get.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
