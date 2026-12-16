import Image from "next/image";
import { content } from "@/content/copy";
import { reel } from "@/content/reel";

/* Act 3: warm cinematic film reel. Static version is a native swipe carousel with scroll snap.
   Phase 3 pins it and moves the track sideways on desktop. */
export function ActContent() {
  return (
    <section id="content" className="act act-content content" aria-labelledby="content-title">
      <div className="wrap">
        <p className="label" style={{ color: "var(--accent)" }}>{content.service}</p>
        <h2 id="content-title" style={{ marginTop: 16 }}>{content.title}</h2>
        <p className="content-sub">{content.sub}</p>
        <p className="content-body muted">{content.body}</p>
      </div>

      <div className="reel" role="region" aria-label={content.reelLabel}>
        <ol className="reel-track" style={{ listStyle: "none", margin: 0 }} tabIndex={0}>
          {reel.map((f, i) => (
            <li key={f.id}>
              <figure className="frame" data-ratio={f.ratio}>
                <div className="frame-media">
                  {f.video ? (
                    // decorative, muted, plays only in view (Phase 3); poster until then
                    <video aria-hidden="true" muted loop playsInline preload="none" poster={f.poster} width={f.width} height={f.height}>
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
        <div className="content-cols">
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
