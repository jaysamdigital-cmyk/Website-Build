import { web } from "@/content/copy";

/* Act 4: soft and dreamy. The signal draws a browser in pastel light; glass cards drift with the cursor. */
export function ActWeb() {
  return (
    <section id="web" className="act act-web web" aria-labelledby="web-title" data-act="04" data-act-name="Web" data-theme="light" data-field="" data-form="10">
      <div className="wrap">
        <p className="label">{web.service}</p>
        <h2 id="web-title" style={{ marginTop: 16 }} data-reveal="lines">{web.title}</h2>
        <p className="web-sub" data-reveal="up">{web.sub}</p>
        <p className="web-body" data-reveal="up">{web.body}</p>

        <div className="web-stage" data-reveal="tilt">
          <div className="glass browser" aria-hidden="true" data-float="1">
            <div className="browser-bar"><i /><i /><i /><span>yourbrand.co.uk</span></div>
            <div className="browser-body">
              <div className="mock-hero">Your brand, at home.</div>
              <div className="mock-row"><div /><div /><div /></div>
            </div>
          </div>
          <figure className="glass search" style={{ margin: 0 }} data-float="2">
            <div className="search-q"><span>{web.searchQuery}</span><span className="placeholder-flag" style={{ padding: "4px 8px" }}>{web.searchLabel}</span></div>
            <ol>
              <li className="you">{web.searchYou}</li>
              {web.searchResults.map((r) => <li key={r}>{r}</li>)}
            </ol>
            <figcaption className="sr-only">An illustration of a search results page with your brand in first place. Not a real result.</figcaption>
          </figure>
        </div>

        <div className="web-cols" data-reveal="up">
          <div />
          <div>
            <h3 className="get-title">{web.getTitle}</h3>
            <ul className="get-list">{web.get.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
