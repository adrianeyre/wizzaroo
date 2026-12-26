import type { AnswerExplanation } from "./answer-explanations.js";
import {
  checkFormats,
  type CheckAttempt,
  type CheckOutcome,
  type CheckPaper,
  type CheckQuestion,
} from "./checks.js";

export const timesTablesCheckSkillId = "maths.times-tables-to-12";

export const smallestCheckedTable = 2;
export const largestCheckedTable = 12;
export const heavierTables: readonly number[] = [6, 7, 8, 9, 12];

const heavierTableWeight = 3;
const lighterTableWeight = 1;
const warmUpTable = 1;
export const slowAnswerMilliseconds = 4000;
const recentAttemptsInGrid = 5;

export interface FactPair {
  first: number;
  second: number;
}

export const buildFactKey = ({ first, second }: FactPair): string =>
  `${String(first)}x${String(second)}`;

export const parseFactKey = (key: string): FactPair | undefined => {
  const match = /^(\d+)x(\d+)$/.exec(key);
  if (match === null) {
    return undefined;
  }
  const [, first, second] = match;
  return { first: Number(first), second: Number(second) };
};

const listTables = (): number[] =>
  Array.from(
    { length: largestCheckedTable - smallestCheckedTable + 1 },
    (_, index) => smallestCheckedTable + index,
  );

export const listCheckablePairs = (): FactPair[] =>
  listTables().flatMap((first) =>
    listTables()
      .filter((second) => second >= first)
      .map((second) => ({ first, second })),
  );

const findPairWeight = ({ first, second }: FactPair): number =>
  heavierTables.includes(first) || heavierTables.includes(second)
    ? heavierTableWeight
    : lighterTableWeight;

const pickWeightedPair = (
  pairs: readonly FactPair[],
  random: () => number,
): number => {
  const totalWeight = pairs.reduce(
    (total, pair) => total + findPairWeight(pair),
    0,
  );
  let target = random() * totalWeight;
  const pickedIndex = pairs.findIndex((pair) => {
    target -= findPairWeight(pair);
    return target < 0;
  });
  return pickedIndex === -1 ? pairs.length - 1 : pickedIndex;
};

const buildTimes = (first: number, second: number): string =>
  `${String(first)} × ${String(second)} = ${String(first * second)}`;

const tableWorkings: Record<number, (other: number) => string> = {
  1: (other) =>
    `Multiplying by 1 means having just one group, so one group of ${String(other)} is ${String(other)}. Any number times 1 stays the same.`,
  2: (other) =>
    `Multiplying by 2 is the same as doubling. Double ${String(other)} is ${String(other)} + ${String(other)} = ${String(2 * other)}.`,
  3: (other) =>
    `To multiply by 3, double the number and then add one more group. Double ${String(other)} is ${String(2 * other)}, and ${String(2 * other)} + ${String(other)} = ${String(3 * other)}.`,
  4: (other) =>
    `To multiply by 4, double the number and then double again. Double ${String(other)} is ${String(2 * other)}, and double ${String(2 * other)} is ${String(4 * other)}.`,
  5: (other) =>
    `Multiplying by 5 is half of multiplying by 10. ${buildTimes(10, other)}, and half of ${String(10 * other)} is ${String(5 * other)}.`,
  6: (other) =>
    `Six groups are five groups and one more. ${buildTimes(5, other)}, and ${String(5 * other)} + ${String(other)} = ${String(6 * other)}.`,
  7: (other) =>
    `Seven groups are five groups and two groups. ${buildTimes(5, other)} and ${buildTimes(2, other)}, and ${String(5 * other)} + ${String(2 * other)} = ${String(7 * other)}.`,
  8: (other) =>
    `Multiplying by 8 is double multiplying by 4. ${buildTimes(4, other)}, and double ${String(4 * other)} is ${String(8 * other)}.`,
  9: (other) =>
    `Nine groups are one group fewer than ten. ${buildTimes(10, other)}, and ${String(10 * other)} − ${String(other)} = ${String(9 * other)}.`,
  10: (other) =>
    `Multiplying by 10 makes each digit worth ten times as much, so the digits move one place to the left. ${String(other)} ones become ${String(other)} tens, which is ${String(10 * other)}.`,
  11: (other) =>
    `Eleven groups are ten groups and one more. ${buildTimes(10, other)}, and ${String(10 * other)} + ${String(other)} = ${String(11 * other)}.`,
  12: (other) =>
    `Twelve groups are ten groups and two groups. ${buildTimes(10, other)} and ${buildTimes(2, other)}, and ${String(10 * other)} + ${String(2 * other)} = ${String(12 * other)}.`,
};

const easiestTablesFirst: readonly number[] = [
  1, 10, 2, 5, 11, 9, 4, 3, 12, 8, 6, 7,
];

