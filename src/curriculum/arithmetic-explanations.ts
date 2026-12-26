import type { AnswerExplanation } from "./answer-explanations.js";
import { formatNumber } from "./number-format.js";

const columnNames = [
  "ones",
  "tens",
  "hundreds",
  "thousands",
  "ten thousands",
  "hundred thousands",
] as const;

const hundredthsInOne = 100;

/** The digits of a whole number, ones first. */
const listDigits = (value: number): number[] =>
  Array.from(String(value), Number).toReversed();

const joinDigits = (digits: readonly number[]): number =>
  Number(digits.toReversed().join(""));

const listPlaceParts = (value: number): number[] =>
  listDigits(value)
    .map((digit, place) => digit * 10 ** place)
    .toReversed()
    .filter((part) => part > 0);

const joinSum = (parts: readonly number[]): string =>
  parts.map(formatNumber).join(" + ");

export const explainColumnAddition = (
  first: number,
  second: number,
): AnswerExplanation => {
  const secondDigits = listDigits(second);
  const steps: string[] = [];
  const digitsWithoutCarrying: number[] = [];
  let carried = 0;
  for (const [place, digit] of listDigits(first).entries()) {
    const added = secondDigits.at(place) ?? 0;
    const total = digit + added + carried;
    const carriedShown = carried === 0 ? "" : ` + ${String(carried)} carried`;
    steps.push(
      `${columnNames[place]} ${String(digit)} + ${String(added)}${carriedShown} = ${String(total)}`,
    );
    digitsWithoutCarrying.push((digit + added) % 10);
    carried = total >= 10 ? 1 : 0;
  }
  const answer = first + second;
  const withoutCarrying = joinDigits(digitsWithoutCarrying);
  return {
    whyRight: `Line up the digits and add each column from the right, carrying 1 whenever a column reaches 10: ${steps.join("; ")}. That makes ${formatNumber(answer)}.`,
    whyNot:
      withoutCarrying === answer
        ? `The usual slip is to line up the numbers from the left, which gives ${formatNumber(first + second * 10)}. Line up the ones with the ones, so that every digit is added to one with the same place value.`
        : `The usual slip is to forget the carried 1s, which gives ${formatNumber(withoutCarrying)}. When a column makes 10 or more, that ten belongs to the next column on the left, so it has to be added there.`,
  };
};

const subtractSmallerDigits = (first: number, second: number): number => {
  const secondDigits = listDigits(second);
  return joinDigits(
    listDigits(first).map((digit, place) =>
      Math.abs(digit - (secondDigits.at(place) ?? 0)),
    ),
  );
};

export const explainColumnSubtraction = (
  first: number,
  second: number,
): AnswerExplanation => {
  const secondDigits = listDigits(second);
  const steps: string[] = [];
  let exchanged = 0;
  for (const [place, digit] of listDigits(first).entries()) {
    const taken = secondDigits.at(place) ?? 0;
    const available = digit - exchanged;
    exchanged = available < taken ? 1 : 0;
    const top = available + exchanged * 10;
    steps.push(
      `${columnNames[place]} ${String(top)} − ${String(taken)} = ${String(top - taken)}`,
    );
  }
  const answer = first - second;
  const slip = subtractSmallerDigits(first, second);
  return {
    whyRight: `Subtract each column from the right. If the top digit is too small, exchange 1 from the next column to make 10 more: ${steps.join("; ")}. That leaves ${formatNumber(answer)}.`,
    whyNot:
      slip === answer
        ? `The usual slip is to line up the numbers from the left instead of matching ones with ones. Check by adding: ${formatNumber(answer)} + ${formatNumber(second)} = ${formatNumber(first)}.`
        : `The usual slip is to take the smaller digit from the larger one in every column, which gives ${formatNumber(slip)}. The bottom number is always taken from the top one, so a top digit that is too small needs an exchange.`,
  };
};

