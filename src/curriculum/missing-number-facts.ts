import type { AnswerExplanation } from "./answer-explanations.js";
import { listWholeNumbers } from "./counting-to-20.js";
import { formatNumber, roundToThousandths } from "./number-format.js";

export const numberFactDifficulties = [1, 2, 3] as const;
export type NumberFactDifficulty = (typeof numberFactDifficulties)[number];
export type NumberFactYear = 3 | 4 | 5 | 6;

export interface MissingNumberQuestion extends AnswerExplanation {
  sentence: string;
  answer: number;
  slips: number[];
}

const factors = listWholeNumbers(1, 12);

const buildQuestion = (
  sentence: string,
  answer: number,
  slips: readonly number[],
  explanation: AnswerExplanation,
): MissingNumberQuestion => ({
  sentence,
  answer: roundToThousandths(answer),
  slips: [...new Set(slips.map(roundToThousandths))].filter(
    (slip) => slip !== roundToThousandths(answer) && slip > 0,
  ),
  ...explanation,
});

const describeGroups = (count: number, size: number): string =>
  `${String(count)} ${count === 1 ? "group" : "groups"} of ${String(size)}`;

/** Finds a times table answer from the fact just before it. */
const describeTableStep = (factor: number, table: number): string =>
  factor === 1
    ? `One group of ${String(table)} is just ${String(table)}.`
    : `If you know ${String(factor - 1)} × ${String(table)} = ${String((factor - 1) * table)}, add one more ${String(table)} to get ${String(factor * table)}.`;

const describeCountUp = (factor: number, table: number): string =>
  listWholeNumbers(1, factor)
    .map((count) => String(count * table))
    .join(", ");

const explainTableFact = (
  factor: number,
  table: number,
): AnswerExplanation => ({
  whyRight: `${String(factor)} × ${String(table)} means ${describeGroups(factor, table)}, which makes ${String(factor * table)}. ${describeTableStep(factor, table)}`,
  whyNot: `Count up in ${String(table)}s and stop after ${String(factor)} ${factor === 1 ? "jump" : "jumps"}: ${describeCountUp(factor, table)}. One jump too many or too few, or counting on in ones, lands on a different number.`,
});

const explainMissingFactor = (
  factor: number,
  table: number,
): AnswerExplanation => ({
  whyRight: `The missing number tells you how many ${String(table)}s make ${String(factor * table)}. Count up in ${String(table)}s: ${describeCountUp(factor, table)}. That is ${String(factor)} ${factor === 1 ? "jump" : "jumps"}, so ${String(table)} × ${String(factor)} = ${String(factor * table)}.`,
  whyNot: `Try another number in the gap and the sum doesn't work. ${String(table)} × ${String(factor + 1)} = ${String(table * (factor + 1))}, which is more than ${String(factor * table)}${factor > 1 ? `, and ${String(table)} × ${String(factor - 1)} = ${String(table * (factor - 1))}, which is less` : ""}.`,
});

const explainDivision = (factor: number, table: number): AnswerExplanation => ({
  whyRight: `Dividing undoes multiplying. ${String(factor)} × ${String(table)} = ${String(factor * table)}, so ${String(factor * table)} shared into groups of ${String(table)} makes ${describeGroups(factor, table)}.`,
  whyNot: `Check by multiplying back: only ${String(factor)} × ${String(table)} makes ${String(factor * table)}. ${String(factor + 1)} × ${String(table)} is ${String((factor + 1) * table)}, which is too much${factor > 1 ? `, and ${String(factor - 1)} × ${String(table)} is ${String((factor - 1) * table)}, which isn't enough` : ""}.`,
});

const describePlaces = (power: number): string => {
  const places = Math.round(Math.log10(power));
  return `${String(places)} ${places === 1 ? "place" : "places"}`;
};

