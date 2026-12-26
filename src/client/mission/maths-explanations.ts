import type { AdditionQuestion } from "../../curriculum/adding-to-20.js";
import type { AnswerExplanation } from "../../curriculum/answer-explanations.js";
import type { BlockMeasureQuestion } from "../../curriculum/block-measures.js";
import type { HeightExtreme } from "../../curriculum/comparing-heights.js";
import type { CountingInStepsQuestion } from "../../curriculum/counting-in-steps.js";
import { listWholeNumbers } from "../../curriculum/counting-to-20.js";
import {
  describeFraction,
  describeFractionPicture,
  parseFractionPicture,
  type FractionQuestion,
} from "../../curriculum/fractions.js";
import {
  toMillimetres,
  type MeasuringHeightQuestion,
} from "../../curriculum/measuring-height.js";
import type {
  MoreAndLessQuestion,
  TemperatureQuestion,
} from "../../curriculum/more-and-less.js";
import type { NumberBondQuestion } from "../../curriculum/number-bonds.js";
import {
  formatNumber,
  roundToThousandths,
} from "../../curriculum/number-format.js";
import type { OneMoreOneLessQuestion } from "../../curriculum/one-more-one-less.js";
import type { PlaceValueColumn } from "../../curriculum/place-value.js";
import { isPolygonName, type PolygonName } from "../../curriculum/polygons.js";
import {
  countShapeProperty,
  describeShapeProperty,
  type ShapeProperty,
} from "../../curriculum/shape-properties.js";
import { shapes3d, type Shape3d } from "../../curriculum/shapes-3d.js";
import type { TakingAwayQuestion } from "../../curriculum/taking-away-within-20.js";
import {
  describeClockTime,
  formatTwentyFourHour,
  type ClockQuestion,
} from "../../curriculum/telling-the-time.js";

/**
 * Words that explain a Maths question from its own numbers, so every one of
 * the thousands a generator can make has its working shown. The numbers and
 * shapes of a question follow its Island's Year Group, and so do the words.
 */

export const joinWords = (words: readonly string[]): string =>
  words.length < 2
    ? words.join("")
    : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;

/** The number a choice shows, with or without a unit; none for a time or a move. */
const readShownNumber = (text: string): number | undefined => {
  const shown = /^(−?[\d,]+(?:\.\d+)?)(?:°C|%| ?(?![ap]m$)[a-z]+)?$/u.exec(
    text,
  )?.[1];
  return shown === undefined
    ? undefined
    : Number(shown.replaceAll(",", "").replace("−", "-"));
};

/** How far each wrong number is from the answer, such as "8 is 1 too big". */
export const describeWrongNumbers = (
  answer: string,
  wrongChoices: readonly string[],
): string => {
  const right = readShownNumber(answer);
  const compared = wrongChoices.flatMap((choice) => {
    const wrong = readShownNumber(choice);
    if (right === undefined || wrong === undefined || wrong === right) {
      return [];
    }
    const size = formatNumber(Math.abs(wrong - right));
    return [`${choice} is ${size} too ${wrong > right ? "big" : "small"}`];
  });
  return compared.length === 0 ? "" : `${joinWords(compared)}.`;
};

const largestCountedOn = 10;

const listCountedOn = (start: number, by: number): string =>
  listWholeNumbers(1, Math.abs(by))
    .map((step) => formatNumber(start + step * Math.sign(by)))
    .join(", ");

/** The parts of a number by place value: 407.5 is 400, 7 and 0.5. */
const listPlaceValueParts = (value: number): number[] => {
  const [whole, decimals = ""] = String(roundToThousandths(value)).split(".");
  return [
    ...Array.from(whole).map(
      (digit, index) => Number(digit) * 10 ** (whole.length - 1 - index),
    ),
    ...Array.from(decimals).map((digit, index) =>
      roundToThousandths(Number(digit) / 10 ** (index + 1)),
    ),
  ].filter((part) => part !== 0);
};

const describePartByPart = (
  start: number,
  parts: readonly number[],
  sign: 1 | -1,
): string => {
  let total = start;
  return parts
    .map((part) => {
      const before = total;
      total = roundToThousandths(total + part * sign);
      return `${formatNumber(before)} ${sign === 1 ? "+" : "−"} ${formatNumber(part)} = ${formatNumber(total)}`;
    })
    .join(", then ");
};

