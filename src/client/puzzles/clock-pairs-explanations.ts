import type { YearGroup } from "../../curriculum/skills.js";
import {
  describeClockTime,
  formatTwentyFourHour,
  type ClockTime,
} from "../../curriculum/telling-the-time.js";
import {
  formatDigital,
  formatLongDuration,
  formatTwelveHour,
  readClockTime,
  romanNumerals,
  type ClockCard,
  type ClockWorking,
} from "./clock-pairs.js";
import { joinSentences } from "./step-explanations.js";

const minutesInAnHour = 60;

/** What a card is worth in words, however its face shows it. */
export const describeCardValue = (
  yearGroup: YearGroup,
  pairKey: number,
): string => {
  switch (yearGroup) {
    case 1:
    case 2:
      return describeClockTime(readClockTime(pairKey));
    case 3:
      return formatDigital(readClockTime(pairKey));
    case 4:
      return `${formatTwelveHour(pairKey)}, or ${formatTwentyFourHour(pairKey)}`;
    case 5:
      return formatTwelveHour(pairKey);
    case 6:
      return formatLongDuration(pairKey);
  }
};

const nextHour = (hour: number) => (hour % 12) + 1;

const explainClockHands = ({ hour, minutes }: ClockTime): string => {
  const mark = String(minutes / 5);
  const isNow = String(hour);
  const isNext = String(nextHour(hour));
  if (minutes === 0) {
    return hour === 12
      ? "Both hands point straight up to 12, so it is 12 o'clock."
      : `The long hand points to 12, so it is o'clock. The short hand points to ${isNow}.`;
  }
  if (minutes === 30) {
    return `The long hand points to 6. It is halfway round, so it is half past. The short hand has gone halfway from ${isNow} to ${isNext}.`;
  }
  if (minutes === 15) {
    return `The long hand points to 3. It has gone a quarter of the way round, so it is quarter past. The short hand has just gone past ${isNow}.`;
  }
  if (minutes === 45) {
    return `The long hand points to 9. It has a quarter of the way left to go, so it is quarter to. The short hand is nearly at ${isNext}.`;
  }
  if (minutes < 30) {
    const fives = Array.from({ length: minutes / 5 }, (_, index) =>
      String((index + 1) * 5),
    );
    return fives.length === 1
      ? `The long hand points to 1, which is 5 minutes past. The short hand has just gone past ${isNow}.`
      : `The long hand points to ${mark}. Count in fives from the top: ${fives.join(", ")}. That is ${String(minutes)} minutes past. The short hand has gone past ${isNow}.`;
  }
  const left = minutesInAnHour - minutes;
  return `The long hand points to ${mark}. It has ${String(left)} minutes left to reach the top, so it is ${String(left)} to. The short hand is on its way to ${isNext}.`;
};

const explainRomanClock = ({ hour, minutes }: ClockTime): string => {
  const mark = Math.floor(minutes / 5);
  const extra = minutes % 5;
  const marks = `${String(extra)} small ${extra === 1 ? "mark" : "marks"}`;
  const shortHand = `The short hour hand has gone past ${romanNumerals[hour % 12]}, which is ${String(hour)}.`;
  const longHand =
    mark === 0
      ? `The long minute hand is ${marks} past XII, so it is ${String(minutes)} ${minutes === 1 ? "minute" : "minutes"} past.`
      : `The long minute hand is ${marks} past ${romanNumerals[mark]}, which is ${String(mark)}. ${String(mark)} × 5 = ${String(mark * 5)}, and ${String(extra)} more makes ${String(minutes)} minutes.`;
  return `${shortHand} ${longHand}`;
};

