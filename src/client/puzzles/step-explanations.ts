import {
  longestExplanationCharacters,
  type AnswerExplanation,
} from "../../curriculum/answer-explanations.js";
import type { ExplanationTone } from "../answer-explanation.js";

/** How many wrong answers a Child may give to one step before it is settled for them. */
export const triesPerStep = 3;

export const isOutOfTries = (wrongAnswerCount: number): boolean =>
  wrongAnswerCount >= triesPerStep;

/** A step of a puzzle that is over, with everything its explanation shows. */
export interface SettledStep extends AnswerExplanation {
  tone: ExplanationTone;
  answer: string;
  wrongAnswers: readonly string[];
}

export const settleRight = (answer: string, whyRight: string): SettledStep => ({
  tone: "right",
  answer,
  whyRight,
  whyNot: "",
  wrongAnswers: [],
});

export const settleShown = (
  answer: string,
  { whyRight, whyNot }: AnswerExplanation,
  wrongAnswers: readonly string[],
): SettledStep => ({
  tone: "answer-shown",
  answer,
  whyRight,
  whyNot,
  wrongAnswers: [...new Set(wrongAnswers)],
});

/** Joins sentences in order, leaving out any that would make the text too long to read. */
export const joinSentences = (sentences: readonly string[]): string => {
  let text = "";
  for (const sentence of new Set(sentences)) {
    const longer = text === "" ? sentence : `${text} ${sentence}`;
    if (sentence !== "" && longer.length <= longestExplanationCharacters) {
      text = longer;
    }
  }
  return text;
};

/** "3", "3 and 5", "3, 5 and 8" */
export const listInWords = (
  items: readonly string[],
  joiner: "and" | "or" = "and",
): string =>
  items.length <= 1
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} ${joiner} ${items[items.length - 1]}`;

export const capitalise = (text: string): string =>
  `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

export const describePlace = (index: number, columns: number): string =>
  `row ${String(Math.floor(index / columns) + 1)}, column ${String((index % columns) + 1)}`;
