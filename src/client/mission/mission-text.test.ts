import { describe, expect, it } from "vitest";
import { toSpokenWords } from "../voice-over/spoken-words.js";
import {
  buildParts,
  everyMission,
  listQuestions,
} from "./every-mission.test-support.js";
import { buildMathsMission } from "./maths-missions.js";
import type { MissionQuestion } from "./mission.js";
import { describePartOfDay, describeQuestionAloud } from "./mission-text.js";

describe("describeQuestionAloud", () => {
  it.each(everyMission())(
    "reads every question of %s out loud in words",
    (_, mission) => {
      for (const question of listQuestions(mission)) {
        const spoken = toSpokenWords(describeQuestionAloud(question) ?? "");
        expect(spoken).not.toBe("");
        expect(spoken).not.toMatch(/[+=×÷−_]|(^|\s)\?/);
      }
    },
  );

  it("reads a number sentence as it is said", () => {
    const question: MissionQuestion = {
      prompt: {
        kind: "number-bond",
        numberBond: {
          sentence: { left: 7, operator: "+", right: 3, result: 10 },
          blank: "right",
          answer: 3,
        },
      },
      choices: ["3"],
      answer: "3",
      explanation: { whyRight: "It fits.", whyNot: "They do not fit." },
    };
    expect(toSpokenWords(describeQuestionAloud(question) ?? "")).toBe(
      "7 plus what equals 10",
    );
  });

  it("asks a Phonics question without reading out the word the Child reads", () => {
    const question: MissionQuestion = {
      prompt: {
        kind: "phonics-word",
        ask: "Which word do the sounds make?",
        text: "ch|i|p",
      },
      choices: ["chip"],
      answer: "chip",
      explanation: { whyRight: "It fits.", whyNot: "They do not fit." },
    };
    expect(describeQuestionAloud(question)).toBe(
      "Which word do the sounds make?",
    );
  });

  it("leaves a sound to its own recording", () => {
    const question: MissionQuestion = {
      prompt: { kind: "sound", sound: "s" },
      choices: ["s"],
      answer: "s",
      explanation: { whyRight: "It fits.", whyNot: "They do not fit." },
    };
    expect(describeQuestionAloud(question)).toBeUndefined();
  });
});

describe("describePartOfDay", () => {
  it("names the right part of the day for a 12-hour clock's hour", () => {
    expect(describePartOfDay(false, { hour: 12 })).toBe("after midnight");
    expect(describePartOfDay(false, { hour: 7 })).toBe("in the morning");
    expect(describePartOfDay(false, { hour: 11 })).toBe("in the morning");
    expect(describePartOfDay(true, { hour: 12 })).toBe("after midday");
    expect(describePartOfDay(true, { hour: 3 })).toBe("in the afternoon");
    expect(describePartOfDay(true, { hour: 5 })).toBe("in the afternoon");
    expect(describePartOfDay(true, { hour: 6 })).toBe("in the evening");
    expect(describePartOfDay(true, { hour: 9 })).toBe("in the evening");
    expect(describePartOfDay(true, { hour: 11 })).toBe("at night");
  });

  it("never calls an evening or night time the afternoon in a Ship's clock question", () => {
    const parts = buildParts();
    for (const level of [4, 5] as const) {
      for (let index = 0; index < 20; index += 1) {
        const mission = buildMathsMission("ship-clock", { ...parts, level });
        for (const question of mission.activities.flatMap(
          ({ questions }) => questions,
        )) {
          const { prompt, answer } = question;
          if (
            prompt.kind !== "clock" ||
            prompt.clock.ask.kind === "read" ||
            prompt.clock.ask.kind === "until"
          ) {
            continue;
          }
          const text = describeQuestionAloud(question) ?? "";
          const hourOfDay =
            (prompt.clock.time.hour % 12) +
            (prompt.clock.ask.isAfternoon ? 12 : 0);
          expect(text.includes("in the afternoon")).toBe(
            hourOfDay >= 13 && hourOfDay < 18,
          );
          if (prompt.clock.ask.kind === "twenty-four-hour") {
            expect(Number(answer.slice(0, 2))).toBe(hourOfDay);
          }
        }
      }
    }
  });
});
