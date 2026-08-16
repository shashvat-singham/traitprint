# TraitPrint

**A real personality assessment, private by construction.**

▶ **Live: https://traitprint.vercel.app**

---

## What it is

A five-minute Big Five work-style assessment of the kind coaching and consulting teams actually
run — built on a real instrument instead of made-up quiz questions:

- **The instrument**: Goldberg's IPIP Big-Five Factor Markers (1992) — fifty statements, public
  domain, used across thousands of published studies. The Big Five is the trait model with real
  scientific standing; the familiar four-letter style code is derived from it and labelled as the
  shorthand it is (it is not the trademarked MBTI).
- **Scored like the literature scores it**: five-point Likert, reverse-keyed items handled, ten
  items summed per trait, scaled 0–100 against the scale midpoint.
- **The report**: trait bars, a written profile per trait (summary, what works for you, what to
  watch for), a headline built from your two strongest signals, and a print-ready one-pager for a
  team offsite or a 1:1.
- **Private by construction**: no server, no account, no email gate. Answers autosave to your own
  browser and never leave it.

## Engineering

- `engine/instrument.ts` — the 50 items with trait and polarity explicit per item, so scoring is
  driven by meaning rather than by position in someone's transcription of the canonical ordering.
- `engine/report.ts` — 15 narrative blocks (5 traits × 3 bands) written as work-style implications,
  plus a headline that leads with the two most extreme traits.
- Ten tests, including: the exact reverse-keyed counts of the published marker set (N genuinely has
  only two), all-neutral lands every trait at exactly 50, and **agreeing with everything does not
  max your scores** — the mistake naive quiz sites make.

## Honest limits

Bands are relative to the scale midpoint, not population norms. This is a reflection and
team-conversation tool — not a clinical instrument, and not a hiring filter; the report says so
on its face.

## Run it

```bash
npm install
npm run dev
npm test
```
