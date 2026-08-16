"use client";

/**
 * The whole assessment: fifty items, ten per page, answered on a five-point
 * scale — then a consulting-style report with trait bars, narratives, a
 * familiar four-letter style code, and a print button that produces a clean
 * one-pager. Progress autosaves locally; answers never leave the browser.
 */
import {useCallback, useEffect, useMemo, useState} from "react";
import {ITEMS, SCALE, TRAITS, score, type Result, type Trait} from "../engine/instrument";
import {narrative, headline} from "../engine/report";

const PAGE_SIZE = 10;
const STORAGE_KEY = "traitprint-progress-v1";

const TRAIT_ORDER: Trait[] = ["O", "C", "E", "A", "N"];
const TRAIT_COLORS: Record<Trait, string> = {
  O: "#8b93f8",
  C: "#5fd0a0",
  E: "#f0b45f",
  A: "#f2777a",
  N: "#a78bfa"
};

/* Items are presented shuffled (deterministically) so consecutive questions
   don't telegraph which trait they probe — but scoring uses original order. */
const PRESENTATION: number[] = (() => {
  const idx = ITEMS.map((_, i) => i);
  let seed = 1234567;
  for (let i = idx.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
})();

export default function Assessment() {
  const [responses, setResponses] = useState<(number | null)[]>(() => Array(ITEMS.length).fill(null));
  const [page, setPage] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [started, setStarted] = useState(false);

  // Resume where the visitor left off — locally, like everything else here.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {responses: (number | null)[]; page: number};
        if (Array.isArray(parsed.responses) && parsed.responses.length === ITEMS.length) {
          setResponses(parsed.responses);
          setPage(parsed.page ?? 0);
          if (parsed.responses.some(r => r !== null)) setStarted(true);
        }
      }
    } catch {
      /* fresh start */
    }
  }, []);

  const save = useCallback((next: (number | null)[], nextPage: number) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({responses: next, page: nextPage}));
    } catch {
      /* storage unavailable — the test still works, it just won't resume */
    }
  }, []);

  const answered = useMemo(() => responses.filter(r => r !== null).length, [responses]);
  const pages = Math.ceil(ITEMS.length / PAGE_SIZE);
  const pageIdx = PRESENTATION.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const pageDone = pageIdx.every(i => responses[i] !== null);

  const answer = (itemIndex: number, value: number) => {
    const next = [...responses];
    next[itemIndex] = value;
    setResponses(next);
    save(next, page);
  };

  const finish = () => {
    setResult(score(responses.map(r => r as number)));
    window.scrollTo({top: 0, behavior: "smooth"});
  };

  const restart = () => {
    setResponses(Array(ITEMS.length).fill(null));
    setPage(0);
    setResult(null);
    setStarted(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* fine */
    }
  };

  /* ------------------------------------------------------------- report */
  if (result) {
    const byTrait = (t: Trait) => result.scores.find(s => s.trait === t)!;
    return (
      <div className="report">
        <div className="panel print-clean">
          <div className="panel-head no-print">
            <span className="panel-title">your work-style report</span>
            <span className="row" style={{gap: 8}}>
              <button className="tiny" onClick={() => window.print()}>print / save as PDF</button>
              <button className="tiny" onClick={restart}>retake</button>
            </span>
          </div>
          <div className="panel-body">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap"}}>
              <div>
                <div className="eyebrow" style={{marginBottom: 6}}>traitprint · big five work-style profile</div>
                <div style={{fontSize: 15, lineHeight: 1.65, color: "var(--text)", maxWidth: "62ch"}}>{headline(result.scores)}</div>
              </div>
              <div style={{textAlign: "center"}} title="A familiar shorthand derived from your Big Five scores — not the trademarked MBTI instrument">
                <div style={{fontFamily: "var(--mono)", fontSize: 34, letterSpacing: "0.1em", color: "var(--accent)"}}>{result.styleCode}</div>
                <div className="note">16-style shorthand</div>
              </div>
            </div>

            <div style={{marginTop: 22, display: "flex", flexDirection: "column", gap: 18}}>
              {TRAIT_ORDER.map(t => {
                const s = byTrait(t);
                const n = narrative(s);
                const meta = TRAITS[t];
                return (
                  <div key={t} style={{borderTop: "1px solid var(--line-soft)", paddingTop: 14}}>
                    <div style={{display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 6}}>
                      <span style={{fontWeight: 600, color: "var(--text)"}}>
                        {meta.name}
                        <span className="note" style={{marginLeft: 8}}>{s.band === "high" ? meta.high : s.band === "low" ? meta.low : "balanced"}</span>
                      </span>
                      <span style={{fontFamily: "var(--mono)", color: "var(--text)"}}>{Math.round(s.pomp)} / 100</span>
                    </div>
                    <div style={{height: 10, background: "var(--panel-2)", borderRadius: 5, position: "relative", overflow: "hidden"}}>
                      <div style={{position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "var(--line)"}} />
                      <div style={{width: `${s.pomp}%`, height: "100%", background: TRAIT_COLORS[t], opacity: 0.85, borderRadius: 5}} />
                    </div>
                    <div style={{fontSize: 13.5, lineHeight: 1.6, color: "var(--muted)", marginTop: 8}}>{n.summary}</div>
                    <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 10, marginTop: 8}}>
                      <div className="note"><span style={{color: TRAIT_COLORS[t]}}>works for you · </span>{n.strengths}</div>
                      <div className="note"><span style={{color: "var(--warn)"}}>watch for · </span>{n.watchouts}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="note" style={{marginTop: 20, borderTop: "1px solid var(--line-soft)", paddingTop: 12}}>
              Scored from the public-domain IPIP Big-Five Factor Markers (Goldberg, 1992), 50 items,
              reverse-keyed items handled. Bands are relative to the scale midpoint, not population
              norms. This is a work-style profile for reflection and team conversation — not a
              clinical instrument, not a hiring filter, and it says nothing about ability.
              Completed {new Date(result.completedAt).toLocaleString()}. Your answers never left this browser.
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------- intro */
  if (!started) {
    return (
      <div className="panel">
        <div className="panel-body" style={{padding: 28}}>
          <div style={{fontSize: 15, lineHeight: 1.7, color: "var(--muted)", maxWidth: "62ch"}}>
            Fifty statements, five minutes. For each one, say how well it describes you as you
            actually are at work — not how you would like to be. There are no right answers and
            no trick items; half the statements are deliberately phrased in reverse.
          </div>
          <ul style={{margin: "14px 0 0", paddingLeft: 18, color: "var(--dim)", fontSize: 13, lineHeight: 1.8}}>
            <li>A real instrument: the public-domain IPIP Big-Five markers, scored properly.</li>
            <li>Private by construction: answers stay in this browser, progress autosaves locally.</li>
            <li>You get: five scored traits, a written work-style report, and a printable one-pager.</li>
          </ul>
          <button className="primary" style={{marginTop: 18, padding: "10px 22px"}} onClick={() => setStarted(true)}>
            begin — {ITEMS.length} statements
          </button>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------- questionnaire */
  return (
    <div className="panel">
      <div className="panel-head">
        <span className="panel-title">page {page + 1} of {pages}</span>
        <span className="note">{answered} / {ITEMS.length} answered · autosaved locally</span>
      </div>
      <div className="panel-body">
        <div style={{height: 6, background: "var(--panel-2)", borderRadius: 3, marginBottom: 20, overflow: "hidden"}}>
          <div style={{width: `${(answered / ITEMS.length) * 100}%`, height: "100%", background: "var(--accent)", borderRadius: 3, transition: "width 0.3s"}} />
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: 18}}>
          {pageIdx.map(i => (
            <div key={i} style={{borderBottom: "1px solid var(--line-soft)", paddingBottom: 14}}>
              <div style={{fontSize: 14.5, color: "var(--text)", marginBottom: 10}}>{ITEMS[i].text}</div>
              <div className="likert">
                {SCALE.map((label, v) => (
                  <button
                    key={v}
                    className={responses[i] === v + 1 ? "primary" : ""}
                    style={{fontSize: 12, padding: "6px 10px"}}
                    onClick={() => answer(i, v + 1)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{display: "flex", justifyContent: "space-between", marginTop: 18}}>
          <button disabled={page === 0} onClick={() => {
            setPage(page - 1);
            window.scrollTo({top: 0, behavior: "smooth"});
          }}>
            ← back
          </button>
          {page < pages - 1 ? (
            <button className="primary" disabled={!pageDone} onClick={() => {
              setPage(page + 1);
              save(responses, page + 1);
              window.scrollTo({top: 0, behavior: "smooth"});
            }}>
              next →
            </button>
          ) : (
            <button className="primary" disabled={answered !== ITEMS.length} onClick={finish}>
              see my report
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