export const explainShortMultiplication = (
  first: number,
  second: number,
): AnswerExplanation => {
  const parts = listPlaceParts(first);
  const answer = first * second;
  const digits = listDigits(first);
  const withoutCarrying = joinDigits(
    digits.map((digit, place) =>
      place === digits.length - 1 ? digit * second : (digit * second) % 10,
    ),
  );
  return {
    whyRight: `Split ${formatNumber(first)} into ${joinSum(parts)} and multiply each part by ${String(second)}. Then add the results: ${joinSum(parts.map((part) => part * second))} = ${formatNumber(answer)}.`,
    whyNot:
      withoutCarrying === answer
        ? `The usual slip is to multiply only some of the digits. Every digit of ${formatNumber(first)} has to be multiplied by ${String(second)}, and a 0 still holds its place in the answer.`
        : `The usual slip is to forget the carried digits, which gives ${formatNumber(withoutCarrying)}. When a column makes 10 or more, its tens must be added to the next column on the left.`,
  };
};

export const explainLongMultiplication = (
  first: number,
  second: number,
): AnswerExplanation => {
  const ones = second % 10;
  const tens = second - ones;
  const byOnes = first * ones;
  const byTens = first * tens;
  return {
    whyRight: `Split ${String(second)} into ${String(tens)} + ${String(ones)}. ${formatNumber(first)} × ${String(ones)} = ${formatNumber(byOnes)} and ${formatNumber(first)} × ${String(tens)} = ${formatNumber(byTens)}. Adding the two rows gives ${formatNumber(byOnes)} + ${formatNumber(byTens)} = ${formatNumber(first * second)}.`,
    whyNot: `The usual slip is to leave out the 0 that holds the ones place in the second row. That multiplies by ${String(tens / 10)} instead of ${String(tens)}, so the row says ${formatNumber(byTens / 10)} and the total comes to only ${formatNumber(byOnes + byTens / 10)}.`,
  };
};

const describeDivision = (divisor: number, quotient: number): string => {
  const parts = listPlaceParts(quotient);
  const products = parts.map(
    (part) =>
      `${String(divisor)} × ${formatNumber(part)} = ${formatNumber(divisor * part)}`,
  );
  return `Build up ${formatNumber(divisor * quotient)} in groups of ${String(divisor)}: ${products.join(", ")}. These add up to ${formatNumber(divisor * quotient)}, so the answer is ${joinSum(parts)} = ${formatNumber(quotient)}.`;
};

const describeFirstRemainder = (
  dividend: number,
  divisor: number,
): string | undefined => {
  let current = 0;
  const digits = listDigits(dividend).toReversed();
  for (const [position, digit] of digits.entries()) {
    current = current * 10 + digit;
    const remainder = current % divisor;
    if (current >= divisor && remainder > 0 && position < digits.length - 1) {
      return `${String(current)} ÷ ${String(divisor)} is ${String(Math.floor(current / divisor))} remainder ${String(remainder)}, and that ${String(remainder)} joins the next digit to make ${String(remainder * 10 + digits[position + 1])}`;
    }
    current = remainder;
  }
  return undefined;
};

export const explainShortDivision = (
  divisor: number,
  quotient: number,
): AnswerExplanation => {
  const dividend = divisor * quotient;
  const withoutZeros = String(quotient).replaceAll("0", "");
  const firstRemainder = describeFirstRemainder(dividend, divisor);
  const check = `Check by multiplying: ${formatNumber(quotient)} × ${String(divisor)} = ${formatNumber(dividend)}.`;
  const describeSlip = (): string => {
    if (withoutZeros !== String(quotient)) {
      return `The usual slip is to leave out a 0 and answer ${formatNumber(Number(withoutZeros))}. When a step of the division gives nothing, a 0 has to hold its place in the answer.`;
    }
    return firstRemainder === undefined
      ? "The usual slip is to lose track of which digit is being divided, so that one is missed out."
      : `The usual slip is to forget to carry a remainder. Here ${firstRemainder}.`;
  };
  return {
    whyRight: describeDivision(divisor, quotient),
    whyNot: `${describeSlip()} ${check}`,
  };
};

