import type { YearGroup } from "../../curriculum/skills.js";
import { formatBingoNumber, type BingoCall } from "./bingo.js";
import { joinSentences } from "./step-explanations.js";

const show = formatBingoNumber;

const countInSteps = (step: number, times: number): string =>
  Array.from({ length: times }, (_, index) => show(step * (index + 1))).join(
    ", ",
  );

const explainTimes = (
  yearGroup: YearGroup,
  table: number,
  other: number,
): string[] => {
  const answer = show(table * other);
  if (other === 1) {
    return [`1 lot of ${show(table)} is just ${show(table)}.`];
  }
  const lots = `This means ${show(other)} lots of ${show(table)}.`;
  if (yearGroup === 2 || other <= 5) {
    return [
      lots,
      `Count in ${show(table)}s ${show(other)} times: ${countInSteps(table, other)}.`,
    ];
  }
  if (other === 10) {
    return [
      lots,
      `Multiplying by 10 makes ${show(table)} ten times bigger, which is ${answer}.`,
    ];
  }
  if (other === 9) {
    return [
      lots,
      `10 lots of ${show(table)} is ${show(table * 10)}. Take one lot away: ${show(table * 10)} − ${show(table)} = ${answer}.`,
    ];
  }
  const easy = other > 10 ? 10 : 5;
  const rest = other - easy;
  return [
    lots,
    `Split it into parts you know: ${show(easy)} × ${show(table)} = ${show(easy * table)} and ${show(rest)} × ${show(table)} = ${show(rest * table)}.`,
    `Then ${show(easy * table)} + ${show(rest * table)} = ${answer}.`,
  ];
};

const explainPercent = (percent: number, amount: number): string[] => {
  const half = show(amount / 2);
  const quarter = show(amount / 4);
  const tenth = show(amount / 10);
  const answer = show((percent * amount) / 100);
  switch (percent) {
    case 50:
      return [
        `50% means 50 out of every 100, which is one half. Half of ${show(amount)} is ${answer}.`,
      ];
    case 25:
      return [
        `25% is one quarter, so halve the amount and halve it again: ${show(amount)}, ${half}, ${answer}.`,
      ];
    case 75:
      return [
        `75% is three quarters. Half of ${show(amount)} is ${half}, and a quarter is ${quarter}.`,
        `Add them: ${half} + ${quarter} = ${answer}.`,
      ];
    case 5:
      return [
        `10% is one tenth, so 10% of ${show(amount)} is ${tenth}. 5% is half of 10%, and half of ${tenth} is ${answer}.`,
      ];
    case 10:
      return [
        `10% means 10 out of every 100, which is one tenth. ${show(amount)} ÷ 10 = ${answer}.`,
      ];
    case 15:
      return [
        `10% of ${show(amount)} is ${tenth}, and 5% is half of that, ${show(amount / 20)}.`,
        `15% is the two together: ${tenth} + ${show(amount / 20)} = ${answer}.`,
      ];
    default:
      return [
        `10% of ${show(amount)} is one tenth of it, ${tenth}.`,
        `${show(percent)}% is ${show(percent / 10)} lots of 10%, and ${show(percent / 10)} × ${tenth} = ${answer}.`,
      ];
  }
};

const placesMoved: Readonly<Record<number, string>> = {
  10: "one place",
  100: "two places",
  1000: "three places",
};

/** How to work out one call, from its own numbers. */
export const explainBingoCall = (
  yearGroup: YearGroup,
  { text, answer, working }: BingoCall,
): string => {
  switch (working.kind) {
    case "take-away": {
      const { start, taken } = working;
      const steps = Array.from({ length: taken }, (_, index) =>
        show(start - index - 1),
      ).join(", ");
      return `Start at ${show(start)} and count back ${show(taken)}: ${steps}. You land on ${show(answer)}.`;
    }
    case "times":
      return joinSentences(
        explainTimes(yearGroup, working.table, working.other),
      );
    case "divide": {
      const { whole, table } = working;
      return yearGroup === 2
        ? `This asks how many ${show(table)}s make ${show(whole)}. Count in ${show(table)}s: ${countInSteps(table, answer)}. That is ${show(answer)} ${answer === 1 ? "jump" : "jumps"}.`
        : `Dividing undoes multiplying, so ask how many ${show(table)}s make ${show(whole)}. ${show(answer)} × ${show(table)} = ${show(whole)}, so ${text} = ${show(answer)}.`;
    }
    case "power": {
      const { base, exponent } = working;
      return exponent === 2
        ? `Squared means a number multiplied by itself. ${show(base)} × ${show(base)} = ${show(answer)}, so a square with sides of ${show(base)} has an area of ${show(answer)}.`
        : `Cubed means a number multiplied by itself, then by itself again. ${show(base)} × ${show(base)} = ${show(base * base)}, and ${show(base * base)} × ${show(base)} = ${show(answer)}.`;
    }
    case "power-of-ten": {
      const { shown, multiplier } = working;
      return `Multiplying by ${show(multiplier)} makes each digit worth ${show(multiplier)} times as much. The digits all move ${placesMoved[multiplier]} to the left, so ${show(shown)} becomes ${show(answer)}.`;
    }
    case "percent":
      return joinSentences(explainPercent(working.percent, working.amount));
  }
};

const describeMiss = (picked: number, answer: number): string =>
  `${show(picked)} is ${show(Math.round(Math.abs(picked - answer) * 100) / 100)} too ${picked > answer ? "big" : "small"}.`;

const explainMiss = (picked: number, { answer, working }: BingoCall) => {
  switch (working.kind) {
    case "take-away":
      return `${show(picked)} is ${show(Math.abs(picked - answer))} too ${picked > answer ? "many" : "few"}, because ${show(picked)} + ${show(working.taken)} makes ${show(picked + working.taken)}, not ${show(working.start)}.`;
    case "times": {
      const lots = picked / working.table;
      return Number.isInteger(lots)
        ? `${show(picked)} is ${show(lots)} ${lots === 1 ? "lot" : "lots"} of ${show(working.table)}, not ${show(working.other)} lots.`
        : `${show(picked)} isn't in the ${show(working.table)} times table.`;
    }
    case "divide":
      return `${show(picked)} × ${show(working.table)} = ${show(picked * working.table)}, not ${show(working.whole)}.`;
    case "power":
      return picked === working.base * working.exponent
        ? `${show(picked)} is ${show(working.base)} × ${show(working.exponent)}, but the small ${show(working.exponent)} doesn't mean times ${show(working.exponent)}.`
        : describeMiss(picked, answer);
    case "power-of-ten": {
      const scale = picked / working.shown;
      return scale in placesMoved
        ? `${show(picked)} is ${show(working.shown)} × ${show(scale)}, so its digits moved the wrong number of places.`
        : `${show(picked)} doesn't keep the digits of ${show(working.shown)}. Only their places change.`;
    }
    case "percent": {
      const percent = (picked / working.amount) * 100;
      return Number.isInteger(percent) && percent <= 100
        ? `${show(picked)} is ${show(percent)}% of ${show(working.amount)}, not ${show(working.percent)}%.`
        : describeMiss(picked, answer);
    }
  }
};

export const explainBingoMisses = (
  picked: readonly number[],
  call: BingoCall,
): string => joinSentences(picked.map((number) => explainMiss(number, call)));
