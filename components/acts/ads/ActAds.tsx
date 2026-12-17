import Image from "next/image";
import { ads } from "@/content/copy";
import { LiquidScene } from "@/components/three/LiquidScene";

const fmt = (n: number) => n.toLocaleString("en-GB");
const FEED = [
  { src: "/media/phillips/profile.jpg", alt: "A glossy blue character in profile on a magenta background" },
  { src: "/media/phillips/kingz.jpg", alt: "A statue with crossed-out eyes behind bold yellow KINGZ lettering" },
  { src: "/media/phillips/hand.jpg", alt: "A robotic hand outlined in green neon" },
];
const WALL = ["matrix", "nightwire", "optical", "scan", "kingz-glitch", "ascii"];
const WALL_ALT: Record<string, string> = {
  matrix: "A figure in a green digital corridor", nightwire: "A city seen through a drone interface",
  optical: "A road from above with a tracking overlay", scan: "Rooftops scanned from above",
  "kingz-glitch": "Glitched red and green lettering", ascii: "A car built from green pixel blocks",
};

/* Act 2: retro neon tech. A dark control room: feed, dashboard, creative wall.
   Behind it the hero's liquid rises as a pearl mass, drips, and reaches for the cursor (LiquidScene);
   the particle field steps aside while it is on screen. Panels swing in and lean toward the cursor. */
export function ActAds() {
  return (
    <section id="ads" className="act act-ads ads" aria-labelledby="ads-title" data-act="02" data-act-name="Paid social and ads" data-theme="dark" data-field="" data-form="8" data-scene="liquid">
      <LiquidScene />
      <div className="ads-floor" aria-hidden="true" />
      <div className="wrap">
        <div className="ads-head">
          <p className="label" style={{ color: "var(--accent)" }}>{ads.service}</p>
          <h2 id="ads-title" style={{ marginTop: 16 }} data-reveal="lines">{ads.title}</h2>
          <p className="ads-sub" data-reveal="up">{ads.sub}</p>
          <p className="ads-body muted" data-reveal="up">{ads.body}</p>
        </div>

        <div className="room" data-reveal="tilt">
          <div className="panel" data-tilt="">
            <h3 className="panel-title"><span>{ads.feedTitle}</span><span aria-hidden="true">REC</span></h3>
            <ul className="feed" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {ads.platforms.map((p, i) => (
                <li key={p} className="ad-card">
                  <Image src={FEED[i].src} alt={FEED[i].alt} width={1600} height={911} sizes="(min-width: 1024px) 30vw, 90vw" />
                  <span className="stamp">{ads.approved}</span>
                  <span className="ad-card-meta"><span>{p}</span><span className="muted">Ad {i + 1}</span></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel" data-tilt="">
            <h3 className="panel-title"><span>{ads.dashTitle}</span><span className="example-flag">{ads.exampleLabel}</span></h3>
            <dl className="counters">
              {ads.counters.map((c) => (
                <div key={c.label} className="counter">
                  <dt>{c.label}</dt>
                  <dd>{c.prefix}<span data-count={c.value}>{fmt(c.value)}</span>{c.suffix}</dd>
                </div>
              ))}
            </dl>
            <svg className="chart" viewBox="0 0 400 160" role="img" aria-label="Example chart: a line that climbs over twelve weeks">
              <path d="M0 140H400M0 100H400M0 60H400M0 20H400" stroke="rgba(230,255,251,.12)" />
              <path className="chart-line" data-draw="" d="M0 138 L36 130 L72 132 L108 118 L144 112 L180 96 L216 100 L252 78 L288 70 L324 52 L360 40 L400 22" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
            </svg>
            <p className="label muted" style={{ marginTop: 12 }}>{ads.exampleNote}</p>
          </div>

          <div className="panel" data-tilt="">
            <h3 className="panel-title"><span>{ads.wallTitle}</span></h3>
            <ul className="wall" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {WALL.map((w) => (
                <li key={w}><Image src={`/media/phillips/${w}.jpg`} alt={WALL_ALT[w]} width={400} height={400} sizes="(min-width: 1024px) 12vw, 45vw" /></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ads-cols" data-reveal="up">
          <p className="muted credit">Creative shown is motion and 3D work by Phillips Digital, used as examples.</p>
          <div>
            <h3 className="get-title" style={{ color: "var(--accent)" }}>{ads.getTitle}</h3>
            <ul className="get-list">{ads.get.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
