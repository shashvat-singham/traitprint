/**
 * The instrument. Fifty items from the International Personality Item Pool's
 * Big-Five Factor Markers (Goldberg, 1992) — public domain, which is the whole
 * reason a free tool can use a real instrument instead of inventing quiz
 * questions. Ten items per trait, roughly balanced between positively and
 * negatively keyed, scored on a five-point Likert scale.
 *
 * Each item carries its trait and polarity explicitly, so scoring is driven
 * by meaning, not by position in some canonical ordering — and the test suite
 * asserts the balance per trait rather than trusting anyone's transcription.
 */

export type Trait = "O" | "C" | "E" | "A" | "N";

export type Item = {
  text: string;
  trait: Trait;
  /** true → agreement lowers the trait score (reverse-keyed). */
  reversed: boolean;
};

export const TRAITS: Record<Trait, {name: string; low: string; high: string}> = {
  O: {name: "Openness", low: "practical, conventional", high: "curious, inventive"},
  C: {name: "Conscientiousness", low: "flexible, spontaneous", high: "organised, dependable"},
  E: {name: "Extraversion", low: "reserved, deliberate", high: "outgoing, energetic"},
  A: {name: "Agreeableness", low: "direct, competitive", high: "cooperative, considerate"},
  N: {name: "Emotional reactivity", low: "calm, resilient", high: "sensitive, easily stressed"}
};

export const ITEMS: Item[] = [
  // Extraversion
  {text: "I am the life of the party.", trait: "E", reversed: false},
  {text: "I don't talk a lot.", trait: "E", reversed: true},
  {text: "I feel comfortable around people.", trait: "E", reversed: false},
  {text: "I keep in the background.", trait: "E", reversed: true},
  {text: "I start conversations.", trait: "E", reversed: false},
  {text: "I have little to say.", trait: "E", reversed: true},
  {text: "I talk to a lot of different people at parties.", trait: "E", reversed: false},
  {text: "I don't like to draw attention to myself.", trait: "E", reversed: true},
  {text: "I don't mind being the centre of attention.", trait: "E", reversed: false},
  {text: "I am quiet around strangers.", trait: "E", reversed: true},
  // Agreeableness
  {text: "I feel little concern for others.", trait: "A", reversed: true},
  {text: "I am interested in people.", trait: "A", reversed: false},
  {text: "I insult people.", trait: "A", reversed: true},
  {text: "I sympathise with others' feelings.", trait: "A", reversed: false},
  {text: "I am not interested in other people's problems.", trait: "A", reversed: true},
  {text: "I have a soft heart.", trait: "A", reversed: false},
  {text: "I am not really interested in others.", trait: "A", reversed: true},
  {text: "I take time out for others.", trait: "A", reversed: false},
  {text: "I feel others' emotions.", trait: "A", reversed: false},
  {text: "I make people feel at ease.", trait: "A", reversed: false},
  // Conscientiousness
  {text: "I am always prepared.", trait: "C", reversed: false},
  {text: "I leave my belongings around.", trait: "C", reversed: true},
  {text: "I pay attention to details.", trait: "C", reversed: false},
  {text: "I make a mess of things.", trait: "C", reversed: true},
  {text: "I get chores done right away.", trait: "C", reversed: false},
  {text: "I often forget to put things back in their proper place.", trait: "C", reversed: true},
  {text: "I like order.", trait: "C", reversed: false},
  {text: "I shirk my duties.", trait: "C", reversed: true},
  {text: "I follow a schedule.", trait: "C", reversed: false},
  {text: "I am exacting in my work.", trait: "C", reversed: false},
  // Emotional reactivity (Neuroticism)
  {text: "I get stressed out easily.", trait: "N", reversed: false},
  {text: "I am relaxed most of the time.", trait: "N", reversed: true},
  {text: "I worry about things.", trait: "N", reversed: false},
  {text: "I seldom feel blue.", trait: "N", reversed: true},
  {text: "I am easily disturbed.", trait: "N", reversed: false},
  {text: "I get upset easily.", trait: "N", reversed: false},
  {text: "I change my mood a lot.", trait: "N", reversed: false},
  {text: "I have frequent mood swings.", trait: "N", reversed: false},
  {text: "I get irritated easily.", trait: "N", reversed: false},
  {text: "I often feel blue.", trait: "N", reversed: false},
  // Openness
  {text: "I have a rich vocabulary.", trait: "O", reversed: false},
  {text: "I have difficulty understanding abstract ideas.", trait: "O", reversed: true},
  {text: "I have a vivid imagination.", trait: "O", reversed: false},
  {text: "I am not interested in abstract ideas.", trait: "O", reversed: true},
  {text: "I have excellent ideas.", trait: "O", reversed: false},
  {text: "I do not have a good imagination.", trait: "O", reversed: true},
  {text: "I am quick to understand things.", trait: "O", reversed: false},
  {text: "I use difficult words.", trait: "O", reversed: false},
  {text: "I spend time reflecting on things.", trait: "O", reversed: false},
  {text: "I am full of ideas.", trait: "O", reversed: false}
];

/** Likert anchors, 1..5. */
export const SCALE = ["Disagree", "Slightly disagree", "Neutral", "Slightly agree", "Agree"];

export type TraitScore = {
  trait: Trait;
  /** Sum of keyed responses, 10..50. */
  raw: number;
  /** Percent of maximum possible: 0..100. */
  pomp: number;
  band: "low" | "mid" | "high";
};

export type Result = {
  scores: TraitScore[];
  /** A familiar four-letter style shorthand, derived from the Big Five —
      not the trademarked instrument, and the report says so. */
  styleCode: string;
  completedAt: string;
};

export function score(responses: number[]): Result {
  if (responses.length !== ITEMS.length) {
    throw new Error(`expected ${ITEMS.length} responses, got ${responses.length}`);
  }
  const sums: Record<Trait, number> = {O: 0, C: 0, E: 0, A: 0, N: 0};
  responses.forEach((value, i) => {
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      throw new Error(`response ${i} out of range: ${value}`);
    }
    const item = ITEMS[i];
    sums[item.trait] += item.reversed ? 6 - value : value;
  });

  const scores: TraitScore[] = (Object.keys(sums) as Trait[]).map(trait => {
    const raw = sums[trait];
    const pomp = ((raw - 10) / 40) * 100;
    return {trait, raw, pomp, band: pomp < 40 ? "low" : pomp > 60 ? "high" : "mid"};
  });

  const at = (trait: Trait) => scores.find(s => s.trait === trait)!.pomp;
  const styleCode =
    (at("E") >= 50 ? "E" : "I") +
    (at("O") >= 50 ? "N" : "S") +
    (at("A") >= 50 ? "F" : "T") +
    (at("C") >= 50 ? "J" : "P");

  return {scores, styleCode, completedAt: new Date().toISOString()};
}