const explainTimesTablesSlip = (table: number, other: number): string => {
  const product = table * other;
  if (table === 1) {
    return `The usual slip is to add the 1 and answer ${String(other + 1)}. The × sign asks for groups of a number, and there is only one group here.`;
  }
  if (table === 2 && other !== 2) {
    return `The usual slip is to add the numbers: 2 + ${String(other)} = ${String(2 + other)}. The × sign means two groups of ${String(other)}, not 2 more than ${String(other)}.`;
  }
  if (table === 11 && other > 10) {
    return `The pattern 11, 22, 33 only works up to 9 × 11 = 99, so you can't just write ${String(other)} twice. Another slip is to stop at ${buildTimes(10, other)}, which is one group of ${String(other)} too few.`;
  }
  const groupsTooFew = `${String(table - 1)} ${table === 2 ? "group" : "groups"}`;
  return `The usual slip is to be one group of ${String(other)} out. ${String(product - other)} is only ${groupsTooFew} of ${String(other)}, and ${String(product + other)} is ${String(table + 1)} groups, but the question asks for ${String(table)} groups.`;
};

const explainTimesTablesFact = ({
  first,
  second,
}: FactPair): AnswerExplanation => {
  const table =
    easiestTablesFirst.find(
      (candidate) => candidate === first || candidate === second,
    ) ?? first;
  const other = table === first ? second : first;
  const switched =
    table === first
      ? ""
      : `${String(first)} × ${String(second)} is the same as ${String(second)} × ${String(first)}. `;
  return {
    whyRight: `${switched}${tableWorkings[table](other)}`,
    whyNot: explainTimesTablesSlip(table, other),
  };
};

const buildTimesTablesQuestion = (
  { first, second }: FactPair,
  questionType: string,
): CheckQuestion => ({
  key: buildFactKey({ first, second }),
  skillId: timesTablesCheckSkillId,
  questionType,
  prompt: `${String(first)} × ${String(second)} =`,
  passage: undefined,
  spokenWord: undefined,
  answerShape: "number",
  choices: [],
  acceptedAnswers: [String(first * second)],
  ...explainTimesTablesFact({ first, second }),
});

const orderFactors = (pair: FactPair, random: () => number): FactPair =>
  random() < 0.5 ? pair : { first: pair.second, second: pair.first };

export const buildTimesTablesWarmUp = (random: () => number): CheckQuestion[] =>
  Array.from(
    { length: checkFormats["times-tables-check"].warmUpCount },
    (_, index) =>
      buildTimesTablesQuestion(
        orderFactors(
          {
            first: warmUpTable,
            second: smallestCheckedTable + index * 3 + Math.floor(random() * 3),
          },
          random,
        ),
        "warm-up",
      ),
  );

export const buildTimesTablesCheckPaper = (
  random: () => number,
): CheckPaper => {
  const remaining = listCheckablePairs();
  const picked: FactPair[] = [];
  while (
    picked.length < checkFormats["times-tables-check"].questionCount &&
    remaining.length > 0
  ) {
    const [pair] = remaining.splice(pickWeightedPair(remaining, random), 1);
    picked.push(orderFactors(pair, random));
  }
  return {
    passageTitle: undefined,
    passage: undefined,
    questions: picked.map((pair) =>
      buildTimesTablesQuestion(
        pair,
        `${String(Math.max(pair.first, pair.second))}-times-table`,
      ),
    ),
  };
};

export const timesTablesFactStatuses = [
  "not-asked",
  "right",
  "slow",
  "not-in-time",
  "missed",
] as const;

export type TimesTablesFactStatus = (typeof timesTablesFactStatuses)[number];

export interface TimesTablesFact extends FactPair {
  status: TimesTablesFactStatus;
}

const findOutcomeStatus = (outcome: CheckOutcome): TimesTablesFactStatus => {
  if (!outcome.isInTime) {
    return "not-in-time";
  }
  if (!outcome.isRight) {
    return "missed";
  }
  return outcome.millisecondsTaken > slowAnswerMilliseconds ? "slow" : "right";
};

const statusConcern: Record<TimesTablesFactStatus, number> = {
  "not-asked": 0,
  right: 1,
  slow: 2,
  "not-in-time": 3,
  missed: 4,
};

const findPairKey = ({ first, second }: FactPair): string =>
  buildFactKey({
    first: Math.min(first, second),
    second: Math.max(first, second),
  });

export const buildTimesTablesGrid = (
  checkHistory: readonly CheckAttempt[],
): TimesTablesFact[][] => {
  const statuses = new Map<string, TimesTablesFactStatus>();
  const recentAttempts = checkHistory
    .filter(({ checkGameType }) => checkGameType === "times-tables-check")
    .slice(0, recentAttemptsInGrid);
  for (const outcome of recentAttempts.flatMap(({ outcomes }) => outcomes)) {
    const pair = parseFactKey(outcome.key);
    if (pair === undefined) {
      continue;
    }
    const pairKey = findPairKey(pair);
    const status = findOutcomeStatus(outcome);
    const known = statuses.get(pairKey) ?? "not-asked";
    if (statusConcern[status] > statusConcern[known]) {
      statuses.set(pairKey, status);
    }
  }
  return listTables().map((first) =>
    listTables().map((second) => ({
      first,
      second,
      status: statuses.get(findPairKey({ first, second })) ?? "not-asked",
    })),
  );
};
