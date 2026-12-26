import type { YearGroup } from "./skills.js";

export const numberFactSkillIds = [
  "maths.number-bonds-10",
  "maths.add-subtract-facts-to-20",
  "maths.times-tables-3-4-8",
  "maths.times-tables-to-12",
  "maths.multiply-divide-by-10-100-1000",
  "maths.order-of-operations",
] as const;

export type NumberFactSkillId = (typeof numberFactSkillIds)[number];

export const numberFactSkillByYear: Record<YearGroup, NumberFactSkillId> = {
  1: "maths.number-bonds-10",
  2: "maths.add-subtract-facts-to-20",
  3: "maths.times-tables-3-4-8",
  4: "maths.times-tables-to-12",
  5: "maths.multiply-divide-by-10-100-1000",
  6: "maths.order-of-operations",
};

export const smallestFactAnswer = 1;
export const largestFactAnswer = 9;

const listWholeNumbers = (smallest: number, largest: number): number[] =>
  Array.from(
    { length: Math.max(0, largest - smallest + 1) },
    (_, offset) => smallest + offset,
  );

const listBondFacts = (answer: number): string[] => [
  ...listWholeNumbers(1, answer - 1).map(
    (left) => `${String(left)} + ${String(answer - left)}`,
  ),
  ...listWholeNumbers(answer + 1, 10).map(
    (whole) => `${String(whole)} − ${String(whole - answer)}`,
  ),
];

const listFactsTo20 = (answer: number): string[] =>
  listWholeNumbers(11, 20).map(
    (whole) => `${String(whole)} − ${String(whole - answer)}`,
  );

const listTimesTableFacts = (
  answer: number,
  tables: readonly number[],
): string[] => [
  ...tables.map((table) => `${String(table * answer)} ÷ ${String(table)}`),
  ...tables.flatMap((table) =>
    answer % table === 0 && answer > table
      ? [`${String(table)} × ${String(answer / table)}`]
      : [],
  ),
];

const listPlaceValueFacts = (answer: number): string[] => [
  `${String(answer * 10)} ÷ 10`,
  `${String(answer * 100)} ÷ 100`,
  `${String(answer * 1000)} ÷ 1000`,
  `0.${String(answer)} × 10`,
  `0.0${String(answer)} × 100`,
];

const smallFactors = listWholeNumbers(2, 5);

const listOrderOfOperationsFacts = (answer: number): string[] =>
  smallFactors.flatMap((left) =>
    smallFactors.flatMap((right) => {
      const product = left * right;
      const facts: string[] = [];
      if (product < answer) {
        facts.push(
          `${String(answer - product)} + ${String(left)} × ${String(right)}`,
        );
      }
      if (product > answer) {
        facts.push(
          `${String(left)} × ${String(right)} − ${String(product - answer)}`,
        );
      }
      if (right <= 3 && answer * right > left) {
        facts.push(
          `(${String(answer * right - left)} + ${String(left)}) ÷ ${String(right)}`,
        );
      }
      return facts;
    }),
  );

const factListers: Record<NumberFactSkillId, (answer: number) => string[]> = {
  "maths.number-bonds-10": listBondFacts,
  "maths.add-subtract-facts-to-20": listFactsTo20,
  "maths.times-tables-3-4-8": (answer) =>
    listTimesTableFacts(answer, [3, 4, 8]),
  "maths.times-tables-to-12": (answer) =>
    listTimesTableFacts(answer, [6, 7, 9, 11, 12]),
  "maths.multiply-divide-by-10-100-1000": listPlaceValueFacts,
  "maths.order-of-operations": listOrderOfOperationsFacts,
};

export const listNumberFacts = (
  skillId: NumberFactSkillId,
  answer: number,
): string[] => factListers[skillId](answer);

export const buildNumberFact = (
  skillId: NumberFactSkillId,
  answer: number,
  random: () => number,
): string => {
  const facts = listNumberFacts(skillId, answer);
  return facts[Math.floor(random() * facts.length)];
};

const countFrom = (start: number, count: number, step: 1 | -1): string =>
  Array.from({ length: count }, (_, index) =>
    String(start + step * (index + 1)),
  ).join(", ");

const placesMoved: Readonly<Record<number, string>> = {
  10: "one place",
  100: "two places",
  1000: "three places",
};

const explainMixedFact = (fact: string): string | undefined => {
  const brackets = /^\((\d+) \+ (\d+)\) ÷ (\d+)$/.exec(fact);
  if (brackets !== null) {
    const [left, right, divisor] = brackets.slice(1).map(Number);
    const inside = left + right;
    return `Work out the brackets first: ${String(left)} + ${String(right)} = ${String(inside)}. Then divide: ${String(inside)} ÷ ${String(divisor)} = ${String(inside / divisor)}.`;
  }
  const adding = /^(\d+) \+ (\d+) × (\d+)$/.exec(fact);
  if (adding !== null) {
    const [start, left, right] = adding.slice(1).map(Number);
    const product = left * right;
    return `Multiply before you add: ${String(left)} × ${String(right)} = ${String(product)}. Then ${String(start)} + ${String(product)} = ${String(start + product)}.`;
  }
  const subtracting = /^(\d+) × (\d+) − (\d+)$/.exec(fact);
  if (subtracting !== null) {
    const [left, right, taken] = subtracting.slice(1).map(Number);
    const product = left * right;
    return `Multiply before you subtract: ${String(left)} × ${String(right)} = ${String(product)}. Then ${String(product)} − ${String(taken)} = ${String(product - taken)}.`;
  }
  return undefined;
};

/** How to work out one of the sums above, in words for the Year that practises it. */
export const explainNumberFact = (
  skillId: NumberFactSkillId,
  fact: string,
  answer: number,
): string => {
  const mixed = explainMixedFact(fact);
  if (mixed !== undefined) {
    return mixed;
  }
  const [leftText, operator, rightText] = fact.split(" ");
  const left = Number(leftText);
  const right = Number(rightText);
  if (skillId === "maths.multiply-divide-by-10-100-1000") {
    return operator === "×"
      ? `Multiplying by ${rightText} moves every digit ${placesMoved[right]} to the left, so ${fact} = ${String(answer)}.`
      : `Dividing by ${rightText} moves every digit ${placesMoved[right]} to the right, so ${fact} = ${String(answer)}.`;
  }
  switch (operator) {
    case "+": {
      const larger = Math.max(left, right);
      const smaller = Math.min(left, right);
      return `Start at ${String(larger)} and count on ${String(smaller)}: ${countFrom(larger, smaller, 1)}.`;
    }
    case "−": {
      if (left <= 10) {
        return `Start at ${leftText} and count back ${rightText}: ${countFrom(left, right, -1)}.`;
      }
      const toTen = left - 10;
      return `Go back to 10 first: ${leftText} − ${String(toTen)} = 10. Take away ${String(right - toTen)} more to get ${String(answer)}.`;
    }
    case "×":
      return `${fact} means ${leftText} lots of ${rightText}, which make ${String(answer)}.`;
    default:
      return `${fact} asks how many ${rightText}s make ${leftText}. ${String(answer)} × ${rightText} = ${leftText}, so the answer is ${String(answer)}.`;
  }
};
