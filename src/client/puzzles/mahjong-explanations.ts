import type { AmountFace } from "../../curriculum/matching-amounts.js";
import type { YearGroup } from "../../curriculum/skills.js";
import type { MahjongTile } from "./mahjong.js";
import { capitalise, joinSentences } from "./step-explanations.js";

type FacePair = readonly [AmountFace, AmountFace];
export type TileMismatch = readonly [MahjongTile, MahjongTile];

const tidy = (value: number): string => String(Math.round(value * 1000) / 1000);

const fractionNames: Readonly<Record<string, string>> = {
  "1/2": "one half",
  "1/3": "one third",
  "1/4": "one quarter",
  "2/4": "two quarters",
  "3/4": "three quarters",
};

const nameFraction = (written: string) => fractionNames[written] ?? written;

const readAmount = (written: string): number => {
  if (written.endsWith("%")) {
    return Number(written.slice(0, -1)) / 100;
  }
  const [top, bottom = 1] = written.split("/").map(Number);
  return top / bottom;
};

/** A tile's amount as a Child would write it. */
export const writeFace = (face: AmountFace): string => {
  switch (face.kind) {
    case "words":
      return face.text;
    case "fraction":
      return `${String(face.numerator)}/${String(face.denominator)}`;
    case "dots":
      return `${String(face.count)} ${face.count === 1 ? "dot" : "dots"}`;
    case "shaded-shape":
      return `a ${face.shape} with ${nameFraction(`${String(face.shaded)}/${String(face.parts)}`)} shaded`;
  }
};

const explainDots = (count: number): string => {
  if (count <= 5) {
    const counted = Array.from({ length: count }, (_, index) =>
      String(index + 1),
    ).join(", ");
    return count === 1
      ? "There is just 1 dot, and the number is 1."
      : `Count the dots: ${counted}. So the dots match the number ${String(count)}.`;
  }
  if (count < 10) {
    return `The top row has 5 dots. ${String(count - 5)} more makes ${String(count)}. So the dots match the number ${String(count)}.`;
  }
  if (count === 10) {
    return "The frame is full. A full frame has 10 dots, so it matches the number 10.";
  }
  return count === 20
    ? "Both frames are full. 10 and 10 make 20, so they match the number 20."
    : `The first frame is full, so it has 10 dots. ${String(count - 10)} more makes ${String(count)}. So the dots match the number ${String(count)}.`;
};

const explainShapeFace = (face: AmountFace): string => {
  switch (face.kind) {
    case "shaded-shape":
      return `The ${face.shape} has ${String(face.parts)} equal parts and ${String(face.shaded)} ${face.shaded === 1 ? "is" : "are"} shaded. That is ${nameFraction(`${String(face.shaded)}/${String(face.parts)}`)}.`;
    case "fraction":
      return `${writeFace(face)} means ${String(face.numerator)} out of ${String(face.denominator)} equal parts.`;
    default:
      return "";
  }
};

const explainShapePair = (faces: FacePair): string => {
  const parts = faces.map((face) =>
    face.kind === "fraction"
      ? face.denominator
      : face.kind === "shaded-shape"
        ? face.parts
        : 0,
  );
  const areHalvesAndQuarters = parts.includes(2) && parts.includes(4);
  return joinSentences([
    ...faces.map(explainShapeFace),
    areHalvesAndQuarters
      ? "Two quarters cover the same amount as one half."
      : "",
  ]);
};

const divideBoth = (written: string, amountKey: string): string => {
  const [top] = written.split("/").map(Number);
  const [simpleTop] = amountKey.split("/").map(Number);
  return `Divide the top and bottom of ${written} by ${String(top / simpleTop)} and you get ${amountKey}.`;
};

const explainEquivalent = (
  fractions: readonly string[],
  amountKey: string,
): string => {
  const unsimplified = fractions.filter((written) => written !== amountKey);
  return joinSentences([
    ...unsimplified.map((written) => divideBoth(written, amountKey)),
    "Dividing both by the same number doesn't change how much the fraction is worth, so they are equivalent.",
  ]);
};

