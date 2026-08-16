/**
 * The narrative layer: what a score band means at work. Written as a
 * consulting-style read — strengths, watch-outs, and how to work with this
 * person — because a number without an implication is not a report.
 * Deliberately free of clinical language: this is a work-style profile,
 * not a diagnosis, and the page says so out loud.
 */
import type {Trait, TraitScore} from "./instrument";

type Band = "low" | "mid" | "high";

const NARRATIVES: Record<Trait, Record<Band, {summary: string; strengths: string; watchouts: string}>> = {
  O: {
    high: {
      summary: "You reach for the new frame before the familiar one — ideas, patterns and possibilities pull you.",
      strengths: "Strong in ambiguous, zero-playbook problems; connects dots across domains; energises strategy work.",
      watchouts: "Can under-invest in proven routines; may bore quickly once a problem becomes execution."
    },
    mid: {
      summary: "You move between the tried and the novel as the situation asks, without a strong pull either way.",
      strengths: "Comfortable translating between visionaries and operators; adopts new tools when they earn it.",
      watchouts: "In strongly innovative or strongly procedural cultures, you may need to flex further than feels natural."
    },
    low: {
      summary: "You trust what demonstrably works — concrete, practical, grounded in experience.",
      strengths: "Reliable judgement under pressure; keeps teams honest about feasibility; excellent at operationalising.",
      watchouts: "May dismiss unfamiliar approaches before they've been fairly tested; risk of local optima."
    }
  },
  C: {
    high: {
      summary: "You finish what you start, on the schedule you said, in the order you planned.",
      strengths: "The person deadlines are safe with; raises the execution bar of a whole team; details do not slip.",
      watchouts: "Can over-plan when speed matters more than polish; may judge improvisers more harshly than outcomes warrant."
    },
    mid: {
      summary: "You bring structure where it pays and stay loose where it doesn't.",
      strengths: "Adapts working style to the project's actual needs; tolerates other people's chaos without absorbing it.",
      watchouts: "Under simultaneous deadlines, the lack of a strong default system can show."
    },
    low: {
      summary: "You keep options open and move fast, trusting yourself to adapt rather than to plan.",
      strengths: "Thrives in fluid, fast-changing situations; unblocks stalled work by just starting.",
      watchouts: "Long unglamorous execution phases need external structure — borrow a system or a partner who has one."
    }
  },
  E: {
    high: {
      summary: "People and pace give you energy — you think out loud and move rooms.",
      strengths: "Natural in client-facing and coordination roles; builds networks quickly; raises team energy.",
      watchouts: "Quieter colleagues may not get airtime around you; solo deep-work blocks need protecting."
    },
    mid: {
      summary: "You draw energy from people and from solitude in roughly equal measure.",
      strengths: "Reads the room without needing it; equally credible presenting and heads-down.",
      watchouts: "Others may misread your quieter days as disengagement — narrate your mode."
    },
    low: {
      summary: "You do your best thinking away from the noise, and spend social energy deliberately.",
      strengths: "Depth over breadth; written communication tends to be strong; unflustered by long solo work.",
      watchouts: "In meeting-heavy cultures your best ideas can go unheard — put them in writing, early."
    }
  },
  A: {
    high: {
      summary: "You default to trust and cooperation, and people feel it.",
      strengths: "Glue of a team; de-escalates conflict; clients and juniors open up to you.",
      watchouts: "Hard conversations may wait too long; guard against absorbing work to keep the peace."
    },
    mid: {
      summary: "You cooperate readily but hold your ground when it matters.",
      strengths: "Can broker between competing interests without being captured by either side.",
      watchouts: "Both the very warm and the very direct may occasionally find you hard to place."
    },
    low: {
      summary: "You say the uncomfortable true thing, and competition sharpens you.",
      strengths: "Excellent in negotiation and critique; immune to groupthink; standards stay high.",
      watchouts: "Bluntness spends relationship capital — pair the hard message with visible investment in the person."
    }
  },
  N: {
    high: {
      summary: "You feel the stakes early and strongly — pressure registers before it registers on others.",
      strengths: "Early-warning system for real risks; conscientious about what could go wrong; deeply motivated by improvement.",
      watchouts: "Recovery routines are not optional; big decisions are best made outside the spike."
    },
    mid: {
      summary: "Pressure reaches you, and then it passes — a typical, workable range.",
      strengths: "Enough sensitivity to take risks seriously, enough recovery to keep moving.",
      watchouts: "Sustained high-pressure stretches still accumulate; watch the trend, not the day."
    },
    low: {
      summary: "You stay level when things break — stress mostly rolls off.",
      strengths: "The calm the room borrows in a crisis; steady under uncertainty and criticism.",
      watchouts: "May underweight risks that genuinely deserve alarm, and underestimate how stressed others are."
    }
  }
};

export function narrative(score: TraitScore) {
  return NARRATIVES[score.trait][score.band];
}

/** One-paragraph synthesis for the top of the report: the two most extreme
    traits carry most of the signal, so lead with them. */
export function headline(scores: TraitScore[]): string {
  const ranked = [...scores].sort((a, b) => Math.abs(b.pomp - 50) - Math.abs(a.pomp - 50));
  const first = ranked[0];
  const second = ranked[1];
  const clause = (s: TraitScore) => NARRATIVES[s.trait][s.band].summary.replace(/^You /, "you ").replace(/\.$/, "");
  return `Your two strongest signals: ${clause(first)}; and ${clause(second)}.`;
}
