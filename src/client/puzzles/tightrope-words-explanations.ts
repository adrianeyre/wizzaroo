import type { YearGroup } from "../../curriculum/skills.js";
import { joinSentences, listInWords } from "./step-explanations.js";
import { splitLetters, type TightropeWord } from "./tightrope-words.js";

export interface WrongLetter {
  position: number;
  letter: string;
}

/** The spelling rule behind a word, and how the rule makes this very word. */
export const explainTightropeWord = (
  yearGroup: YearGroup,
  { word, madeFrom, pattern, rule }: TightropeWord,
): string => {
  const spelled = splitLetters(word).join("-");
  if (yearGroup === 1) {
    return joinSentences([rule, `So ${word} ends in ${pattern}: ${spelled}.`]);
  }
  if (madeFrom === undefined) {
    return joinSentences([
      rule,
      `So ${word} ends in ${pattern}, and it is spelled ${spelled}.`,
    ]);
  }
  return joinSentences([
    rule,
    yearGroup <= 3
      ? `So ${madeFrom} makes ${word}: ${spelled}.`
      : `So ${word} is built from ${madeFrom}, and it is spelled ${spelled}.`,
  ]);
};

export const nameWrongLetter = ({ position, letter }: WrongLetter): string =>
  `${letter} for letter ${String(position + 1)}`;

export const explainWrongLetters = (
  wrongLetters: readonly WrongLetter[],
  { word, pattern, place }: TightropeWord,
): string => {
  const byPosition = Map.groupBy(wrongLetters, ({ position }) => position);
  const patternStart = place === "start" ? 0 : word.length - pattern.length;
  const patternEnd = patternStart + pattern.length;
  return joinSentences(
    [...byPosition.entries()].map(([position, wrong]) => {
      const tried = listInWords(
        [...new Set(wrong.map(({ letter }) => letter))],
        "or",
      );
      const right =
        position === 0
          ? `The first letter of ${word} is ${word[0]}, not ${tried}`
          : `After “${word.slice(0, position)}” comes ${word[position]}, not ${tried}`;
      return position >= patternStart && position < patternEnd
        ? `${right}, because ${word[position]} is part of the ${pattern} ${place === "start" ? "beginning" : "ending"}.`
        : `${right}.`;
    }),
  );
};
