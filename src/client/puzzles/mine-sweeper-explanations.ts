import {
  explainNumberFact,
  numberFactSkillByYear,
} from "../../curriculum/number-facts.js";
import type { AnswerExplanation } from "../../curriculum/answer-explanations.js";
import type { YearGroup } from "../../curriculum/skills.js";
import { listNeighbours, type MineField } from "./mine-sweeper.js";
import { describePlace, joinSentences } from "./step-explanations.js";

interface ClueState {
  /** Squares beside the clue that nobody has dug. */
  coveredCount: number;
  /** Mines beside the clue that aren't dug up yet. */
  hiddenMineCount: number;
}

const readClue = (
  field: MineField,
  index: number,
  opened: ReadonlySet<number>,
): ClueState => {
  const neighbours = listNeighbours(index, field);
  return {
    coveredCount: neighbours.filter((cell) => !opened.has(cell)).length,
    hiddenMineCount: neighbours.filter(
      (cell) => field.mines[cell] && !opened.has(cell),
    ).length,
  };
};

const explainCovered = (
  yearGroup: YearGroup,
  { coveredCount, hiddenMineCount }: ClueState,
): string => {
  if (hiddenMineCount === 0) {
    return "You have found them all, so any other square touching it is safe.";
  }
  if (hiddenMineCount === coveredCount) {
    return coveredCount === 1
      ? "Only 1 square next to it is still covered, so that one must be a mine."
      : `Only ${String(coveredCount)} squares next to it are still covered, so all of them must be mines.`;
  }
  if (yearGroup <= 2) {
    return `Look at the other sums nearby to find ${hiddenMineCount === 1 ? "it" : "them"}.`;
  }
  return `${String(coveredCount)} squares next to it are still covered, so use the other sums nearby to work out where the ${hiddenMineCount === 1 ? "mine is" : "mines are"}.`;
};

/** What the number in a dug square says about the mines around it. */
export const explainMineClue = (
  yearGroup: YearGroup,
  field: MineField,
  index: number,
  fact: string,
  opened: ReadonlySet<number>,
): string => {
  const clue = field.clues[index];
  if (clue === 0) {
    return "This square has no sum, so no mines touch it. That makes every square around it safe, and they opened up too.";
  }
  return joinSentences([
    explainNumberFact(numberFactSkillByYear[yearGroup], fact, clue),
    clue === 1
      ? "So 1 of the squares touching this one is a mine."
      : `So ${String(clue)} of the squares touching this one are mines.`,
    explainCovered(yearGroup, readClue(field, index, opened)),
  ]);
};

/** Which of the numbers showing before the dig pointed to the mine. */
export const explainDugMine = (
  yearGroup: YearGroup,
  field: MineField,
  index: number,
  clueFacts: readonly string[],
  openedBefore: ReadonlySet<number>,
): AnswerExplanation => {
  const clues = listNeighbours(index, field)
    .filter((cell) => openedBefore.has(cell) && !field.mines[cell])
    .map((cell) => ({
      sum: `${clueFacts[cell]} = ${String(field.clues[cell])}`,
      place: describePlace(cell, field.columns),
      ...readClue(field, cell, openedBefore),
    }));
  const certain = clues.find(
    ({ coveredCount, hiddenMineCount }) => coveredCount === hiddenMineCount,
  );
  const whyNot =
    yearGroup <= 2
      ? "This square was not safe. Work out the sums that touch a square before you dig it."
      : "This square was not safe to dig. A square is only safe when a number touching it has already had all of its mines found.";
  if (certain !== undefined) {
    return {
      whyRight: joinSentences([
        `The sum in ${certain.place} is ${certain.sum}.`,
        certain.coveredCount === 1
          ? "This was the only covered square left next to it, so the mine had to be here."
          : `It had ${String(certain.coveredCount)} covered squares left next to it and ${String(certain.hiddenMineCount)} mines still to find, so every one of them was a mine, and this was one.`,
      ]),
      whyNot,
    };
  }
  if (clues.length === 0) {
    return {
      whyRight:
        "No dug square was touching this one, so there was no number to warn you. Next time, dig beside numbers you have worked out.",
      whyNot,
    };
  }
  return {
    whyRight: joinSentences([
      "The numbers touching this square were counting its mine.",
      ...clues
        .slice(0, 3)
        .map(({ place, sum }) => `The sum in ${place} is ${sum}.`),
      clues.length === 1
        ? "That is how many mines touch it, and this was one of them."
        : "Each one tells how many mines touch it, and they all count this one.",
    ]),
    whyNot,
  };
};
