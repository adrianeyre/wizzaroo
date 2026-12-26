import { listWholeNumbers } from "./counting-to-20.js";
import { formatNumber } from "./number-format.js";
import {
  buildNumberQuestion,
  type PictureQuestion,
  type PictureQuestionDifficulty,
} from "./picture-questions.js";

export type SharePicture =
  | { kind: "groups"; groupCount: number; perGroup: number }
  | { kind: "share"; total: number; groupCount: number }
  | { kind: "array"; rows: number; columns: number }
  | { kind: "pairs" }
  | { kind: "ratio"; groupCount: number; first: number; second: number }
  | { kind: "scale"; length: number; factor: number; isFactorAsked: boolean }
  | { kind: "parts"; total: number; firstParts: number; secondParts: number };

export type FairShareQuestion = PictureQuestion<SharePicture>;

export type FairShareYear = 1 | 2 | 6;

/** Counting up in equal groups, as in 5 + 5 + 5, for as many as fit to read. */
const describeRepeatedAdding = (groupCount: number, perGroup: number) =>
  Array.from({ length: groupCount }, () => formatNumber(perGroup)).join(" + ");

const buildDouble = (number: number): FairShareQuestion =>
  buildNumberQuestion(
    `Double ${formatNumber(number)} is ?`,
    { kind: "groups", groupCount: 2, perGroup: number },
    number * 2,
    [number, number * 2 + 1, number * 2 - 1, number + 2, number * 2 + 2],
    "",
    {
      whyRight: `Double means two lots of the same number. ${formatNumber(number)} + ${formatNumber(number)} = ${formatNumber(number * 2)}.`,
      whyNot:
        "To double, add the number to itself, once. Then count every one with care.",
    },
  );

const buildGroups = (groupCount: number, perGroup: number): FairShareQuestion =>
  buildNumberQuestion(
    `${formatNumber(groupCount)} groups of ${formatNumber(perGroup)} make ?`,
    { kind: "groups", groupCount, perGroup },
    groupCount * perGroup,
    [
      groupCount + perGroup,
      groupCount * perGroup + 1,
      groupCount * perGroup - 1,
      (groupCount - 1) * perGroup,
      (groupCount + 1) * perGroup,
    ],
    "",
    {
      whyRight: `Each group has ${formatNumber(perGroup)}. Add them up: ${describeRepeatedAdding(groupCount, perGroup)} = ${formatNumber(groupCount * perGroup)}.`,
      whyNot: `Every group must be counted once. We add ${formatNumber(perGroup)} again and again, ${formatNumber(groupCount)} times.`,
    },
  );

const buildTimes = (groupCount: number, table: number): FairShareQuestion =>
  buildNumberQuestion(
    `${formatNumber(groupCount)} × ${formatNumber(table)} = ?`,
    { kind: "groups", groupCount, perGroup: table },
    groupCount * table,
    [
      groupCount + table,
      (groupCount + 1) * table,
      (groupCount - 1) * table,
      groupCount * table + 1,
      groupCount * table - 1,
    ],
    "",
    {
      whyRight: `${formatNumber(groupCount)} × ${formatNumber(table)} means ${formatNumber(groupCount)} groups of ${formatNumber(table)}. ${describeRepeatedAdding(groupCount, table)} = ${formatNumber(groupCount * table)}.`,
      whyNot: `The sign × means times, so we count groups. Adding ${formatNumber(groupCount)} and ${formatNumber(table)} is not the same, and one group too many or too few changes the answer.`,
    },
  );

const buildArray = (rows: number, columns: number): FairShareQuestion =>
  buildNumberQuestion(
    `${formatNumber(rows)} rows of ${formatNumber(columns)} fish. How many fish?`,
    { kind: "array", rows, columns },
    rows * columns,
    [
      rows + columns,
      rows * columns + 1,
      rows * columns - 1,
      rows * (columns - 1),
      (rows + 1) * columns,
    ],
    "",
    {
      whyRight: `There are ${formatNumber(rows)} rows, with ${formatNumber(columns)} fish in each. ${describeRepeatedAdding(rows, columns)} = ${formatNumber(rows * columns)}.`,
      whyNot:
        "We need every fish in every row. Counting one twice, or missing one, gives a different number.",
    },
  );

const buildSharing = (total: number, groupCount: number): FairShareQuestion =>
  buildNumberQuestion(
    `Share ${formatNumber(total)} pearls equally between ${formatNumber(groupCount)} crabs. How many does each crab get?`,
    { kind: "share", total, groupCount },
    total / groupCount,
    [
      total,
      total / groupCount + 1,
      total / groupCount - 1,
      total - groupCount,
      groupCount,
    ],
    "",
    {
      whyRight: `Each crab gets the same. ${formatNumber(groupCount)} crabs with ${formatNumber(total / groupCount)} pearls each uses all ${formatNumber(total)} pearls.`,
      whyNot: `Fair sharing gives every crab the same, with no pearls left over. Any other number leaves some pearls, or needs more than ${formatNumber(total)}.`,
    },
  );