const explainPowerOfTen = (
  number: number,
  power: number,
  isMultiplying: boolean,
  answer: number,
): AnswerExplanation => ({
  whyRight: `${isMultiplying ? "Multiplying" : "Dividing"} by ${formatNumber(power)} moves every digit ${describePlaces(power)} to the ${isMultiplying ? "left, so each digit is worth more" : "right, so each digit is worth less"}. That turns ${formatNumber(number)} into ${formatNumber(answer)}.`,
  whyNot: `The digits have to move exactly ${describePlaces(power)}. Moving them one place too far or not far enough makes an answer ten times too big or too small. ${isMultiplying ? "Multiplying" : "Dividing"} is different from adding ${formatNumber(power)}${isMultiplying ? "" : " or multiplying by it"}, too.`,
});

const buildTableFacts = (table: number): MissingNumberQuestion[] =>
  factors.flatMap((factor) => {
    const product = table * factor;
    return [
      buildQuestion(
        `${String(factor)} × ${String(table)} = ?`,
        product,
        [
          product + table,
          product - table,
          product + 1,
          (factor + 1) * (table + 1),
        ],
        explainTableFact(factor, table),
      ),
      buildQuestion(
        `${String(table)} × ? = ${String(product)}`,
        factor,
        [factor + 1, factor - 1, product - table, factor + 2, factor + 3],
        explainMissingFactor(factor, table),
      ),
    ];
  });

const buildDivisionFacts = (table: number): MissingNumberQuestion[] =>
  factors.map((factor) =>
    buildQuestion(
      `${String(table * factor)} ÷ ${String(table)} = ?`,
      factor,
      [factor + 1, factor - 1, table, factor + 2, factor + 3],
      explainDivision(factor, table),
    ),
  );

const buildSquareFacts = () =>
  factors.map((number) =>
    buildQuestion(
      `${String(number)}² = ?`,
      number * number,
      [
        number * 2,
        (number + 1) ** 2,
        (number - 1) ** 2,
        number * number + number,
        number * number + 2,
      ],
      {
        whyRight: `The small ² means squared: multiply the number by itself. ${String(number)} × ${String(number)} = ${String(number * number)}. It is called square because ${String(number)} rows of ${String(number)} make a square.`,
        whyNot: `Squaring isn't the same as doubling: ${String(number)} × 2 is ${String(number * 2)}, but ${String(number)}² is ${String(number)} × ${String(number)}. The square number after it is ${String(number + 1)}² = ${String((number + 1) ** 2)}.`,
      },
    ),
  );

const buildCubeFacts = () =>
  listWholeNumbers(1, 5).map((number) =>
    buildQuestion(
      `${String(number)}³ = ?`,
      number ** 3,
      [number * 3, number ** 2, (number + 1) ** 3, number ** 3 + number],
      {
        whyRight: `The small ³ means cubed: use the number three times in a multiplication. ${String(number)} × ${String(number)} = ${String(number ** 2)}, then ${String(number ** 2)} × ${String(number)} = ${String(number ** 3)}. A cube ${String(number)} blocks long, wide and tall needs ${String(number ** 3)} blocks.`,
        whyNot: `Cubing isn't multiplying by 3: ${String(number)} × 3 is ${String(number * 3)}. It isn't squaring either: ${String(number)}² is ${String(number ** 2)}, which still needs multiplying by ${String(number)} once more.`,
      },
    ),
  );

const isThousandths = (value: number) =>
  value >= 0.001 && Math.abs(value * 1000 - Math.round(value * 1000)) < 1e-9;

const buildPowerOfTenFacts = () =>
  [4.7, 36, 0.58, 125, 2.5, 7.04, 63, 0.9].flatMap((number) =>
    [10, 100, 1000].flatMap((power) => {
      const shownNumber = formatNumber(number);
      const shownPower = formatNumber(power);
      const multiplied = number * power;
      const divided = number / power;
      return [
        ...(isThousandths(multiplied)
          ? [
              buildQuestion(
                `${shownNumber} × ${shownPower} = ?`,
                multiplied,
                [multiplied * 10, multiplied / 10, number + power],
                explainPowerOfTen(number, power, true, multiplied),
              ),
            ]
          : []),
        ...(isThousandths(divided)
          ? [
              buildQuestion(
                `${shownNumber} ÷ ${shownPower} = ?`,
                divided,
                [divided / 10, divided * 10, number * power],
                explainPowerOfTen(number, power, false, divided),
              ),
            ]
          : []),
      ];
    }),
  );