export const explainLongDivision = (
  divisor: number,
  quotient: number,
): AnswerExplanation => {
  const dividend = divisor * quotient;
  const describeTry = (tried: number): string =>
    `${String(divisor)} × ${formatNumber(tried)} = ${formatNumber(divisor * tried)}`;
  return {
    whyRight: describeDivision(divisor, quotient),
    whyNot: `The usual slip is to be one group of ${String(divisor)} out. ${describeTry(quotient - 1)} is ${String(divisor)} too small, and ${describeTry(quotient + 1)} is ${String(divisor)} too big for ${formatNumber(dividend)}. Listing multiples of ${String(divisor)} first makes each step safer.`,
  };
};

export interface WrittenFraction {
  numerator: number;
  denominator: number;
}

const writeFraction = ({ numerator, denominator }: WrittenFraction): string =>
  `${String(numerator)}/${String(denominator)}`;

const findLowestCommonMultiple = (first: number, second: number): number => {
  let multiple = Math.max(first, second);
  while (multiple % first !== 0 || multiple % second !== 0) {
    multiple += Math.max(first, second);
  }
  return multiple;
};

const describeSameValue = (
  fraction: WrittenFraction,
  answer: string,
): string =>
  writeFraction(fraction) === answer
    ? "."
    : `, which is the same as ${answer}.`;

const describeMixedNumbers = (
  fractions: readonly WrittenFraction[],
): string => {
  const mixed = fractions
    .filter(({ numerator, denominator }) => numerator > denominator)
    .map((fraction) => {
      const { numerator, denominator } = fraction;
      return `${String(Math.floor(numerator / denominator))} ${String(numerator % denominator)}/${String(denominator)} = ${writeFraction(fraction)}`;
    });
  return mixed.length === 0
    ? ""
    : `Change mixed numbers to improper fractions: ${mixed.join(" and ")}. `;
};

const keepFractionPart = ({
  numerator,
  denominator,
}: WrittenFraction): WrittenFraction => ({
  numerator: numerator % denominator,
  denominator,
});

export const explainFractionSum = (
  first: WrittenFraction,
  second: WrittenFraction,
  operation: "+" | "−",
  answer: string,
): AnswerExplanation => {
  const denominator = findLowestCommonMultiple(
    first.denominator,
    second.denominator,
  );
  const convert = (fraction: WrittenFraction): WrittenFraction => ({
    numerator: (fraction.numerator * denominator) / fraction.denominator,
    denominator,
  });
  const firstConverted = convert(first);
  const secondConverted = convert(second);
  const result = {
    numerator:
      operation === "+"
        ? firstConverted.numerator + secondConverted.numerator
        : firstConverted.numerator - secondConverted.numerator,
    denominator,
  };
  const describeConversion = (
    fraction: WrittenFraction,
    converted: WrittenFraction,
  ): string =>
    fraction.denominator === denominator
      ? `${writeFraction(fraction)} is already in that form`
      : `${writeFraction(fraction)} = ${writeFraction(converted)}`;
  const firstPart = keepFractionPart(first);
  const secondPart = keepFractionPart(second);
  return {
    whyRight: `${describeMixedNumbers([first, second])}Both fractions need the same denominator, and ${String(denominator)} works: ${describeConversion(first, firstConverted)} and ${describeConversion(second, secondConverted)}. Then ${writeFraction(firstConverted)} ${operation} ${writeFraction(secondConverted)} = ${writeFraction(result)}${describeSameValue(result, answer)}`,
    whyNot:
      operation === "+"
        ? `The usual slip is to add the tops and then add the bottoms, turning ${writeFraction(firstPart)} + ${writeFraction(secondPart)} into ${String(firstPart.numerator + secondPart.numerator)}/${String(firstPart.denominator + secondPart.denominator)}. The denominator only names the size of the parts, so it has to match first and then stay the same.`
        : `The usual slip is to subtract the tops and the bottoms separately. In ${writeFraction(firstPart)} and ${writeFraction(secondPart)} the parts are different sizes, so they can't be taken away until both are changed to parts of the same size.`,
  };
};