const explainAddition = ({
  first,
  second,
  answer,
}: AdditionQuestion): AnswerExplanation => {
  const bigger = Math.max(first, second);
  const smaller = Math.min(first, second);
  if (smaller === 0) {
    return {
      whyRight: `Adding 0 means adding nothing. So ${formatNumber(bigger)} stays as ${formatNumber(bigger)}.`,
      whyNot: "Nothing was added, so the number can't change.",
    };
  }
  if (Number.isInteger(smaller) && smaller <= largestCountedOn) {
    return {
      whyRight: `Start at the bigger number, ${formatNumber(bigger)}, and count on ${String(smaller)}: ${listCountedOn(bigger, smaller)}. You land on ${formatNumber(answer)}.`,
      whyNot: `When you count on, don't count the ${formatNumber(bigger)} again. Your first jump lands on ${formatNumber(bigger + 1)}.`,
    };
  }
  const parts = listPlaceValueParts(second);
  return {
    whyRight:
      parts.length === 1
        ? `${describePartByPart(first, parts, 1)}. Only the tens change, because ${formatNumber(second)} has no ones.`
        : `Split ${formatNumber(second)} into ${joinWords(parts.map(formatNumber))}, then add one part at a time: ${describePartByPart(first, parts, 1)}.`,
    whyNot:
      parts.length === 1
        ? "The ones digit has to stay the same, and the tens have to go up by the right amount."
        : "It is easy to forget the extra one you carry when a column makes ten or more, or to add digits from columns that don't match.",
  };
};

const explainTakingAway = ({
  start,
  takenAway,
  answer,
}: TakingAwayQuestion): AnswerExplanation => {
  if (takenAway === 0) {
    return {
      whyRight: `Taking away 0 means taking nothing. So ${formatNumber(start)} stays as ${formatNumber(start)}.`,
      whyNot: "Nothing went away, so the number can't change.",
    };
  }
  if (Number.isInteger(takenAway) && takenAway <= largestCountedOn) {
    return {
      whyRight: `Start at ${formatNumber(start)} and count back ${String(takenAway)}: ${listCountedOn(start, -takenAway)}. That leaves ${formatNumber(answer)}.`,
      whyNot: `When you count back, don't count the ${formatNumber(start)}. Your first jump lands on ${formatNumber(start - 1)}.`,
    };
  }
  const parts = listPlaceValueParts(takenAway);
  return {
    whyRight:
      parts.length === 1
        ? `${describePartByPart(start, parts, -1)}. Only the tens change, because ${formatNumber(takenAway)} has no ones.`
        : `Split ${formatNumber(takenAway)} into ${joinWords(parts.map(formatNumber))}, then take away one part at a time: ${describePartByPart(start, parts, -1)}.`,
    whyNot:
      parts.length === 1
        ? "The ones digit has to stay the same, and the tens have to go down by the right amount."
        : `Adding back is a good check: ${formatNumber(answer)} + ${formatNumber(takenAway)} = ${formatNumber(start)}. It is easy to forget an exchange, or to swap the digits round when the top one is smaller.`,
  };
};

const explainNumberBond = ({
  sentence: { left, operator, right, result },
  answer,
}: NumberBondQuestion): AnswerExplanation => {
  const whole = operator === "+" ? result : left;
  const other = whole - answer;
  return {
    whyRight:
      answer === 0
        ? `${String(whole)} is already ${String(whole)}, so nothing more is needed. The missing number is 0.`
        : other === 0
          ? `Nothing and ${String(whole)} make ${String(whole)}.`
          : `${String(other)} and ${String(answer)} make ${String(whole)}. Start at ${String(other)} and count on until you reach ${String(whole)}. That is ${String(answer)} more.`,
    whyNot: `Put any other number with ${String(other)} and you don't get ${String(whole)}.${operator === "-" ? ` The sum is ${String(left)} − ${String(right)} = ${String(result)}.` : ""}`,
  };
};

const countOfTens = (count: number): string =>
  `${String(count)} ${count === 1 ? "ten" : "tens"}`;

const countOfOnes = (count: number): string =>
  `${String(count)} ${count === 1 ? "one" : "ones"}`;

const largestSingleCount = 20;

