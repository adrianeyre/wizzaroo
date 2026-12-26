import {
  explainNumberFact,
  numberFactSkillByYear,
} from "../../curriculum/number-facts.js";
import type { YearGroup } from "../../curriculum/skills.js";
import { joinSentences, listInWords } from "./step-explanations.js";
import { listSudokuHouses, type Sudoku } from "./sudoku.js";

type SudokuValues = readonly (number | undefined)[];

const houseNames = ["row", "column", "box"] as const;

/** Each number the Child can see that rules a digit out, under the first house that shows it. */
const listSeenNumbers = (
  index: number,
  sudoku: Sudoku,
  values: SudokuValues,
): { name: string; digits: number[] }[] => {
  const seen = new Set<number>();
  return listSudokuHouses(index, sudoku).map((cells, house) => {
    const digits = cells
      .flatMap((cell) => values[cell] ?? [])
      .filter((digit) => !seen.has(digit))
      .toSorted((first, second) => first - second);
    digits.forEach((digit) => seen.add(digit));
    return { name: houseNames[house], digits };
  });
};

const canTake = (
  digit: number,
  index: number,
  sudoku: Sudoku,
  values: SudokuValues,
): boolean =>
  values[index] === undefined &&
  listSudokuHouses(index, sudoku).every((cells) =>
    cells.every((cell) => values[cell] !== digit),
  );

const explainPlace = (
  index: number,
  sudoku: Sudoku,
  values: SudokuValues,
): string => {
  const { solution } = sudoku.cells[index];
  const answer = String(solution);
  const seen = listSeenNumbers(index, sudoku, values);
  const seenCount = seen.reduce(
    (total, { digits }) => total + digits.length,
    0,
  );
  if (seenCount === sudoku.size - 1) {
    const clues = seen
      .filter(({ digits }) => digits.length > 0)
      .map(
        ({ name, digits }) =>
          `its ${name} has ${listInWords(digits.map(String))}`,
      );
    return `Look at what is already there: ${clues.join("; ")}. The only number left is ${answer}.`;
  }
  const onlyHome = listSudokuHouses(index, sudoku).findIndex((cells) =>
    cells.every(
      (cell) => cell === index || !canTake(solution, cell, sudoku, values),
    ),
  );
  return onlyHome === -1
    ? `Every row, column and box needs one ${answer}, and there isn't one in this row, column or box yet.`
    : `This ${houseNames[onlyHome]} still needs its ${answer}, and none of its other empty squares can take it.`;
};

/** Why a number belongs in its square, from the numbers showing just before it went in. */
export const explainSudokuSquare = (
  yearGroup: YearGroup,
  index: number,
  sudoku: Sudoku,
  values: SudokuValues,
): string => {
  const { solution, fact } = sudoku.cells[index];
  return joinSentences([
    fact === undefined
      ? ""
      : explainNumberFact(numberFactSkillByYear[yearGroup], fact, solution),
    explainPlace(index, sudoku, values),
  ]);
};

export const explainSudokuMisses = (
  tried: readonly number[],
  index: number,
  sudoku: Sudoku,
  values: SudokuValues,
): string => {
  const houses = listSudokuHouses(index, sudoku);
  const { fact, solution } = sudoku.cells[index];
  return joinSentences(
    tried.map((digit) => {
      const clash = houses.findIndex((cells) =>
        cells.some((cell) => values[cell] === digit),
      );
      if (clash !== -1) {
        return `There is already a ${String(digit)} in this ${houseNames[clash]}, and a number can't be there twice.`;
      }
      if (fact !== undefined) {
        return `The sum ${fact} makes ${String(solution)}, not ${String(digit)}.`;
      }
      const home = houses[0].find(
        (cell) => sudoku.cells[cell].solution === digit,
      );
      return `The ${String(digit)} for this row has to go in column ${String(((home ?? index) % sudoku.size) + 1)}, or the grid can't be finished.`;
    }),
  );
};