export const explainFractionProduct = (
  first: WrittenFraction,
  second: WrittenFraction,
  answer: string,
): AnswerExplanation => {
  const product = {
    numerator: first.numerator * second.numerator,
    denominator: first.denominator * second.denominator,
  };
  return {
    whyRight: `Multiply the numerators, ${String(first.numerator)} × ${String(second.numerator)} = ${String(product.numerator)}, and the denominators, ${String(first.denominator)} × ${String(second.denominator)} = ${String(product.denominator)}. That gives ${writeFraction(product)}${describeSameValue(product, answer)}`,
    whyNot: `The usual slip is to turn the second fraction upside down, which gives ${String(first.numerator * second.denominator)}/${String(first.denominator * second.numerator)}, but that is for dividing. Finding part of ${writeFraction(first)} must give an answer smaller than ${writeFraction(first)}.`,
  };
};

export const explainFractionOfWhole = (
  fraction: WrittenFraction,
  whole: number,
): AnswerExplanation => {
  const { numerator, denominator } = fraction;
  const onePart = whole / denominator;
  const taken =
    numerator === 1
      ? `The numerator is 1, so one part is all you need.`
      : `Then take ${String(numerator)} of those parts: ${String(onePart)} × ${String(numerator)} = ${String(onePart * numerator)}.`;
  return {
    whyRight: `Multiplying by ${writeFraction(fraction)} is the same as finding ${writeFraction(fraction)} of ${String(whole)}. Divide by the denominator to find one part: ${String(whole)} ÷ ${String(denominator)} = ${String(onePart)}. ${taken}`,
    whyNot: `The usual slip is to multiply the top and the bottom by ${String(whole)}. That gives ${String(numerator * whole)}/${String(denominator * whole)}, which is just ${writeFraction(fraction)} again. Only the numerator is multiplied by a whole number.`,
  };
};

export const explainFractionDivision = (
  fraction: WrittenFraction,
  divisor: number,
  answer: string,
): AnswerExplanation => {
  const { numerator, denominator } = fraction;
  const result = { numerator, denominator: denominator * divisor };
  return {
    whyRight: `Dividing by ${String(divisor)} is the same as multiplying by 1/${String(divisor)}. The numerator stays as ${String(numerator)} and the denominator becomes ${String(denominator)} × ${String(divisor)} = ${String(result.denominator)}. That gives ${writeFraction(result)}${describeSameValue(result, answer)}`,
    whyNot: `The usual slip is to multiply the numerator by ${String(divisor)}, which gives ${String(numerator * divisor)}/${String(denominator)}. That is ${String(divisor)} times bigger than ${writeFraction(fraction)}, but sharing it into ${String(divisor)} equal parts must make it smaller.`,
  };
};

const writeHundredths = (scaled: number): string =>
  (scaled / hundredthsInOne).toFixed(2);

const showHundredths = (scaled: number): string =>
  formatNumber(scaled / hundredthsInOne);

const countDecimalPlaces = (scaled: number): number =>
  showHundredths(scaled).split(".").at(1)?.length ?? 0;

const readWithoutPoint = (scaled: number): number =>
  Number(showHundredths(scaled).replace(".", ""));

export const explainDecimalAddition = (
  first: number,
  second: number,
): AnswerExplanation => {
  const firstWholes = Math.floor(first / hundredthsInOne);
  const secondWholes = Math.floor(second / hundredthsInOne);
  const firstPart = first % hundredthsInOne;
  const secondPart = second % hundredthsInOne;
  const wholes = firstWholes + secondWholes;
  const parts = firstPart + secondPart;
  const answer = showHundredths(first + second);
  const mostPlaces = Math.max(
    countDecimalPlaces(first),
    countDecimalPlaces(second),
  );
  const describeSlip = (): string => {
    if (countDecimalPlaces(first) !== countDecimalPlaces(second)) {
      const misaligned =
        (readWithoutPoint(first) + readWithoutPoint(second)) / 10 ** mostPlaces;
      return `The usual slip is to line up the last digits instead of the decimal points, which gives ${formatNumber(misaligned)}. Digits can only be added to digits with the same place value.`;
    }
    if (mostPlaces === 0) {
      return `The usual slip is to line up the numbers from the left, so that the ${showHundredths(second)} is added to the tens. That gives ${showHundredths(first + second * 10)}. Its place value is ones, so it belongs with the ones.`;
    }
    return parts >= hundredthsInOne
      ? `The usual slip is to forget to carry when the decimal parts pass 1 whole, which gives ${showHundredths(wholes * hundredthsInOne + parts - hundredthsInOne)}. The extra 1 has to join the whole numbers.`
      : `The usual slip is to leave out the decimal point, which gives ${formatNumber(readWithoutPoint(first) + readWithoutPoint(second))}. A quick estimate, ${String(firstWholes)} + ${String(secondWholes)} = ${String(wholes)}, shows that this is far too big.`;
  };
  return {
    whyRight: `Line up the decimal points and give both numbers two decimal places: ${writeHundredths(first)} + ${writeHundredths(second)}. The whole numbers make ${String(firstWholes)} + ${String(secondWholes)} = ${String(wholes)} and the decimal parts make ${writeHundredths(firstPart)} + ${writeHundredths(secondPart)} = ${writeHundredths(parts)}, so the total is ${answer}.`,
    whyNot: describeSlip(),
  };
};