const explainCount = (count: number): AnswerExplanation =>
  count > largestSingleCount
    ? {
        whyRight: `There are ${countOfTens(Math.floor(count / 10))}, which make ${String(count - (count % 10))}, and ${countOfOnes(count % 10)}. Together that is ${String(count)}.`,
        whyNot:
          "The first digit counts the tens and the second digit counts the ones. Mixing them up, or missing one, makes a different number.",
      }
    : {
        whyRight: `Touch each fish once as you count. The last number you say is ${String(count)}, so there ${count === 1 ? "is 1 fish" : `are ${String(count)} fish`}.`,
        whyNot: "If you miss a fish or count one twice, the number changes.",
      };

const explainOneMoreOneLess = ({
  start,
  step,
  answer,
}: OneMoreOneLessQuestion): AnswerExplanation => {
  switch (step) {
    case "one-more":
      return {
        whyRight: `One more is the next number when you count. After ${String(start)} comes ${String(answer)}.`,
        whyNot: `You only add one, so you only move one place along from ${String(start)}.`,
      };
    case "one-less":
      return {
        whyRight: `One less is the number just before. Before ${String(start)} comes ${String(answer)}.`,
        whyNot: `You only take one away, so you only move one place back from ${String(start)}.`,
      };
    case "ten-more":
    case "ten-less": {
      const isMore = step === "ten-more";
      return {
        whyRight: `${String(start)} has ${countOfTens(Math.floor(start / 10))} and ${countOfOnes(start % 10)}. ${isMore ? "Add" : "Take away"} one ten and you have ${countOfTens(Math.floor(answer / 10))}. The ones stay the same, so it is ${String(answer)}.`,
        whyNot: `Ten ${isMore ? "more" : "less"} changes the tens by one and leaves the ones alone. Changing the ones makes one ${isMore ? "more" : "less"}, not ten.`,
      };
    }
  }
};

const columnNames = new Map<number, string>([
  [1_000_000, "millions"],
  [100_000, "hundred thousands"],
  [10_000, "ten thousands"],
  [1000, "thousands"],
  [100, "hundreds"],
  [10, "tens"],
  [1, "ones"],
  [0.1, "tenths"],
  [0.01, "hundredths"],
]);

const nameColumn = (value: number): string =>
  columnNames.get(value) ?? `${formatNumber(value)}s`;

const nameCount = (count: number, value: number): string => {
  const name = nameColumn(value);
  return `${String(count)} ${count === 1 ? name.replace(/s$/, "") : name}`;
};

const explainPlaceValue = (
  columns: readonly PlaceValueColumn[],
  answer: string,
): AnswerExplanation => {
  const filled = columns.filter(({ count }) => count > 0);
  const empty = columns.find(({ count }) => count === 0);
  const overflowing = columns.find(({ count }) => count >= 10);
  const worked = filled.map(({ value, count }) =>
    formatNumber(roundToThousandths(value * count)),
  );
  return {
    whyRight: `The counters show ${joinWords(filled.map(({ value, count }) => nameCount(count, value)))}. ${worked.join(" + ")} = ${answer}.`,
    whyNot: [
      empty === undefined
        ? ""
        : `There are no ${nameColumn(empty.value)}, so a 0 holds that place and keeps the other digits where they belong.`,
      overflowing === undefined
        ? ""
        : `There are more than nine ${nameColumn(overflowing.value)}. Ten of them make one of the next column to the left, so you can't just write the digits side by side.`,
      empty === undefined && overflowing === undefined
        ? "Each digit has to go in its own column. The same digits in a different order are worth a different amount."
        : "",
    ]
      .filter((sentence) => sentence !== "")
      .join(" "),
  };
};

const explainMoreOrLess = ({
  start,
  change,
  answer,
}: MoreAndLessQuestion): AnswerExplanation => {
  const size = Math.abs(change);
  const isMore = change > 0;
  const column = nameColumn(size);
  const digit = Math.floor(start / size) % 10;
  const crosses = digit === (isMore ? 9 : 0);
  const crossing = isMore
    ? ` There were already 9 ${column}, so one more makes ten of them and the next column goes up too.`
    : ` There were no ${column} to take from, so you exchange one from the next column first.`;
  return {
    whyRight: `${formatNumber(start)} ${isMore ? "+" : "−"} ${formatNumber(size)} = ${formatNumber(answer)}. You ${isMore ? "add one to" : "take one from"} the ${column} column.${crosses ? crossing : ""}`,
    whyNot: `Every digit to the right of the ${column} stays the same. Changing a different column adds or takes away the wrong amount.`,
  };
};