const buildDivision = (total: number, divisor: number): FairShareQuestion =>
  buildNumberQuestion(
    `${formatNumber(total)} ÷ ${formatNumber(divisor)} = ?`,
    { kind: "share", total, groupCount: divisor },
    total / divisor,
    [
      total - divisor,
      total / divisor + 1,
      total / divisor - 1,
      total + divisor,
      divisor,
    ],
    "",
    {
      whyRight: `${formatNumber(total)} ÷ ${formatNumber(divisor)} asks how many are in each part when ${formatNumber(total)} is shared into ${formatNumber(divisor)} equal parts. ${formatNumber(divisor)} × ${formatNumber(total / divisor)} = ${formatNumber(total)}, so each part has ${formatNumber(total / divisor)}.`,
      whyNot: `The sign ÷ means share equally, not take away or add. You can check a number by multiplying it by ${formatNumber(divisor)}: only the right one makes ${formatNumber(total)}.`,
    },
  );

const buildMissingFactor = (factor: number, table: number): FairShareQuestion =>
  buildNumberQuestion(
    `? × ${formatNumber(table)} = ${formatNumber(factor * table)}`,
    { kind: "array", rows: factor, columns: table },
    factor,
    [factor * table - table, factor + 1, factor - 1, table, factor + 2],
    "",
    {
      whyRight: `We need to know how many groups of ${formatNumber(table)} make ${formatNumber(factor * table)}. ${describeRepeatedAdding(factor, table)} = ${formatNumber(factor * table)}, and that is ${formatNumber(factor)} groups.`,
      whyNot: `Put each number in the gap to check it. Only ${formatNumber(factor)} groups of ${formatNumber(table)} make ${formatNumber(factor * table)}.`,
    },
  );

const buildSwapped = (first: number, table: number): FairShareQuestion =>
  buildNumberQuestion(
    `${formatNumber(first)} × ${formatNumber(table)} = ${formatNumber(table)} × ?`,
    { kind: "array", rows: first, columns: table },
    first,
    [table, first * table, first + 1, first - 1, first + table],
    "",
    {
      whyRight: `You can multiply numbers in any order. ${formatNumber(first)} × ${formatNumber(table)} and ${formatNumber(table)} × ${formatNumber(first)} both make ${formatNumber(first * table)}.`,
      whyNot: `Both sides must make ${formatNumber(first * table)}. The numbers just swap places, so the gap needs the ${formatNumber(first)} that is on the other side.`,
    },
  );

const buildOddOrEven = (answer: number): FairShareQuestion => {
  const isEven = answer % 2 === 0;
  return buildNumberQuestion(
    `Which number is ${isEven ? "even" : "odd"}? Look for an odd one out in the pairs.`,
    { kind: "pairs" },
    answer,
    [answer - 1, answer + 1, answer + 3],
    "",
    isEven
      ? {
          whyRight: `${formatNumber(answer)} makes ${formatNumber(answer / 2)} pairs with none left over. Numbers that make pairs like this are even.`,
          whyNot:
            "The others each have one left without a partner. That makes them odd numbers. Odd numbers end in 1, 3, 5, 7 or 9.",
        }
      : {
          whyRight: `${formatNumber(answer)} makes ${formatNumber((answer - 1) / 2)} pairs, and one is left over. A number with one left over is odd.`,
          whyNot:
            "The others all make pairs with none left over. That makes them even numbers. Even numbers end in 0, 2, 4, 6 or 8.",
        },
  );
};

const buildRatio = (
  first: number,
  second: number,
  groupCount: number,
): FairShareQuestion =>
  buildNumberQuestion(
    `For every ${formatNumber(first)} red ${first === 1 ? "pearl" : "pearls"} there ${second === 1 ? "is" : "are"} ${formatNumber(second)} blue. There are ${formatNumber(first * groupCount)} red pearls. How many blue pearls are there?`,
    { kind: "ratio", groupCount, first, second },
    second * groupCount,
    [
      first * groupCount,
      second + groupCount,
      (first + second) * groupCount,
      second * groupCount + second,
      second * groupCount - second,
      second * groupCount + 1,
    ],
    "",
    {
      whyRight: `${formatNumber(first * groupCount)} red pearls ÷ ${formatNumber(first)} in each group makes ${formatNumber(groupCount)} groups. Each group has ${formatNumber(second)} blue, so ${formatNumber(groupCount)} × ${formatNumber(second)} = ${formatNumber(second * groupCount)} blue pearls.`,
      whyNot: `A ratio grows by multiplying both parts by the same number. Adding instead, counting the red pearls, or counting red and blue together does not keep ${formatNumber(second)} blue for every ${formatNumber(first)} red.`,
    },
  );

