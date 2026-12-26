import type { YearGroup } from "../../curriculum/skills.js";
import {
  describeTrailDirection,
  formatTrailNumber,
  type NumberTrail,
} from "./number-trail.js";
import { capitalise, joinSentences } from "./step-explanations.js";

const show = formatTrailNumber;

// A minus sign straight after an operator is hard to read, so a number below
// zero is only ever written first in a sum here.
const writeJump = (from: number, by: number): string =>
  `${show(from)} ${by > 0 ? "+" : "−"} ${show(Math.abs(by))} = ${show(from + by)}`;

/** Why a number belongs in its square, from the squares showing just before it went in. */
export const explainTrailSquare = (
  yearGroup: YearGroup,
  { values, sequence }: Pick<NumberTrail, "values" | "sequence">,
  index: number,
  known: readonly boolean[],
): string => {
  const { step } = sequence;
  const value = values[index];
  const rule = `${capitalise(describeTrailDirection(sequence))}.`;
  if (known[index - 1]) {
    return joinSentences([
      rule,
      `The square before is ${show(values[index - 1])}, and ${writeJump(values[index - 1], step)}.`,
      yearGroup <= 3
        ? ""
        : `Check it by going the other way: ${writeJump(value, -step)}.`,
    ]);
  }
  if (known[index + 1]) {
    return joinSentences([
      rule,
      `The square after is ${show(values[index + 1])}, so go one jump back: ${writeJump(values[index + 1], -step)}.`,
    ]);
  }
  const before = known.lastIndexOf(true, index);
  const jumps = index - before;
  return joinSentences([
    rule,
    `This square is ${String(jumps)} jumps after ${show(values[before])}.`,
    `${String(jumps)} jumps of ${show(Math.abs(step))} make ${show(Math.abs(step) * jumps)}, and ${writeJump(values[before], step * jumps)}.`,
  ]);
};

const explainMiss = (
  tried: number,
  value: number,
  { step }: NumberTrail["sequence"],
): string => {
  const jumps = (tried - value) / step;
  const size = Math.abs(jumps);
  if (Number.isInteger(jumps) && size <= 10) {
    return `${show(tried)} is ${size === 1 ? "one jump" : `${String(size)} jumps`} too ${jumps > 0 ? "far along" : "early"} in the count.`;
  }
  return `${show(tried)} is ${show(Math.abs(tried - value))} too ${tried > value ? "big" : "small"}, so the trail never lands on it here.`;
};

export const explainTrailMisses = (
  tried: readonly number[],
  value: number,
  sequence: NumberTrail["sequence"],
): string =>
  joinSentences(tried.map((number) => explainMiss(number, value, sequence)));
