import Assessment from "../components/Assessment";

const REPO = "https://github.com/shashvat-singham/traitprint";

export default function Page() {
  return (
    <main className="wrap">
      <header className="masthead no-print">
        <div className="eyebrow">a real instrument · scored properly · answers never leave your browser</div>
        <h1>Five minutes. Five traits. A report you can actually use.</h1>
        <p className="lede">
          Most online personality tests are ad-funnels wrapped around made-up questions. TraitPrint
          is the opposite: the public-domain IPIP Big-Five markers — the open instrument behind a
          large share of published personality research — scored with proper reverse keying, and
          written up the way a coach or consulting team would: strengths, watch-outs, and how you
          tend to operate at work.
        </p>
        <p className="lede">
          It runs entirely in your browser. No account, no email gate, no answers sent anywhere —
          which is exactly what you want from a tool that asks fifty personal questions. At the end:
          trait bars, a written profile, a familiar four-letter style code, and a print-ready one-pager
          for a team offsite or a 1:1.
        </p>
        <div className="masthead-links">
          <a href={REPO}>source ↗</a>
          <a href={`${REPO}/blob/main/engine/instrument.ts`}>the instrument ↗</a>
          <a href={`${REPO}/blob/main/engine/instrument.test.ts`}>scoring tests ↗</a>
          <a href="https://ipip.ori.org/">IPIP ↗</a>
        </div>
      </header>

      <section>
        <Assessment />
      </section>

      <section className="no-print">
        <h2>Why this one can be taken seriously</h2>
        <div className="panel">
          <div className="panel-body">
            <table>
              <tbody>
                {[
                  [
                    "A real, open instrument",
                    "The fifty statements are Goldberg's IPIP Big-Five Factor Markers — public domain, used in thousands of studies. The Big Five is the trait model with actual scientific standing; the familiar four-letter code is derived from it and labelled as the shorthand it is."
                  ],
                  [
                    "Scored like the literature scores it",
                    "Half the items are reverse-keyed and handled as such; each trait is ten items summed and scaled. The scoring engine is unit-tested — including that agreeing with everything does not max your scores, which is the mistake naive quiz sites make."
                  ],
                  [
                    "Private by construction, not by promise",
                    "There is no server to trust. Answers live in this tab (progress autosaves to your own browser), the report renders locally, and printing produces the only copy that ever exists outside it."
                  ],
                  [
                    "Honest about what it is not",
                    "Bands are relative to the scale midpoint, not population norms. It is a reflection and team-conversation tool — not a clinical assessment, and not something to filter candidates with; personality tests used that way are both ethically and legally fraught, and the report says so on its face."
                  ]
                ].map(([title, body]) => (
                  <tr key={title}>
                    <td style={{width: 280, textAlign: "left", verticalAlign: "top", color: "var(--accent)"}}>{title}</td>
                    <td style={{textAlign: "left", color: "var(--muted)", paddingLeft: 18, lineHeight: 1.6}}>{body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="no-print">
        <span>Shashvat Singham · IPIP Big-Five markers (Goldberg, 1992), public domain</span>
        <span>
          <a href={REPO}>github.com/shashvat-singham/traitprint</a>
        </span>
      </footer>
    </main>
  );
}