const describeDegrees = (count: number): string =>
  `${String(count)} ${count === 1 ? "degree" : "degrees"}`;

const explainTemperature = ({
  start,
  change,
  answer,
}: TemperatureQuestion): AnswerExplanation => {
  const isRising = change > 0;
  const crossesZero = Math.sign(start) * Math.sign(answer) < 0;
  return {
    whyRight: crossesZero
      ? `From ${formatNumber(start)} it takes ${describeDegrees(Math.abs(start))} to reach 0. That leaves ${describeDegrees(Math.abs(answer))} of the ${String(Math.abs(change))}, so it ${isRising ? "rises" : "falls"} to ${formatNumber(answer)}°C.`
      : `Start at ${formatNumber(start)} on the thermometer and move ${isRising ? "up" : "down"} ${describeDegrees(Math.abs(change))}. You reach ${formatNumber(answer)}°C. Below zero, colder temperatures have bigger digits after the minus sign.`,
    whyNot: `Remember which way to go: ${isRising ? "rising means moving up towards the positive numbers" : "falling means moving down towards the negative numbers"}. Leaving out the minus sign, or counting zero twice, also changes the answer.`,
  };
};

const explainSequence = ({
  step,
  shown,
  answer,
}: CountingInStepsQuestion): AnswerExplanation => {
  const size = formatNumber(Math.abs(step));
  const isUp = step > 0;
  const last = shown[shown.length - 1];
  return {
    whyRight: `Each number is ${size} ${isUp ? "more" : "less"} than the one before it. ${formatNumber(last)} ${isUp ? "+" : "−"} ${size} = ${formatNumber(answer)}.`,
    whyNot: `Every jump has to be the same size. From ${formatNumber(last)}, only a jump of ${size} ${isUp ? "up" : "down"} keeps the pattern going.`,
  };
};

const explainHeightExtreme = (
  extreme: HeightExtreme,
  answer: string,
  wrongChoices: readonly string[],
): AnswerExplanation => ({
  whyRight: `${extreme === "tallest" ? "Tallest means it goes up the highest" : "Shortest means it goes up the least"}. This coral is ${answer} ${answer === "1" ? "block" : "blocks"} high.`,
  whyNot: `The other corals are ${joinWords(wrongChoices)} blocks high. They are all ${extreme === "tallest" ? "shorter" : "taller"}.`,
});

const explainHeightMeasure = ({
  startMark,
  centimetres,
}: MeasuringHeightQuestion): AnswerExplanation => {
  const end = roundToThousandths(startMark + centimetres);
  const isInMillimetres = !Number.isInteger(centimetres);
  const fromStart =
    startMark === 0
      ? `The coral starts at 0 and its top is at ${formatNumber(end)} cm.`
      : `The coral starts at ${String(startMark)} cm and its top is at ${formatNumber(end)} cm. ${formatNumber(end)} − ${String(startMark)} = ${formatNumber(centimetres)}.`;
  return {
    whyRight: isInMillimetres
      ? `${fromStart} There are 10 mm in every 1 cm, so ${formatNumber(centimetres)} cm is ${formatNumber(toMillimetres(centimetres))} mm.`
      : `${fromStart} So it is ${formatNumber(centimetres)} cm tall.`,
    whyNot:
      startMark === 0
        ? `Read the mark that lines up exactly with the top of the coral.${isInMillimetres ? " Each tiny line past a centimetre is 1 mm more." : " One mark up or down is a whole centimetre out."}`
        : `The coral doesn't start at 0, so the number at the top isn't its height. You have to take away the ${String(startMark)} cm below it.`,
  };
};

const describePercentage = (value: number): string =>
  `${Number.isInteger(roundToThousandths(value * 100)) ? "" : "about "}${String(Math.round(value * 100))}%`;

const describeDecimal = (value: number): string =>
  `${roundToThousandths(value) === value ? "" : "about "}${formatNumber(Math.round(value * 1000) / 1000)}`;

const equalFractionShape = /^a fraction equal to (\d+)\/(\d+)$/;