const explainTwentyFourHour = (
  minuteOfDay: number,
  isOnClock: boolean,
): string => {
  const twelveHour = formatTwelveHour(minuteOfDay);
  const twentyFourHour = formatTwentyFourHour(minuteOfDay);
  const { hour, minutes } = readClockTime(minuteOfDay);
  const isMorning = minuteOfDay < 12 * minutesInAnHour;
  const reading = isOnClock
    ? `The hands show ${formatDigital({ hour, minutes })}, and the clock is marked ${isMorning ? "am" : "pm"}.`
    : "";
  if (hour === 12) {
    return joinSentences([
      reading,
      isMorning
        ? `The 24-hour clock starts again from 00 at midnight, so ${twelveHour} is ${twentyFourHour}.`
        : `The hour after midday stays as 12 on the 24-hour clock, so ${twelveHour} is ${twentyFourHour}.`,
    ]);
  }
  return joinSentences([
    reading,
    isMorning
      ? `Am means before midday, so the hour stays the same, and ${twelveHour} is ${twentyFourHour}.`
      : `Pm means after midday, so add 12 to the hour: ${String(hour)} + 12 = ${String(hour + 12)}. The minutes stay the same, so ${twelveHour} is ${twentyFourHour}.`,
    isMorning && hour < 10
      ? "A 24-hour time always has four digits, so a 0 goes in front."
      : "",
  ]);
};

/** Counts on in whole hours, then to the next o'clock, then the rest. */
const countOn = (
  start: number,
  total: number,
  format: (minuteOfDay: number) => string,
): string => {
  const hours = Math.floor(total / minutesInAnHour) * minutesInAnHour;
  const toNextHour =
    (minutesInAnHour - (start % minutesInAnHour)) % minutesInAnHour;
  const rest = total - hours;
  const jumps =
    toNextHour > 0 && rest > toNextHour
      ? [hours, toNextHour, rest - toNextHour]
      : [hours, rest];
  let time = start;
  const legs = jumps
    .filter((jump) => jump > 0)
    .map((jump) => {
      time += jump;
      return `${formatLongDuration(jump)} to ${format(time)}`;
    });
  return `Go on ${legs.join(", then ")}.`;
};

/** How the two cards of a pair come to the same thing. */
export const explainClockPair = (working: ClockWorking): string => {
  switch (working.kind) {
    case "read":
      return working.dial === "roman"
        ? explainRomanClock(working.time)
        : explainClockHands(working.time);
    case "twenty-four-hour":
      return explainTwentyFourHour(working.minuteOfDay, working.isOnClock);
    case "later": {
      const { start, minutesLater } = working;
      return joinSentences([
        `Start at ${formatTwelveHour(start)} and count on ${String(minutesLater)} minutes.`,
        minutesLater > minutesInAnHour
          ? `That is the same as ${formatLongDuration(minutesLater)}.`
          : "",
        countOn(start, minutesLater, formatTwelveHour),
      ]);
    }
    case "span": {
      const { start, duration, isTwentyFourHour } = working;
      const format = isTwentyFourHour ? formatTwentyFourHour : formatTwelveHour;
      return joinSentences([
        `Count on from ${format(start)} until you reach ${format(start + duration)}.`,
        countOn(start, duration, format),
        `Altogether that is ${formatLongDuration(duration)}.`,
      ]);
    }
  }
};

const checkingTips: Record<YearGroup, string> = {
  1: "Look at the long hand first, then the short hand.",
  2: "Look at the long hand first, then the short hand.",
  3: "Read the short hand for the hour, then the long hand for the minutes.",
  4: "To match, the minutes must be the same, and a pm hour must be 12 more.",
  5: "To match, the start time and the minutes added must reach exactly the later time.",
  6: "To match, counting on from the first time must take exactly that long.",
};

export type ClockMismatch = readonly [ClockCard, ClockCard];

export const nameMismatch = (
  yearGroup: YearGroup,
  [first, second]: ClockMismatch,
): string =>
  `${describeCardValue(yearGroup, first.pairKey)} with ${describeCardValue(yearGroup, second.pairKey)}`;

export const explainClockMisses = (
  yearGroup: YearGroup,
  mismatches: readonly ClockMismatch[],
): string =>
  joinSentences([
    ...mismatches.map(([first, second]) => {
      const values = `${describeCardValue(yearGroup, first.pairKey)} and the other shows ${describeCardValue(yearGroup, second.pairKey)}`;
      return yearGroup === 6
        ? `One card is worth ${describeCardValue(yearGroup, first.pairKey)}, but the other is worth ${describeCardValue(yearGroup, second.pairKey)}.`
        : yearGroup === 5
          ? `One card comes to ${describeCardValue(yearGroup, first.pairKey)}, but the other comes to ${describeCardValue(yearGroup, second.pairKey)}.`
          : `One card shows ${values}.`;
    }),
    checkingTips[yearGroup],
  ]);