export const explainDecimalSubtraction = (
  first: number,
  second: number,
): AnswerExplanation => {
  const answer = first - second;
  const nextWhole = Math.ceil(second / hundredthsInOne) * hundredthsInOne;
  const upToWhole = nextWhole - second;
  const fromWhole = first - nextWhole;
  const slip = subtractSmallerDigits(first, second);
  const countUp =
    upToWhole > 0 && fromWhole > 0
      ? `Then count up from ${writeHundredths(second)}: ${writeHundredths(upToWhole)} takes you to ${writeHundredths(nextWhole)}, and another ${writeHundredths(fromWhole)} takes you to ${writeHundredths(first)}. ${writeHundredths(upToWhole)} + ${writeHundredths(fromWhole)} = ${showHundredths(answer)}.`
      : `Then subtract the hundredths: ${String(first)} hundredths − ${String(second)} hundredths = ${String(answer)} hundredths, which is ${showHundredths(answer)}.`;
  return {
    whyRight: `Line up the decimal points and give both numbers two decimal places: ${writeHundredths(first)} − ${writeHundredths(second)}. ${countUp}`,
    whyNot:
      slip === answer
        ? `The usual slip is to line up the last digits instead of the decimal points. Check by adding: ${showHundredths(answer)} + ${showHundredths(second)} = ${showHundredths(first)}.`
        : `The usual slip is to take the smaller digit from the larger one in every column, which gives ${showHundredths(slip)}. The bottom digit is always taken from the top one, so a top digit that is too small needs an exchange.`,
  };
};

export interface PowerOfTenSum {
  shown: string;
  answer: string;
  power: number;
  powerPlaces: number;
  isMultiplying: boolean;
}

const describePlaces = (places: number): string =>
  `${String(places)} ${places === 1 ? "place" : "places"}`;

export const explainPowerOfTen = ({
  shown,
  answer,
  power,
  powerPlaces,
  isMultiplying,
}: PowerOfTenSum): AnswerExplanation => {
  const powerShown = formatNumber(power);
  const [direction, otherDirection] = isMultiplying
    ? ["left", "right"]
    : ["right", "left"];
  const whyRight = isMultiplying
    ? `Multiplying by ${powerShown} makes every digit worth ${powerShown} times as much, so each digit moves ${describePlaces(powerPlaces)} to the left. ${shown} becomes ${answer}.`
    : `Dividing by ${powerShown} makes every digit worth ${powerShown} times less, so each digit moves ${describePlaces(powerPlaces)} to the right. ${shown} becomes ${answer}.`;
  if (isMultiplying && shown.includes(".")) {
    const zeros = "0".repeat(powerPlaces);
    return {
      whyRight,
      whyNot: `The usual slip is to write ${powerPlaces === 1 ? "a zero" : `${String(powerPlaces)} zeros`} on the end. That gives ${shown}${zeros}, which is still equal to ${shown}, because zeros after the last decimal digit don't change the value. The digits have to move instead.`,
    };
  }
  return {
    whyRight,
    whyNot: `The usual slip is to move the digits the wrong way or by the wrong number of places. Moving them to the ${otherDirection} would make the number ${isMultiplying ? "smaller" : "bigger"}, and ${powerShown} has ${powerPlaces === 1 ? "one zero" : `${String(powerPlaces)} zeros`}, so they move exactly ${describePlaces(powerPlaces)} to the ${direction}.`,
  };
};

