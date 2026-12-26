import type { YearGroup } from "../../curriculum/skills.js";
import {
  formatPyramidNumber,
  type NumberPyramidWorking,
} from "./number-pyramid.js";
import { joinSentences, listInWords } from "./step-explanations.js";

type UnitsPerWhole = 1 | 100;

const columnNames: readonly (readonly [number, string])[] = [
  [1000, "thousands"],
  [100, "hundreds"],
  [10, "tens"],
  [1, "ones"],
];

const readColumn = (value: number, column: number) =>
  (Math.floor(value / column) % 10) * column;

const addInColumns = (
  left: number,
  right: number,
  show: (value: number) => string,
): string => {
  const sums = columnNames.flatMap(([column, name]) => {
    const [first, second] = [
      readColumn(left, column),
      readColumn(right, column),
    ];
    return first + second === 0
      ? []
      : [`${name} ${show(first)} + ${show(second)} = ${show(first + second)}`];
  });
  return sums.length === 1
    ? `${show(left)} + ${show(right)} = ${show(left + right)}.`
    : `Add each column: ${sums.join(", ")}. Altogether that makes ${show(left + right)}.`;
};

const roundToThousand = (value: number) => Math.round(value / 1000) * 1000;

const explainAdding = (
  yearGroup: YearGroup,
  left: number,
  right: number,
  show: (value: number) => string,
): string => {
  const sum = `${show(left)} + ${show(right)} = ${show(left + right)}`;
  switch (yearGroup) {
    case 1: {
      const larger = Math.max(left, right);
      const smaller = Math.min(left, right);
      const steps = Array.from({ length: smaller }, (_, index) =>
        show(larger + index + 1),
      ).join(", ");
      return `Start at ${show(larger)} and count on ${show(smaller)}: ${steps}.`;
    }
    case 2:
    case 3:
    case 4:
      return addInColumns(left, right, show);
    case 5:
      return `Line up the decimal points, or think in hundredths: ${formatPyramidNumber(left, 1)} hundredths + ${formatPyramidNumber(right, 1)} hundredths = ${formatPyramidNumber(left + right, 1)} hundredths. So ${sum}.`;
    case 6:
      return `${sum}. Rounding shows that this is sensible: ${show(roundToThousand(left))} + ${show(roundToThousand(right))} = ${show(roundToThousand(left) + roundToThousand(right))}.`;
  }
};

/** Why a number belongs on its brick, from the bricks showing just before it went in. */
export const explainBrick = (
  yearGroup: YearGroup,
  value: number,
  working: NumberPyramidWorking | undefined,
  unitsPerWhole: UnitsPerWhole,
): string => {
  const show = (units: number) => formatPyramidNumber(units, unitsPerWhole);
  if (working === undefined) {
    return `When the bricks around it are filled in, ${show(value)} is the only number that makes the sums work. Next time, start with a brick that has two numbers under it.`;
  }
  if (working.kind === "add") {
    const { left, right } = working;
    return joinSentences([
      yearGroup === 1
        ? `The two bricks under it are ${show(left)} and ${show(right)}. Add them together.`
        : `A brick is the two bricks under it added together, and they are ${show(left)} and ${show(right)}.`,
      explainAdding(yearGroup, left, right, show),
    ]);
  }
  const { whole, part } = working;
  if (yearGroup === 1) {
    return `The brick above is ${show(whole)}. The brick beside this one is ${show(part)}. ${show(whole)} − ${show(part)} = ${show(value)}, and ${show(value)} + ${show(part)} = ${show(whole)}.`;
  }
  return joinSentences([
    `The brick above is ${show(whole)}, and the brick beside this one is ${show(part)}.`,
    `Those two side by side must add up to ${show(whole)}, so take away: ${show(whole)} − ${show(part)} = ${show(value)}.`,
    `Check by adding: ${show(value)} + ${show(part)} = ${show(whole)}.`,
  ]);
};

const columnsByUnits: Record<
  UnitsPerWhole,
  Readonly<Partial<Record<number, string>>>
> = {
  1: { 10: "tens", 100: "hundreds", 1000: "thousands", 10000: "ten thousands" },
  100: { 1: "hundredths", 10: "tenths", 100: "ones", 1000: "tens" },
};

const explainMiss = (
  tried: number,
  value: number,
  working: NumberPyramidWorking | undefined,
  unitsPerWhole: UnitsPerWhole,
): string => {
  const show = (units: number) => formatPyramidNumber(units, unitsPerWhole);
  if (working?.kind === "add") {
    const { left, right } = working;
    if (tried === Math.abs(left - right)) {
      return `${show(tried)} comes from taking away, but the two bricks underneath are added.`;
    }
    if (tried === left || tried === right) {
      return `${show(tried)} is only one of the bricks underneath. This brick needs both of them added together.`;
    }
  }
  if (working?.kind === "subtract") {
    const { whole, part } = working;
    if (tried === whole + part) {
      return `${show(tried)} comes from adding, but the brick above is already the total.`;
    }
    if (tried === whole || tried === part) {
      return `${show(tried)} is the brick ${tried === whole ? "above" : "beside"} this one, not what is left.`;
    }
  }
  const difference = Math.abs(tried - value);
  const size = `${show(tried)} is ${show(difference)} too ${tried > value ? "big" : "small"}`;
  const column = columnsByUnits[unitsPerWhole][difference];
  return column === undefined
    ? `${size}.`
    : `${size}, so the slip is in the ${column}.`;
};

export const explainBrickMisses = (
  tried: readonly number[],
  value: number,
  working: NumberPyramidWorking | undefined,
  unitsPerWhole: UnitsPerWhole,
): string => {
  const sum =
    working?.kind === "add"
      ? `The bricks to add were ${listInWords([working.left, working.right].map((units) => formatPyramidNumber(units, unitsPerWhole)))}.`
      : "";
  return joinSentences([
    ...tried.map((number) =>
      explainMiss(number, value, working, unitsPerWhole),
    ),
    sum,
  ]);
};
