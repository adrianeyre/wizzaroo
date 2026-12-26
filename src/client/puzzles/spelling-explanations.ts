import type { SpellingWord } from "../../curriculum/spelling-words.js";
import type { PlacedWord, WordDirection } from "./word-search.js";
import type { GridCell } from "./shuffle.js";
import {
  describePlace,
  joinSentences,
  listInWords,
} from "./step-explanations.js";

const spellOut = (word: string): string => Array.from(word).join("-");

/** Why a crossword answer fits its clue and is spelled the way it is. */
export const explainSpelling = ({ word, why }: SpellingWord): string =>
  joinSentences([
    `The word is ${word}, and it is spelled ${spellOut(word)}.`,
    why,
  ]);

const listWrongPositions = (tried: string, word: string): number[] =>
  Array.from(word).flatMap((letter, position) =>
    tried[position] === letter ? [] : [position],
  );

const explainMisspelling = (tried: string, word: string): string => {
  const positions = listWrongPositions(tried, word);
  const [first, second] = positions;
  const isSwap =
    positions.length === 2 &&
    second === first + 1 &&
    tried[first] === word[second] &&
    tried[second] === word[first];
  if (isSwap) {
    return `In “${tried}”, the ${tried[first]} and the ${tried[second]} are the wrong way round.`;
  }
  if (positions.length > 2) {
    return `In “${tried}”, ${String(positions.length)} of the letters are different from ${word}.`;
  }
  return `In “${tried}”, ${listInWords(
    positions.map(
      (position) =>
        `letter ${String(position + 1)} should be ${word[position]}, not ${tried[position]}`,
    ),
  )}.`;
};

export const explainMisspellings = (
  tried: readonly string[],
  word: string,
): string => joinSentences(tried.map((text) => explainMisspelling(text, word)));

const nameDirection = ({ rowStep, columnStep }: WordDirection): string => {
  if (rowStep === 0) {
    return columnStep > 0 ? "across" : "backwards";
  }
  if (columnStep === 0) {
    return rowStep > 0 ? "down" : "upwards";
  }
  return `corner to corner, going ${rowStep > 0 ? "down" : "up"}${columnStep > 0 ? "" : " and backwards"}`;
};

/** What is tricky about a hidden word, and where it was hiding. */
export const explainHiddenWord = (
  { why }: SpellingWord,
  { cells }: PlacedWord,
  size: number,
): string => {
  const [first, second] = cells;
  const direction = nameDirection({
    rowStep: second.row - first.row,
    columnStep: second.column - first.column,
  });
  return joinSentences([
    why,
    `It starts at ${describePlace(first.row * size + first.column, size)} and is written ${direction}.`,
  ]);
};

const explainWrongLine = (
  letters: string,
  hiddenWords: readonly string[],
): string => {
  const backwards = Array.from(letters).toReversed().join("");
  const longer = hiddenWords.find(
    (word) =>
      letters.length > 1 &&
      (word.includes(letters) || word.includes(backwards)),
  );
  if (longer !== undefined) {
    return `“${letters}” is only part of ${longer}. The line has to cover the whole word.`;
  }
  const shorter = hiddenWords.find(
    (word) => letters.includes(word) || backwards.includes(word),
  );
  return shorter === undefined
    ? `“${letters}” isn't one of the words in the list.`
    : `“${letters}” has ${shorter} in it, but the line goes on too far.`;
};

export const explainWrongLines = (
  lines: readonly string[],
  hiddenWords: readonly string[],
): string =>
  joinSentences(lines.map((letters) => explainWrongLine(letters, hiddenWords)));

/**
 * The word a Child who keeps missing was most likely after: the one that
 * shares the most squares with their lines, or else the first in the list.
 */
export const findNearestWord = (
  unfound: readonly PlacedWord[],
  lines: readonly (readonly GridCell[])[],
): PlacedWord | undefined => {
  const tried = new Set(
    lines.flat().map(({ row, column }) => `${String(row)},${String(column)}`),
  );
  const countShared = ({ cells }: PlacedWord) =>
    cells.filter(({ row, column }) =>
      tried.has(`${String(row)},${String(column)}`),
    ).length;
  return unfound.toSorted(
    (first, second) => countShared(second) - countShared(first),
  )[0];
};