const describePercentageWorking = (
  percentage: number,
  amount: number,
): string => {
  const shownAmount = formatNumber(amount);
  const tenPercent = amount / 10;
  const answer = formatNumber((percentage * amount) / 100);
  const tenStep = `10% is ${shownAmount} ÷ 10 = ${formatNumber(tenPercent)}`;
  const tens = Math.floor(percentage / 10);
  switch (percentage) {
    case 1: {
      return `1% is one part out of 100, so divide by 100: ${shownAmount} ÷ 100 = ${answer}.`;
    }
    case 5: {
      return `${tenStep}. 5% is half of 10%, and half of ${formatNumber(tenPercent)} is ${answer}.`;
    }
    case 10: {
      return `10% is one tenth, so divide by 10: ${shownAmount} ÷ 10 = ${answer}.`;
    }
    case 25: {
      return `25% is one quarter, so divide by 4: ${shownAmount} ÷ 4 = ${answer}.`;
    }
    case 50: {
      return `50% is one half, so divide by 2: ${shownAmount} ÷ 2 = ${answer}.`;
    }
    case 75: {
      return `75% is three quarters. One quarter is ${shownAmount} ÷ 4 = ${formatNumber(amount / 4)}, and three of those are ${formatNumber(amount / 4)} × 3 = ${answer}.`;
    }
    case 90: {
      return `${tenStep}. 90% is 10% less than the whole amount, so ${shownAmount} − ${formatNumber(tenPercent)} = ${answer}.`;
    }
    default: {
      if (percentage % 10 === 0) {
        return `${tenStep}. ${String(percentage)}% is ${String(tens)} lots of 10%, so ${formatNumber(tenPercent)} × ${String(tens)} = ${answer}.`;
      }
      const tensShown =
        tens === 1
          ? ""
          : `, so ${String(tens * 10)}% is ${formatNumber(tenPercent * tens)}`;
      return `${tenStep}${tensShown}. 5% is half of 10%, which is ${formatNumber(tenPercent / 2)}. ${formatNumber(tenPercent * tens)} + ${formatNumber(tenPercent / 2)} = ${answer}.`;
    }
  }
};

export const explainPercentage = (
  percentage: number,
  amount: number,
): AnswerExplanation => {
  const whyRight = describePercentageWorking(percentage, amount);
  if (percentage === 1) {
    return {
      whyRight,
      whyNot: `The usual slip is to divide by 10, which gives ${formatNumber(amount / 10)}, but that is 10%. Per cent means out of 100, so 1% comes from dividing by 100.`,
    };
  }
  if (percentage === 10) {
    return {
      whyRight,
      whyNot: `The usual slip is to divide by 100, which gives ${formatNumber(amount / 100)}, but that is only 1%. Ten lots of 1% make 10%, so 10% comes from dividing by 10.`,
    };
  }
  return {
    whyRight,
    whyNot: `The usual slip is to divide by ${String(percentage)}, because dividing by 10 works for 10%. It doesn't work for other percentages: ${String(percentage)}% means ${String(percentage)} out of every 100, which is ${String(percentage)}/100 of ${formatNumber(amount)}.`,
  };
};

const show = formatNumber;

export const explainAddThenMultiply = (
  first: number,
  second: number,
  third: number,
): AnswerExplanation => ({
  whyRight: `Multiplication comes before addition, wherever it is written. First ${show(second)} × ${show(third)} = ${show(second * third)}, then ${show(first)} + ${show(second * third)} = ${show(first + second * third)}.`,
  whyNot: `The usual slip is to work from left to right. ${show(first)} + ${show(second)} = ${show(first + second)}, and ${show(first + second)} × ${show(third)} = ${show((first + second) * third)}, but that would need brackets around ${show(first)} + ${show(second)}.`,
});