const explainFraction = (
  { target, askedAs }: FractionQuestion,
  wrongChoices: readonly string[],
): AnswerExplanation => {
  const picture = parseFractionPicture(target);
  if (picture === undefined) {
    throw new RangeError(`"${target}" isn't a fraction picture`);
  }
  const { shaded, parts } = picture;
  const value = shaded / parts;
  const shows = `The shape has ${String(parts)} equal parts and ${String(shaded)} ${shaded === 1 ? "is" : "are"} shaded`;
  const listWrongAs = (describe: (wrongValue: number) => string) =>
    joinWords(
      wrongChoices.map((choice) => {
        const wrong = parseFractionPicture(choice);
        return wrong === undefined
          ? choice
          : `${choice} is ${describe(wrong.shaded / wrong.parts)}`;
      }),
    );
  const equalTo = equalFractionShape.exec(askedAs);
  if (equalTo !== null) {
    const [, top, bottom] = equalTo;
    const times = String(parts / Number(bottom));
    return {
      whyRight: `${shows}, which is ${target}. Multiply the top and bottom of ${top}/${bottom} by ${times} and you get ${target}. The parts are smaller, but just as much is shaded.`,
      whyNot: `Equivalent fractions cover exactly the same amount. ${listWrongAs(
        (wrongValue) =>
          `${wrongValue > value ? "more" : "less"} than ${top}/${bottom}`,
      )}.`,
    };
  }
  if (askedAs.endsWith("%")) {
    return {
      whyRight: `${shows}, which is ${target}. Per cent means out of 100. 100 ÷ ${String(parts)} = ${formatNumber(100 / parts)}${shaded === 1 ? "" : `, and ${formatNumber(100 / parts)} × ${String(shaded)} = ${formatNumber(value * 100)}`}, so ${target} is ${askedAs}.`,
      whyNot: `Turn each fraction into hundredths to compare them. ${listWrongAs(describePercentage)}.`,
    };
  }
  if (askedAs !== target) {
    return {
      whyRight: `${shows}, which is ${target}. A fraction is also a division: ${String(shaded)} ÷ ${String(parts)} = ${askedAs}.`,
      whyNot: `Divide the top number by the bottom number to check each one. ${listWrongAs(describeDecimal)}.`,
    };
  }
  return {
    whyRight: `${shows}. That is ${describeFraction(target)}.`,
    whyNot: `The other shapes have: ${wrongChoices.map(describeFractionPicture).join("; ")}.${wrongChoices.some((choice) => choice.startsWith("uneven-")) ? " The parts must all be the same size to make a fair fraction." : ""}`,
  };
};

const romanNumerals = [
  "XII",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
];

const explainReadClock = ({
  time: { hour, minutes },
  dial,
}: ClockQuestion): AnswerExplanation => {
  const nextHour = (hour % 12) + 1;
  const showHour = (shownHour: number) =>
    dial === "roman"
      ? `${romanNumerals[shownHour % 12]} (${String(shownHour)})`
      : String(shownHour);
  const answer = describeClockTime({ hour, minutes });
  if (minutes === 0) {
    return {
      whyRight: `The long hand points straight up to 12. That means o'clock. The short hand points to ${showHour(hour)}, so it is ${answer}.`,
      whyNot: `The short hand tells you the hour. When the long hand is at the 12 it is o'clock, and half past is when it points down to the 6.`,
    };
  }
  if (minutes === 30) {
    return {
      whyRight: `The long hand points down to 6. It has gone half way round, so it is half past. The short hand has gone past ${showHour(hour)}, so it is ${answer}.`,
      whyNot: `At half past, the short hand sits between two numbers. It has passed ${showHour(hour)} and hasn't got to ${showHour(nextHour)} yet. When the long hand points to 12, it is o'clock instead.`,
    };
  }
  const isPast = minutes < 30;
  const counted = isPast ? minutes : 60 - minutes;
  const amount =
    counted === 15
      ? "a quarter of the way round"
      : `${String(counted)} ${counted === 1 ? "minute" : "minutes"}`;
  return {
    whyRight: isPast
      ? `The long hand has gone ${amount} past the 12, so it is a "past" time. The short hand is just past ${showHour(hour)}. That makes ${answer}.`
      : `The long hand has ${amount} left to go before the 12, so it is a "to" time. The short hand is nearly at ${showHour(nextHour)}. That makes ${answer}.`,
    whyNot: `When the long hand is on the right side of the clock, the time is "past" the hour. On the left side, it is "to" the next hour. Count 5 minutes for each number, starting from the 12.`,
  };
};

const minutesInAnHour = 60;

const findStartMinute = (
  { hour, minutes }: ClockQuestion["time"],
  isAfternoon: boolean,
): number => ((hour % 12) + (isAfternoon ? 12 : 0)) * minutesInAnHour + minutes;

