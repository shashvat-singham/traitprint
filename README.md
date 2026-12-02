<div align="center">
<!-- hero -->

# TraitPrint

**A real personality assessment, private by construction.**

[![Live demo](https://img.shields.io/badge/Live%20demo-traitprint.vercel.app-2ea44f?style=for-the-badge&logo=vercel&logoColor=white)](https://traitprint.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

<a href="https://traitprint.vercel.app"><img src="docs/demo/demo.gif" alt="TraitPrint in action" width="880"></a>

<sub>Recorded on the live site · <a href="docs/demo/demo.mp4">full-quality video (MP4)</a></sub>

<!-- /hero -->
</div>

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

## Tech stack

Next.js · React · TypeScript · Vitest · Vercel

## Project structure

| Path | What it holds |
|---|---|
| `app/` | Next.js App Router: pages, layouts and API routes |
| `components/` | React UI components |
| `engine/` | Core logic, framework-free and unit-tested |

## Deployment

Deployed on Vercel from this repository: every push to the production branch ships automatically, and pushes that only touch this README or `docs/demo/` are skipped.