export const explainSubtractProduct = (
  first: number,
  second: number,
  third: number,
): AnswerExplanation => ({
  whyRight: `Multiplication comes before subtraction, wherever it is written. First ${show(second)} × ${show(third)} = ${show(second * third)}, then ${show(first)} − ${show(second * third)} = ${show(first - second * third)}.`,
  whyNot: `The usual slip is to work from left to right. ${show(first)} − ${show(second)} = ${show(first - second)}, and ${show(first - second)} × ${show(third)} = ${show((first - second) * third)}, but that would need brackets around ${show(first)} − ${show(second)}.`,
});

export const explainBracketedSum = (
  first: number,
  second: number,
  third: number,
): AnswerExplanation => ({
  whyRight: `Brackets are worked out first: ${show(first)} + ${show(second)} = ${show(first + second)}. Then ${show(first + second)} × ${show(third)} = ${show((first + second) * third)}.`,
  whyNot: `The usual slip is to ignore the brackets and multiply first: ${show(second)} × ${show(third)} = ${show(second * third)}, then ${show(first)} + ${show(second * third)} = ${show(first + second * third)}. The brackets mean that both numbers inside them are multiplied by ${show(third)}.`,
});

export const explainDivideThenAdd = (
  divisor: number,
  quotient: number,
  added: number,
): AnswerExplanation => ({
  whyRight: `Division comes before addition. First ${show(divisor * quotient)} ÷ ${show(divisor)} = ${show(quotient)}, then ${show(quotient)} + ${show(added)} = ${show(quotient + added)}.`,
  whyNot: `The usual slip is to add first and divide by ${show(divisor)} + ${show(added)} = ${show(divisor + added)}. That would need brackets around ${show(divisor)} + ${show(added)}. Without them, only the ${show(divisor)} is used for dividing.`,
});

export const explainBracketedDifference = (
  first: number,
  from: number,
  taken: number,
): AnswerExplanation => ({
  whyRight: `Brackets are worked out first: ${show(from)} − ${show(taken)} = ${show(from - taken)}. Then ${show(first)} × ${show(from - taken)} = ${show(first * (from - taken))}.`,
  whyNot: `The usual slip is to ignore the brackets and work from left to right: ${show(first)} × ${show(from)} = ${show(first * from)}, then ${show(first * from)} − ${show(taken)} = ${show(first * from - taken)}. The brackets mean that the subtraction must come first.`,
});

export const explainSquare = (base: number): AnswerExplanation => ({
  whyRight: `Squaring a number means multiplying it by itself. ${show(base)}² is ${show(base)} × ${show(base)} = ${show(base ** 2)}, the number of small squares in a square with sides of ${show(base)}.`,
  whyNot: `The usual slip is to double the number: ${show(base)} × 2 = ${show(base * 2)}. The small 2 doesn't mean times 2. It tells you how many times ${show(base)} is written in the multiplication.`,
});

export const explainCube = (base: number): AnswerExplanation => ({
  whyRight: `Cubing a number means using it three times in a multiplication. ${show(base)}³ is ${show(base)} × ${show(base)} × ${show(base)}. ${show(base)} × ${show(base)} = ${show(base ** 2)}, and ${show(base ** 2)} × ${show(base)} = ${show(base ** 3)}.`,
  whyNot: `The usual slip is to multiply by 3: ${show(base)} × 3 = ${show(base * 3)}. The small 3 doesn't mean times 3. It tells you how many times ${show(base)} is written in the multiplication.`,
});

export const explainSquarePlusCube = (
  squared: number,
  cubed: number,
): AnswerExplanation => ({
  whyRight: `Work out the powers before adding. ${show(squared)}² = ${show(squared)} × ${show(squared)} = ${show(squared ** 2)}, and ${show(cubed)}³ = ${show(cubed)} × ${show(cubed)} × ${show(cubed)} = ${show(cubed ** 3)}. Then ${show(squared ** 2)} + ${show(cubed ** 3)} = ${show(squared ** 2 + cubed ** 3)}.`,
  whyNot: `The usual slip is to treat the small numbers as times 2 and times 3: ${show(squared * 2)} + ${show(cubed * 3)} = ${show(squared * 2 + cubed * 3)}. A power tells you how many times to write the number in a multiplication, not what to multiply it by.`,
});
