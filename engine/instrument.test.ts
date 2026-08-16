import {describe, expect, it} from "vitest";
import {ITEMS, SCALE, score, TRAITS, type Trait} from "./instrument";
import {narrative, headline} from "./report";

describe("the instrument itself", () => {
  it("has exactly 50 items, 10 per trait", () => {
    expect(ITEMS).toHaveLength(50);
    for (const trait of Object.keys(TRAITS) as Trait[]) {
      expect(ITEMS.filter(i => i.trait === trait)).toHaveLength(10);
    }
  });

  it("reverse-keyed counts match Goldberg's published marker set", () => {
    // The canonical IPIP-50 is not symmetric: N carries only two reversed
    // items ("relaxed", "seldom blue"). Asserting the exact published counts
    // catches transcription drift better than a made-up balance rule would.
    const reversedCount = (trait: Trait) => ITEMS.filter(i => i.trait === trait && i.reversed).length;
    expect(reversedCount("E")).toBe(5);
    expect(reversedCount("A")).toBe(4);
    expect(reversedCount("C")).toBe(4);
    expect(reversedCount("N")).toBe(2);
    expect(reversedCount("O")).toBe(3);
  });

  it("uses a five-point scale", () => {
    expect(SCALE).toHaveLength(5);
  });
});

describe("scoring", () => {
  it("all-neutral lands every trait at exactly 50", () => {
    const result = score(Array(50).fill(3));
    for (const s of result.scores) {
      expect(s.raw).toBe(30);
      expect(s.pomp).toBe(50);
      expect(s.band).toBe("mid");
    }
  });

  it("maximum agreement with positively keyed items maxes the trait", () => {
    // Answer 5 to positive items, 1 to reversed items → every keyed value is 5.
    const responses = ITEMS.map(item => (item.reversed ? 1 : 5));
    const result = score(responses);
    for (const s of result.scores) {
      expect(s.raw).toBe(50);
      expect(s.pomp).toBe(100);
      expect(s.band).toBe("high");
    }
  });

  it("reverse keying actually reverses: agreeing with everything is not a max score", () => {
    const result = score(Array(50).fill(5));
    for (const s of result.scores) {
      expect(s.pomp).toBeLessThan(100);
    }
  });

  it("style code follows the trait poles", () => {
    const high = score(ITEMS.map(item => (item.reversed ? 1 : 5)));
    expect(high.styleCode).toBe("ENFJ"); // all traits high → E, N(open), F(agreeable), J(conscientious)
    const low = score(ITEMS.map(item => (item.reversed ? 5 : 1)));
    expect(low.styleCode).toBe("ISTP");
  });

  it("rejects malformed input loudly", () => {
    expect(() => score([])).toThrow(/expected 50/);
    expect(() => score(Array(50).fill(6))).toThrow(/out of range/);
    expect(() => score(Array(50).fill(0))).toThrow(/out of range/);
  });
});

describe("report", () => {
  it("every trait × band has a complete narrative", () => {
    for (const trait of Object.keys(TRAITS) as Trait[]) {
      for (const band of ["low", "mid", "high"] as const) {
        const n = narrative({trait, raw: 30, pomp: 50, band});
        expect(n.summary.length).toBeGreaterThan(20);
        expect(n.strengths.length).toBeGreaterThan(20);
        expect(n.watchouts.length).toBeGreaterThan(20);
      }
    }
  });

  it("the headline leads with the most extreme traits", () => {
    const responses = ITEMS.map(item => {
      if (item.trait === "E") return item.reversed ? 1 : 5; // very high E
      if (item.trait === "N") return item.reversed ? 5 : 1; // very low N
      return 3;
    });
    const result = score(responses);
    const text = headline(result.scores);
    expect(text).toMatch(/people and pace|away from the noise|level when things break/i);
  });
});