/** The jumps along a time line: to the next hour, by whole hours, then the rest. */
const describeTimeJumps = (start: number, total: number): string => {
  const toNextHour = (minutesInAnHour - (start % minutesInAnHour)) % 60;
  const firstJump = Math.min(toNextHour, total);
  const wholeHours = Math.floor((total - firstJump) / minutesInAnHour);
  const rest = total - firstJump - wholeHours * minutesInAnHour;
  let now = start;
  return [
    { minutes: firstJump, words: `${String(firstJump)} minutes` },
    {
      minutes: wholeHours * minutesInAnHour,
      words: `${String(wholeHours)} ${wholeHours === 1 ? "hour" : "hours"}`,
    },
    { minutes: rest, words: `${String(rest)} minutes` },
  ]
    .filter(({ minutes }) => minutes > 0)
    .map(({ minutes, words }) => {
      now += minutes;
      return `${words} takes you to ${formatTwentyFourHour(now)}`;
    })
    .join(", then ");
};

const explainClock = (clock: ClockQuestion): AnswerExplanation => {
  const { ask, time, answer } = clock;
  if (ask.kind === "read") {
    return explainReadClock(clock);
  }
  const start = findStartMinute(time, ask.isAfternoon);
  const shownStart = formatTwentyFourHour(start);
  switch (ask.kind) {
    case "twenty-four-hour": {
      const hourWords = ask.isAfternoon
        ? time.hour === 12
          ? "The hour after midday stays as 12."
          : `After midday, add 12 to the hour: ${String(time.hour)} + 12 = ${String(time.hour + 12)}.`
        : time.hour === 12
          ? "The hour after midnight is written as 00."
          : `Before midday the hour stays the same${time.hour < 10 ? ", with a 0 in front to make two digits" : ""}.`;
      return {
        whyRight: `The clock shows ${describeClockTime(time)}. ${hourWords} The minutes are ${String(time.minutes).padStart(2, "0")}, so it is ${answer}.`,
        whyNot: `A 24-hour clock counts every hour of the day from 00 to 23, so morning and afternoon never look the same. Check whether it is before or after midday, then read the hour and the minutes with care.`,
      };
    }
    case "later":
      return {
        whyRight: `The clock shows ${shownStart}. Add ${String(ask.minutesLater)} minutes in jumps: ${describeTimeJumps(start, ask.minutesLater)}.`,
        whyNot: `There are 60 minutes in an hour, not 100. Whenever the minutes reach 60, the hour goes up by one and the minutes start again from 00.`,
      };
    case "until": {
      const [untilHour, untilMinute] = ask.untilTime.split(":").map(Number);
      const until = untilHour * minutesInAnHour + untilMinute;
      const total = until > start ? until - start : until + 24 * 60 - start;
      return {
        whyRight: `Jump along a time line from ${shownStart}: ${describeTimeJumps(start, total)}. Add the jumps together to get ${answer}.`,
        whyNot: `Count each jump once and turn every 60 minutes into 1 hour. Taking the times away like ordinary numbers doesn't work, because an hour has 60 minutes and not 100.`,
      };
    }
  }
};

const shapeFacts: Record<Shape3d, string> = {
  cube: "A cube has 6 square faces, all the same size.",
  cuboid: "A cuboid is a box shape with 6 flat faces.",
  pyramid: "A pyramid has sloping sides that meet at a point on top.",
  sphere: "A sphere is round all over, like a ball.",
  cylinder: "A cylinder is like a tin, with a circle at each end.",
  cone: "A cone has one circle and comes to a point.",
};

const isShape3d = (choice: string): choice is Shape3d =>
  shapes3d.some((shape) => shape === choice);

const describeShapes = (
  choices: readonly string[],
  describe: (shape: Shape3d) => string,
): string => choices.filter(isShape3d).map(describe).join(" ");

const explainShape = (
  shape: Shape3d,
  wrongChoices: readonly string[],
): AnswerExplanation => ({
  whyRight: shapeFacts[shape],
  whyNot: describeShapes(wrongChoices, (wrong) => shapeFacts[wrong]),
});

const propertyMeanings: Record<ShapeProperty, string> = {
  faces: "Faces are the surfaces of a shape.",
  vertices: "Vertices are the corners, where edges meet.",
  edges: "Edges are the lines where two faces meet.",
};

