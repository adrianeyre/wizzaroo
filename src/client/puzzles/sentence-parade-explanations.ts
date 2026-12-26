import type { YearGroup } from "../../curriculum/skills.js";
import {
  describeWagon,
  isPunctuationWagon,
  joinTokens,
  listNextTexts,
  type ParadeRound,
  type ParadeToken,
} from "./sentence-parade.js";
import { joinSentences, listInWords } from "./step-explanations.js";

export interface WrongWagon {
  text: string;
  /** The wagons already coupled when it was tried. */
  placed: readonly string[];
}

const nameWagon = (text: string): string =>
  isPunctuationWagon(text) ? `the ${describeWagon(text)}` : `“${text}”`;

const punctuationTips: Record<YearGroup, string> = {
  1: "It starts with a capital letter and ends with a full stop.",
  2: "It starts with a capital letter and ends with its punctuation mark.",
  3: "",
  4: "",
  5: "",
  6: "",
};

/** Why the order of a sentence works. */
export const explainSentence = (
  yearGroup: YearGroup,
  { why }: ParadeRound,
): string => joinSentences([why, punctuationTips[yearGroup]]);

/** The last few wagons coupled, leaving out inverted commas so quotes don't pile up. */
const describeSoFar = (placed: readonly string[]): string => {
  const last = placed[placed.length - 1];
  if (placed.length > 1 && last === ",") {
    return `the comma after “${placed[placed.length - 2]}”`;
  }
  if (last === "“" || last === "”") {
    return `the ${describeWagon(last)}`;
  }
  const words = placed.filter((text) => text !== "“" && text !== "”").slice(-3);
  const spoken = isPunctuationWagon(words[0]) ? words.slice(1) : words;
  return `“${joinTokens(spoken.map((text) => ({ text })))}”`;
};

export const nameWrongWagon = ({ text, placed }: WrongWagon): string =>
  placed.length === 0
    ? `${nameWagon(text)} first`
    : `${nameWagon(text)} after ${describeSoFar(placed)}`;

const explainPunctuation = (
  text: string,
  placed: readonly string[],
  order: readonly ParadeToken[],
): string => {
  const position = order.findIndex(
    (token, index) => index >= placed.length && token.text === text,
  );
  switch (text) {
    case "“":
      return `Opening inverted commas go just before the first spoken word, ${nameWagon(order[position + 1]?.text ?? "")}.`;
    case "”":
      return "Closing inverted commas go after the last spoken word and its punctuation.";
    case ",":
      return `The comma belongs after ${nameWagon(order[position - 1]?.text ?? "")}.`;
    default:
      return `The ${describeWagon(text)} shows that the words are finished, so it goes after ${nameWagon(order[position - 1]?.text ?? "")}.`;
  }
};

const explainWrongWagon = (
  round: ParadeRound,
  { text, placed }: WrongWagon,
  order: readonly ParadeToken[],
): string => {
  if (isPunctuationWagon(text)) {
    return explainPunctuation(text, placed, order);
  }
  const next = listNextTexts(round, placed);
  const right = listInWords(next.map(nameWagon), "or");
  if (placed.length === 0) {
    return next.includes("“")
      ? `The sentence starts with somebody speaking, so the opening inverted commas go before “${text}”.`
      : `The sentence has to start with ${right}, which has its capital letter ready. “${text}” comes later.`;
  }
  return `After ${describeSoFar(placed)} comes ${right}, not “${text}”.`;
};

export const explainWrongWagons = (
  round: ParadeRound,
  wrongWagons: readonly WrongWagon[],
  order: readonly ParadeToken[],
): string =>
  joinSentences(
    wrongWagons.map((wrong) => explainWrongWagon(round, wrong, order)),
  );