const explainAsDecimal = (written: string, decimal: string): string => {
  const [top, bottom] = written.split("/").map(Number);
  if (bottom === 10) {
    return `${written} means ${String(top)} ${top === 1 ? "tenth" : "tenths"}. The first place after the decimal point is for tenths, so it is ${decimal}.`;
  }
  if (bottom === 100) {
    const hundredths = `${written} means ${String(top)} ${top === 1 ? "hundredth" : "hundredths"}`;
    return top < 10
      ? `${hundredths}. There are no tenths, so a 0 holds that place, and it is ${decimal}.`
      : `${hundredths}. Hundredths fill two places after the decimal point, so it is ${decimal}.`;
  }
  if (10 % bottom === 0) {
    const tenths = String((top * 10) / bottom);
    return `Multiply the top and bottom of ${written} by ${String(10 / bottom)} to get ${tenths}/10. That is ${tenths} tenths, or ${decimal}.`;
  }
  if (100 % bottom === 0) {
    const hundredths = String((top * 100) / bottom);
    return `Multiply the top and bottom of ${written} by ${String(100 / bottom)} to get ${hundredths}/100. That is ${hundredths} hundredths, or ${decimal}.`;
  }
  return `A fraction is a division, so divide the top by the bottom: ${String(top)} ÷ ${String(bottom)} = ${decimal}.`;
};

const explainAsPercent = (written: string, percent: string): string => {
  const [top, bottom] = written.split("/").map(Number);
  if (bottom === 100) {
    return `Per cent means out of 100, and ${written} is ${String(top)} out of 100, so it is ${percent}.`;
  }
  return 100 % bottom === 0
    ? `Per cent means out of 100. Multiply the top and bottom of ${written} by ${String(100 / bottom)} to get ${String((top * 100) / bottom)}/100, so it is ${percent}.`
    : `Divide the top by the bottom: ${String(top)} ÷ ${String(bottom)} = ${tidy(top / bottom)}. Per cent means out of 100, so multiply by 100 to get ${percent}.`;
};

const explainWrittenPair = (faces: FacePair, amountKey: string): string => {
  const written = faces.map(writeFace);
  const fractions = written.filter((text) => text.includes("/"));
  const percent = written.find((text) => text.endsWith("%"));
  const decimal = written.find(
    (text) => !text.includes("/") && !text.endsWith("%"),
  );
  if (fractions.length === 2) {
    return explainEquivalent(fractions, amountKey);
  }
  const [fraction] = fractions;
  if (percent === undefined) {
    return explainAsDecimal(fraction, decimal ?? "");
  }
  return decimal === undefined
    ? explainAsPercent(fraction, percent)
    : `Per cent means out of 100, so multiply the decimal by 100. The digits move two places to the left: ${decimal} × 100 = ${percent.slice(0, -1)}, which is ${percent}.`;
};

/** Why two tiles show the same amount. */
export const explainTilePair = (
  yearGroup: YearGroup,
  faces: FacePair,
  amountKey: string,
): string => {
  switch (yearGroup) {
    case 1:
      return explainDots(Number(amountKey));
    case 2:
      return explainShapePair(faces);
    default:
      return explainWrittenPair(faces, amountKey);
  }
};

/** The amount in the form that is easiest to compare in each Year. */
const compareAs = (yearGroup: YearGroup, amountKey: string): string => {
  const amount = readAmount(amountKey);
  switch (yearGroup) {
    case 2:
      return nameFraction(amountKey);
    case 4: {
      const hundredths = tidy(amount * 100);
      return `${hundredths} ${hundredths === "1" ? "hundredth" : "hundredths"}`;
    }
    case 5:
    case 6:
      return `${tidy(amount * 100)}%`;
    default:
      return amountKey;
  }
};

const describeWorth = (yearGroup: YearGroup, tile: MahjongTile): string => {
  const written = writeFace(tile.face);
  const worth = compareAs(yearGroup, tile.amountKey);
  return written === worth ? written : `${written}, which is ${worth}`;
};

export const nameTileMismatch = ([first, second]: TileMismatch): string =>
  `${writeFace(first.face)} with ${writeFace(second.face)}`;

export const explainTileMisses = (
  yearGroup: YearGroup,
  mismatches: readonly TileMismatch[],
): string =>
  joinSentences(
    mismatches.map(([first, second]) => {
      const [firstAmount, secondAmount] = [first, second].map(({ amountKey }) =>
        readAmount(amountKey),
      );
      if (yearGroup === 1) {
        const [larger, smaller] = [
          Math.max(firstAmount, secondAmount),
          Math.min(firstAmount, secondAmount),
        ];
        return `${String(larger)} is ${String(larger - smaller)} more than ${String(smaller)}, so they don't match.`;
      }
      const isMore = firstAmount > secondAmount;
      return yearGroup === 2
        ? `${capitalise(compareAs(2, first.amountKey))} is ${isMore ? "more" : "less"} than ${compareAs(2, second.amountKey)}, so they don't match.`
        : `One tile is ${describeWorth(yearGroup, first)}. The other is ${describeWorth(yearGroup, second)}, so it is ${isMore ? "smaller" : "bigger"}.`;
    }),
  );