const buildScaleUp = (length: number, factor: number): FairShareQuestion =>
  buildNumberQuestion(
    `A model boat is ${formatNumber(length)} cm long. A bigger boat is the same shape, scaled by a factor of ${formatNumber(factor)}. How long is it?`,
    { kind: "scale", length, factor, isFactorAsked: false },
    length * factor,
    [
      length + factor,
      length * factor + length,
      length * factor - length,
      length * factor + 1,
    ],
    " cm",
    {
      whyRight: `A scale factor of ${formatNumber(factor)} makes every length ${formatNumber(factor)} times as long. ${formatNumber(length)} cm × ${formatNumber(factor)} = ${formatNumber(length * factor)} cm.`,
      whyNot: `Scaling means multiplying, not adding. Adding ${formatNumber(factor)} cm, or using one lot of ${formatNumber(length)} cm too many or too few, would not keep the boat the same shape.`,
    },
  );

const buildMapScale = (
  length: number,
  metresPerCentimetre: number,
): FairShareQuestion =>
  buildNumberQuestion(
    `On a map, 1 cm stands for ${formatNumber(metresPerCentimetre)} m. Two rocks are ${formatNumber(length)} cm apart on the map. How far apart are they really?`,
    {
      kind: "scale",
      length,
      factor: metresPerCentimetre,
      isFactorAsked: false,
    },
    length * metresPerCentimetre,
    [
      length + metresPerCentimetre,
      length * metresPerCentimetre + metresPerCentimetre,
      length * metresPerCentimetre - metresPerCentimetre,
      length * 10,
    ],
    " m",
    {
      whyRight: `Each centimetre on the map is ${formatNumber(metresPerCentimetre)} m in real life. ${formatNumber(length)} × ${formatNumber(metresPerCentimetre)} m = ${formatNumber(length * metresPerCentimetre)} m.`,
      whyNot: `Every one of the ${formatNumber(length)} cm must be multiplied by ${formatNumber(metresPerCentimetre)} m. Adding the two numbers, using a different scale, or missing out a centimetre gives the wrong distance.`,
    },
  );

const buildScaleFactor = (length: number, factor: number): FairShareQuestion =>
  buildNumberQuestion(
    `A ${formatNumber(length)} cm shell is enlarged to ${formatNumber(length * factor)} cm. What is the scale factor?`,
    { kind: "scale", length, factor, isFactorAsked: true },
    factor,
    [length * factor - length, factor + 1, factor - 1, length, factor * 2],
    "",
    {
      whyRight: `The scale factor is how many times bigger the shell is. ${formatNumber(length * factor)} ÷ ${formatNumber(length)} = ${formatNumber(factor)}, so it is ${formatNumber(factor)} times as long.`,
      whyNot: `A scale factor multiplies, so we divide to find it. Taking ${formatNumber(length)} from ${formatNumber(length * factor)} gives how much longer the shell is, not how many times longer. Check by multiplying: only ${formatNumber(factor)} × ${formatNumber(length)} makes ${formatNumber(length * factor)}.`,
    },
  );

const buildUnequalShare = (
  firstParts: number,
  secondParts: number,
  partSize: number,
  isBiggerAsked: boolean,
): FairShareQuestion => {
  const total = (firstParts + secondParts) * partSize;
  const firstShare = firstParts * partSize;
  const secondShare = secondParts * partSize;
  return buildNumberQuestion(
    `Share ${formatNumber(total)} pearls between the red crab and the blue crab in the ratio ${formatNumber(firstParts)} : ${formatNumber(secondParts)}. How many does the ${isBiggerAsked ? "blue" : "red"} crab get?`,
    { kind: "parts", total, firstParts, secondParts },
    isBiggerAsked ? secondShare : firstShare,
    [
      isBiggerAsked ? firstShare : secondShare,
      partSize,
      total / 2,
      total,
      (isBiggerAsked ? secondShare : firstShare) + partSize,
      (isBiggerAsked ? secondShare : firstShare) - partSize,
      firstParts + secondParts,
      total - partSize,
      (isBiggerAsked ? secondShare : firstShare) * 2,
    ],
    "",
    {
      whyRight: `${formatNumber(firstParts)} + ${formatNumber(secondParts)} = ${formatNumber(firstParts + secondParts)} equal parts. ${formatNumber(total)} ÷ ${formatNumber(firstParts + secondParts)} = ${formatNumber(partSize)} pearls in each part. The ${isBiggerAsked ? "blue" : "red"} crab has ${formatNumber(isBiggerAsked ? secondParts : firstParts)} of the parts, so it gets ${formatNumber(isBiggerAsked ? secondShare : firstShare)} pearls.`,
      whyNot: `One part is ${formatNumber(partSize)} pearls and the ${isBiggerAsked ? "red" : "blue"} crab gets ${formatNumber(isBiggerAsked ? firstShare : secondShare)}. The shares are not equal halves, and the two together must add up to ${formatNumber(total)}.`,
    },
  );
};

