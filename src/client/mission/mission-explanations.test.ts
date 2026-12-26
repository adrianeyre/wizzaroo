import { describe, expect, it } from "vitest";
import {
  longestExplanationCharacters,
  shortestExplanationCharacters,
} from "../../curriculum/answer-explanations.js";
import { phonicsProgrammes } from "../../curriculum/phonics-programmes.js";
import { phonicsSounds } from "../../curriculum/phonics-sounds.js";
import { skills } from "../../curriculum/skills.js";
import {
  buildParts,
  everyMission,
  listQuestions,
} from "./every-mission.test-support.js";
import { describeWrongNumbers } from "./maths-explanations.js";
import {
  buildLetterMatchMission,
  buildListenAndPickMission,
  type Mission,
} from "./mission.js";
import {
  explainCapitalLetter,
  explainSound,
  explainTimeline,
} from "./letter-sound-and-timeline-explanations.js";

const seeds = [7, 19, 104];

const expectEveryQuestionExplained = (mission: Mission) => {
  for (const { prompt, explanation } of listQuestions(mission)) {
    for (const text of [explanation.whyRight, explanation.whyNot]) {
      const shown = `${JSON.stringify(prompt)}: ${text}`;
      expect(text.length, shown).toBeGreaterThanOrEqual(
        shortestExplanationCharacters,
      );
      expect(text.length, shown).toBeLessThanOrEqual(
        longestExplanationCharacters,
      );
      expect(text, shown).not.toMatch(/undefined|NaN|\[object| {2}/u);
      expect(text, shown).toMatch(/[.!?]["”’')]?$/u);
    }
    expect(explanation.whyRight).not.toBe(explanation.whyNot);
  }
};

describe("every question's explanation", () => {
  it.each(seeds.flatMap((seed) => everyMission(seed)))(
    "says why the answer is right and the others aren't in %s",
    (_, mission) => {
      expectEveryQuestionExplained(mission);
    },
  );

  it("explains the letters and sounds too", () => {
    expectEveryQuestionExplained(buildLetterMatchMission(buildParts()));
    for (const phonicsProgramme of phonicsProgrammes) {
      const mission = buildListenAndPickMission({
        ...buildParts(),
        phonicsProgramme,
        skills,
        practiceDays: [],
        recordedSounds: new Set(phonicsSounds),
        today: "2026-11-20",
      });
      if (mission === undefined) {
        throw new Error(`${phonicsProgramme.id} has no sounds to play`);
      }
      expectEveryQuestionExplained(mission);
    }
  });
});

describe("describeWrongNumbers", () => {
  it("says how far out each wrong number is, whatever its unit", () => {
    expect(describeWrongNumbers("7 cm", ["9 cm", "4 cm"])).toBe(
      "9 cm is 2 too big and 4 cm is 3 too small.",
    );
  });

  it("leaves out times, points and moves, which are not one number", () => {
    expect(describeWrongNumbers("9am", ["10am"])).toBe("");
    expect(describeWrongNumbers("10:25", ["11:40"])).toBe("");
    expect(describeWrongNumbers("(3, 4)", ["(4, 3)"])).toBe("");
    expect(describeWrongNumbers("3 right, 2 up", ["2 right, 3 up"])).toBe("");
  });
});

describe("the letter, sound and timeline explanations", () => {
  it("names the small letter each wrong capital goes with", () => {
    expect(explainCapitalLetter("b", "B", ["D", "P"]).whyNot).toContain(
      "they go with d and p",
    );
  });

  it("puts a sound in a word, and says when letters work together", () => {
    const { whyRight } = explainSound("sh", "sh", ["m", "t"]);
    expect(whyRight).toContain("shop");
    expect(whyRight).toContain("s and h work together");
    expect(explainSound("s", "s", ["m", "t"]).whyRight).not.toContain(
      "together",
    );
  });

  it("gives the dates that put an event before the others", () => {
    const { whyRight, whyNot } = explainTimeline(
      { label: "The Great Fire of London", date: "1666" },
      [{ label: "The first Moon landing", date: "1969" }],
    );
    expect(whyRight).toContain("1666");
    expect(whyNot).toContain("The first Moon landing (1969)");
  });
});