const orderTriples: readonly [number, number, number][] = [
  [3, 4, 5],
  [2, 6, 3],
  [10, 2, 4],
  [5, 3, 6],
  [8, 2, 7],
  [4, 5, 2],
  [6, 3, 8],
  [9, 4, 2],
];

const buildOrderOfOperations = (withBrackets: boolean) =>
  orderTriples.map(([first, second, third]) =>
    withBrackets
      ? buildQuestion(
          `(${String(first)} + ${String(second)}) × ${String(third)} = ?`,
          (first + second) * third,
          [
            first + second * third,
            first * second + third,
            (first + second) * third + third,
          ],
          {
            whyRight: `Brackets always come first. ${String(first)} + ${String(second)} = ${String(first + second)}, then ${String(first + second)} × ${String(third)} = ${String((first + second) * third)}.`,
            whyNot: `Without the brackets you would multiply first: ${String(second)} × ${String(third)} = ${String(second * third)}, then add ${String(first)} to get ${String(first + second * third)}. The brackets change the order, so the ${String(first)} has to be multiplied by ${String(third)} as well.`,
          },
        )
      : buildQuestion(
          `${String(first)} + ${String(second)} × ${String(third)} = ?`,
          first + second * third,
          [
            (first + second) * third,
            first * second + third,
            first + second + third,
          ],
          {
            whyRight: `Multiplication comes before addition, even when it is written second. ${String(second)} × ${String(third)} = ${String(second * third)}, then ${String(first)} + ${String(second * third)} = ${String(first + second * third)}.`,
            whyNot: `Working from left to right gives ${String(first)} + ${String(second)} = ${String(first + second)}, then ${String(first + second)} × ${String(third)} = ${String((first + second) * third)}. That would only be right with brackets round the addition: (${String(first)} + ${String(second)}) × ${String(third)}.`,
          },
        ),
  );

const buildTakeAwayDivision = () =>
  orderTriples.map(([first, second, third]) => {
    const dividend = second * third;
    const start = first + dividend;
    return buildQuestion(
      `${String(start + 10)} − ${String(dividend)} ÷ ${String(third)} = ?`,
      start + 10 - second,
      [
        (start + 10 - dividend) / third,
        start + 10 - dividend,
        start + 10 - third,
      ],
      {
        whyRight: `Division comes before subtraction. ${String(dividend)} ÷ ${String(third)} = ${String(second)}, then ${String(start + 10)} − ${String(second)} = ${String(start + 10 - second)}.`,
        whyNot: `Taking away first gives ${String(start + 10)} − ${String(dividend)} = ${String(start + 10 - dividend)}, but the division has to be done before the subtraction. Only then do you know how much to take away: ${String(second)}, not ${String(dividend)} or ${String(third)}.`,
      },
    );
  });

export const buildNumberFactQuestions = (
  year: NumberFactYear,
  difficulty: NumberFactDifficulty,
): MissingNumberQuestion[] => {
  const plans: Record<
    NumberFactYear,
    Record<NumberFactDifficulty, () => MissingNumberQuestion[]>
  > = {
    3: {
      1: () => [...buildTableFacts(3), ...buildTableFacts(4)],
      2: () => buildTableFacts(8),
      3: () => [3, 4, 8].flatMap(buildDivisionFacts),
    },
    4: {
      1: () => [...buildTableFacts(6), ...buildTableFacts(7)],
      2: () => [9, 11, 12].flatMap(buildTableFacts),
      3: () => [6, 7, 9, 12].flatMap(buildDivisionFacts),
    },
    5: {
      1: buildSquareFacts,
      2: buildCubeFacts,
      3: buildPowerOfTenFacts,
    },
    6: {
      1: () => buildOrderOfOperations(false),
      2: () => buildOrderOfOperations(true),
      3: buildTakeAwayDivision,
    },
  };
  return plans[year][difficulty]();
};