const listPairs = (
  firsts: readonly number[],
  seconds: readonly number[],
): [number, number][] =>
  firsts.flatMap((first) =>
    seconds.map((second): [number, number] => [first, second]),
  );

const buildYearOneQuestions = (
  difficulty: PictureQuestionDifficulty,
): FairShareQuestion[] => {
  switch (difficulty) {
    case 1:
      return [
        ...listWholeNumbers(1, 10).map(buildDouble),
        ...listWholeNumbers(3, 5).map((groupCount) =>
          buildGroups(groupCount, 2),
        ),
      ];
    case 2:
      return [
        ...listPairs([2, 3, 4], [2, 3, 4, 5])
          .filter(([rows, columns]) => rows * columns <= 20)
          .map(([rows, columns]) => buildArray(rows, columns)),
        ...listWholeNumbers(2, 10).map((half) => buildSharing(half * 2, 2)),
      ];
    case 3:
      return [
        ...listPairs([3, 4, 5], [2, 3, 4, 5])
          .filter(([groupCount, each]) => groupCount * each <= 20)
          .map(([groupCount, each]) =>
            buildSharing(groupCount * each, groupCount),
          ),
        ...listWholeNumbers(2, 4).map((groupCount) =>
          buildGroups(groupCount, 5),
        ),
        buildGroups(2, 10),
      ];
  }
};

const yearTwoTables = [2, 5, 10] as const;

const largestShownDivision: Record<(typeof yearTwoTables)[number], number> = {
  2: 24,
  5: 50,
  10: 60,
};

const buildYearTwoQuestions = (
  difficulty: PictureQuestionDifficulty,
): FairShareQuestion[] => {
  switch (difficulty) {
    case 1:
      return yearTwoTables.flatMap((table) =>
        listWholeNumbers(2, 6).map((groupCount) =>
          buildTimes(groupCount, table),
        ),
      );
    case 2:
      return yearTwoTables.flatMap((table) =>
        listWholeNumbers(2, 12)
          .filter((quotient) => quotient * table <= largestShownDivision[table])
          .map((quotient) => buildDivision(quotient * table, table)),
      );
    case 3:
      return [
        ...listPairs([3, 4, 6, 7], [2, 5]).map(([factor, table]) =>
          buildMissingFactor(factor, table),
        ),
        ...listPairs([3, 6, 8], [2, 5]).map(([first, table]) =>
          buildSwapped(first, table),
        ),
        ...[6, 8, 12, 14, 16, 7, 9, 11, 13, 17].map(buildOddOrEven),
      ];
  }
};

const ratioPairs: [number, number][] = [
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 5],
  [3, 4],
];

const buildYearSixQuestions = (
  difficulty: PictureQuestionDifficulty,
): FairShareQuestion[] => {
  switch (difficulty) {
    case 1:
      return ratioPairs.flatMap(([first, second]) =>
        listWholeNumbers(2, 4).map((groupCount) =>
          buildRatio(first, second, groupCount),
        ),
      );
    case 2:
      return [
        ...listPairs([2, 3, 4, 5, 6], [2, 3, 4, 5]).map(([length, factor]) =>
          buildScaleUp(length, factor),
        ),
        ...listPairs([3, 4, 6, 7], [5, 10]).map(([length, metres]) =>
          buildMapScale(length, metres),
        ),
        ...listPairs([3, 4, 5], [3, 4, 6]).map(([length, factor]) =>
          buildScaleFactor(length, factor),
        ),
      ];
    case 3:
      return ratioPairs.flatMap(([firstParts, secondParts]) =>
        listPairs([2, 3, 4], [0, 1]).map(([partSize, asked]) =>
          buildUnequalShare(firstParts, secondParts, partSize, asked === 1),
        ),
      );
  }
};

const yearBuilders: Record<
  FairShareYear,
  (difficulty: PictureQuestionDifficulty) => FairShareQuestion[]
> = {
  1: buildYearOneQuestions,
  2: buildYearTwoQuestions,
  6: buildYearSixQuestions,
};

export const buildFairShareQuestions = (
  year: FairShareYear,
  difficulty: PictureQuestionDifficulty,
): FairShareQuestion[] => yearBuilders[year](difficulty);