const explainShapeProperty = (
  property: ShapeProperty,
  answer: string,
  wrongChoices: readonly string[],
): AnswerExplanation => {
  const describeCount = (shape: Shape3d) =>
    `A ${shape} has ${describeShapeProperty({ property, count: countShapeProperty(shape, property) })}.`;
  return {
    whyRight: `${propertyMeanings[property]} ${describeShapes([answer], describeCount)}`,
    whyNot: describeShapes(wrongChoices, describeCount),
  };
};

const polygonFacts: Record<PolygonName, string> = {
  square: "A square has 4 equal sides and 4 right angles, so it is regular.",
  rectangle:
    "A rectangle has 4 sides and 4 right angles, with opposite sides equal.",
  rhombus:
    "A rhombus has 4 equal sides, but this one's corners aren't right angles.",
  parallelogram:
    "A parallelogram has 4 sides in two pairs, and each pair is parallel.",
  trapezium: "A trapezium has 4 sides, and only one pair is parallel.",
  "right-angled-trapezium":
    "A right-angled trapezium has 4 sides, one parallel pair and exactly 2 right angles.",
  kite: "A kite has 4 sides: 2 short ones side by side and 2 long ones side by side.",
  "equilateral-triangle":
    "An equilateral triangle has 3 equal sides and 3 equal angles, so it is regular.",
  "isosceles-triangle": "An isosceles triangle has 2 equal sides.",
  "scalene-triangle": "A scalene triangle has 3 sides of different lengths.",
  "right-angled-triangle":
    "A right-angled triangle has 3 sides and exactly 1 right angle.",
  "regular-pentagon": "A regular pentagon has 5 equal sides and equal angles.",
  "irregular-pentagon":
    "This irregular pentagon has 5 sides and 2 right angles, but its angles aren't all equal.",
  "regular-hexagon": "A regular hexagon has 6 equal sides and equal angles.",
  "irregular-hexagon":
    "An irregular hexagon has 6 sides, but they aren't all equal.",
  "regular-octagon": "A regular octagon has 8 equal sides and equal angles.",
};

const explainPolygon = (
  answer: string,
  wrongChoices: readonly string[],
): AnswerExplanation => {
  if (!isPolygonName(answer)) {
    throw new RangeError(`"${answer}" isn't a polygon`);
  }
  return {
    whyRight: `${polygonFacts[answer]} That matches every part of the clue.`,
    whyNot: wrongChoices
      .filter(isPolygonName)
      .map((name) => polygonFacts[name])
      .join(" "),
  };
};

const netFacts: Record<Shape3d, string> = {
  cube: "A cube's net has 6 squares, all the same size.",
  cuboid:
    "A cuboid's net has 6 rectangles, in three matching pairs for opposite faces.",
  pyramid:
    "A square-based pyramid's net has 1 square with a triangle on each of its 4 sides.",
  cylinder: "A cylinder's net has 1 rectangle and 2 circles.",
  cone: "A cone's net has 1 circle and a curved part like a slice of pizza.",
  sphere: "A sphere is curved all over, so it can't be folded from a flat net.",
};

const netFolds: Partial<Record<Shape3d, string>> = {
  cube: "Fold the squares up and they close into a box with every edge equal.",
  cuboid: "Fold it up and each pair becomes two opposite faces of a box.",
  pyramid:
    "Fold the triangles up and their tips meet at one vertex above the square.",
  cylinder:
    "Roll the rectangle into a tube and the circles close the two ends.",
  cone: "Roll the curved part round to a point and the circle closes the bottom.",
};

const explainNet = (
  shape: Shape3d,
  wrongChoices: readonly string[],
): AnswerExplanation => ({
  whyRight: [netFacts[shape], netFolds[shape]].join(" "),
  whyNot: describeShapes(wrongChoices, (wrong) => netFacts[wrong]),
});

const explainBlockMeasure = (
  { kind, length, width, height }: BlockMeasureQuestion,
  answer: string,
): AnswerExplanation => {
  const long = String(length);
  const wide = String(width);
  const area = String(length * width);
  switch (kind) {
    case "perimeter":
      return {
        whyRight: `Perimeter is the distance all the way round the outside. A rectangle has two sides of ${long} cm and two of ${wide} cm: ${long} + ${wide} + ${long} + ${wide} = ${answer}.`,
        whyNot: `Adding only ${long} and ${wide} goes just half way round. Multiplying ${long} by ${wide} gives the space inside, which is the area and not the perimeter.`,
      };
    case "area":
      return {
        whyRight: `Area is the space inside a shape, counted in squares. There are ${wide} rows of ${long} squares: ${wide} × ${long} = ${answer}. Each square is 1 cm by 1 cm, so we write cm².`,
        whyNot: `Adding the sides measures the distance round the edge, which is the perimeter: ${String(2 * (length + width))} cm. To count the squares inside, multiply the length by the width.`,
      };
    case "volume":
      return {
        whyRight: `Volume is the space a solid takes up, counted in cubes. One layer has ${long} × ${wide} = ${area} cubes, and there are ${String(height)} layers: ${area} × ${String(height)} = ${answer}.`,
        whyNot: `Multiplying only the length and width counts a single layer, ${area} cubes. Adding the lengths, or adding up the areas of the faces, doesn't count the cubes inside.`,
      };
  }
};

/** Every prompt this file explains; the others carry their own explanation. */
export type MathsPrompt =
  | { kind: "number-bond"; numberBond: NumberBondQuestion }
  | { kind: "count"; count: number }
  | { kind: "one-more-one-less"; oneMoreOneLess: OneMoreOneLessQuestion }
  | { kind: "shape"; shape: Shape3d }
  | { kind: "shape-property"; property: ShapeProperty; count: number }
  | { kind: "addition"; addition: AdditionQuestion }
  | { kind: "taking-away"; takingAway: TakingAwayQuestion }
  | { kind: "sequence"; sequence: CountingInStepsQuestion }
  | { kind: "height-extreme"; extreme: HeightExtreme }
  | { kind: "height-measure"; measure: MeasuringHeightQuestion }
  | { kind: "fraction"; fraction: FractionQuestion }
  | { kind: "clock"; clock: ClockQuestion }
  | { kind: "place-value"; columns: PlaceValueColumn[] }
  | { kind: "more-or-less"; moreOrLess: MoreAndLessQuestion }
  | { kind: "temperature"; temperature: TemperatureQuestion }
  | { kind: "polygon-clue"; clue: string }
  | { kind: "net"; shape: Shape3d }
  | { kind: "block-measure"; block: BlockMeasureQuestion };

const addWrongNumbers = (
  { whyRight, whyNot }: AnswerExplanation,
  answer: string,
  wrongChoices: readonly string[],
): AnswerExplanation => ({
  whyRight,
  whyNot: `${describeWrongNumbers(answer, wrongChoices)} ${whyNot}`.trim(),
});

export const explainMaths = (
  prompt: MathsPrompt,
  answer: string,
  wrongChoices: readonly string[],
): AnswerExplanation => {
  const withWrongNumbers = (explanation: AnswerExplanation) =>
    addWrongNumbers(explanation, answer, wrongChoices);
  switch (prompt.kind) {
    case "number-bond":
      return withWrongNumbers(explainNumberBond(prompt.numberBond));
    case "count":
      return withWrongNumbers(explainCount(prompt.count));
    case "one-more-one-less":
      return withWrongNumbers(explainOneMoreOneLess(prompt.oneMoreOneLess));
    case "addition":
      return withWrongNumbers(explainAddition(prompt.addition));
    case "taking-away":
      return withWrongNumbers(explainTakingAway(prompt.takingAway));
    case "sequence":
      return withWrongNumbers(explainSequence(prompt.sequence));
    case "height-measure":
      return withWrongNumbers(explainHeightMeasure(prompt.measure));
    case "place-value":
      return withWrongNumbers(explainPlaceValue(prompt.columns, answer));
    case "more-or-less":
      return withWrongNumbers(explainMoreOrLess(prompt.moreOrLess));
    case "temperature":
      return withWrongNumbers(explainTemperature(prompt.temperature));
    case "block-measure":
      return explainBlockMeasure(prompt.block, answer);
    case "height-extreme":
      return explainHeightExtreme(prompt.extreme, answer, wrongChoices);
    case "fraction":
      return explainFraction(prompt.fraction, wrongChoices);
    case "clock":
      return explainClock(prompt.clock);
    case "shape":
      return explainShape(prompt.shape, wrongChoices);
    case "shape-property":
      return explainShapeProperty(prompt.property, answer, wrongChoices);
    case "polygon-clue":
      return explainPolygon(answer, wrongChoices);
    case "net":
      return explainNet(prompt.shape, wrongChoices);
  }
};
