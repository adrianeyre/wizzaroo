import type { AnswerExplanation } from "./answer-explanations.js";
import { InvalidCurriculumFileError } from "./curriculum-file.js";
import {
  buildSequenceQuestion,
  gapMark,
  type EnglishGameContent,
  type EnglishQuestion,
} from "./english-questions.js";

const alphabet = Array.from("abcdefghijklmnopqrstuvwxyz");
const shownLetterCount = 3;
const slipReach = 4;

const mostNamedSlips = 4;

const joinWithAnd = (words: readonly string[]): string =>
  words.length < 2
    ? words.join("")
    : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;

const nameLetters = (letters: readonly string[]): string =>
  letters.length === 1
    ? `The letter ${letters[0]} comes`
    : `The letters ${joinWithAnd(letters)} come`;

const explainLetterSlips = (
  answer: string,
  previousLetter: string,
  slips: readonly string[],
): string => {
  if (slips.length > mostNamedSlips) {
    return `The other letters do not fit here. They come before ${previousLetter} or after ${answer}.`;
  }
  const earlierLetters = slips.filter((letter) => letter < answer);
  const laterLetters = slips.filter((letter) => letter > answer);
  return [
    earlierLetters.length > 0
      ? `${nameLetters(earlierLetters)} before ${previousLetter}.`
      : "",
    laterLetters.length > 0
      ? `${nameLetters(laterLetters)} later, after ${answer}.`
      : "",
  ]
    .filter((sentence) => sentence !== "")
    .join(" ");
};

const listLetterSlips = (
  answerIndex: number,
  shown: readonly string[],
): string[] =>
  alphabet.filter(
    (letter, index) =>
      index !== answerIndex &&
      Math.abs(index - answerIndex) <= slipReach &&
      !shown.includes(letter),
  );

const buildNextLetterQuestion = (answerIndex: number): EnglishQuestion => {
  const shown = alphabet.slice(answerIndex - shownLetterCount, answerIndex);
  const answer = alphabet[answerIndex];
  const previousLetter = alphabet[answerIndex - 1];
  const slips = listLetterSlips(answerIndex, shown);
  return buildSequenceQuestion([...shown, gapMark], answer, slips, {
    whyRight: `Say the alphabet: ${[...shown, answer].join(", ")}. The letter ${answer} comes just after ${previousLetter}.`,
    whyNot: explainLetterSlips(answer, previousLetter, slips),
  });
};

const buildMiddleLetterQuestion = (answerIndex: number): EnglishQuestion => {
  const shown = [alphabet[answerIndex - 1], alphabet[answerIndex + 1]];
  const [previousLetter, nextLetter] = shown;
  const answer = alphabet[answerIndex];
  const slips = listLetterSlips(answerIndex, shown);
  return buildSequenceQuestion(
    [previousLetter, gapMark, nextLetter],
    answer,
    slips,
    {
      whyRight: `Say the alphabet: ${previousLetter}, ${answer}, ${nextLetter}. The letter ${answer} comes just after ${previousLetter} and just before ${nextLetter}.`,
      whyNot: explainLetterSlips(answer, previousLetter, slips),
    },
  );
};

const listIndexesBetween = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, offset) => first + offset);

interface AdjectiveForms {
  base: string;
  comparative: string;
  superlative: string;
  comparativeSlips: string[];
  superlativeSlips: string[];
  comparativeExplanation: AnswerExplanation;
  superlativeExplanation: AnswerExplanation;
}

const adjectiveForms: AdjectiveForms[] = [
  {
    base: "big",
    comparative: "bigger",
    superlative: "biggest",
    comparativeSlips: ["biger", "biggor", "more big"],
    superlativeSlips: ["bigest", "biggist", "most big"],
    comparativeExplanation: {
      whyRight:
        "Big has a short vowel sound, i, and ends in one g. We double the g to keep the vowel short, then add er. Bigger compares two things.",
      whyNot:
        "The spelling biger has only one g, and biggor ends in or instead of er. We don't say more big, because short words like big just add er.",
    },
    superlativeExplanation: {
      whyRight:
        "Big has a short vowel sound, so we double the g and add est. Biggest means more big than all the rest.",
      whyNot:
        "The spelling bigest has only one g, and biggist ends in ist instead of est. We don't say most big, because short words like big just add est.",
    },
  },
  {
    base: "hot",
    comparative: "hotter",
    superlative: "hottest",
    comparativeSlips: ["hoter", "hotier", "more hot"],
    superlativeSlips: ["hotest", "hottist", "most hot"],
    comparativeExplanation: {
      whyRight:
        "Hot has a short vowel sound, o, and ends in one t. We double the t to keep the vowel short, then add er.",
      whyNot:
        "The spelling hoter has only one t, and hotier has an i that isn't needed. We don't say more hot, because short words like hot just add er.",
    },
    superlativeExplanation: {
      whyRight:
        "Hot has a short vowel sound, so we double the t and add est. Hottest means it has the most heat of all.",
      whyNot:
        "The spelling hotest has only one t, and hottist ends in ist instead of est. We don't say most hot, because short words like hot just add est.",
    },
  },
  {
    base: "wet",
    comparative: "wetter",
    superlative: "wettest",
    comparativeSlips: ["weter", "wettor", "more wet"],
    superlativeSlips: ["wetest", "wettist", "most wet"],
    comparativeExplanation: {
      whyRight:
        "Wet has a short vowel sound, e, and ends in one t. We double the t to keep the vowel short, then add er.",
      whyNot:
        "The spelling weter has only one t, and wettor ends in or instead of er. We don't say more wet, because short words like wet just add er.",
    },
    superlativeExplanation: {
      whyRight:
        "Wet has a short vowel sound, so we double the t and add est. Wettest is for the one with the most water on it.",
      whyNot:
        "The spelling wetest has only one t, and wettist ends in ist instead of est. We don't say most wet, because short words like wet just add est.",
    },
  },
  {
    base: "thin",
    comparative: "thinner",
    superlative: "thinnest",
    comparativeSlips: ["thiner", "thinnor", "more thin"],
    superlativeSlips: ["thinest", "thinnist", "most thin"],
    comparativeExplanation: {
      whyRight:
        "Thin has a short vowel sound, i, and ends in one n. We double the n to keep the vowel short, then add er.",
      whyNot:
        "The spelling thiner has only one n, and thinnor ends in or instead of er. We don't say more thin, because short words like thin just add er.",
    },
    superlativeExplanation: {
      whyRight:
        "Thin has a short vowel sound, so we double the n and add est. Thinnest is for the one that is the least thick of all.",
      whyNot:
        "The spelling thinest has only one n, and thinnist ends in ist instead of est. We don't say most thin, because short words like thin just add est.",
    },
  },
  {
    base: "sad",
    comparative: "sadder",
    superlative: "saddest",
    comparativeSlips: ["sader", "saddor", "more sad"],
    superlativeSlips: ["sadest", "saddust", "most sad"],
    comparativeExplanation: {
      whyRight:
        "Sad has a short vowel sound, a, and ends in one d. We double the d to keep the vowel short, then add er.",
      whyNot:
        "The spelling sader has only one d, and saddor ends in or instead of er. We don't say more sad, because short words like sad just add er.",
    },
    superlativeExplanation: {
      whyRight:
        "Sad has a short vowel sound, so we double the d and add est. Saddest is for the one who feels the most sad of all.",
      whyNot:
        "The spelling sadest has only one d, and saddust ends in ust instead of est. We don't say most sad, because short words like sad just add est.",
    },
  },
  {
    base: "happy",
    comparative: "happier",
    superlative: "happiest",
    comparativeSlips: ["happyer", "happiar", "happyier"],
    superlativeSlips: ["happyest", "happiist", "happyiest"],
    comparativeExplanation: {
      whyRight:
        "Happy ends in y, with the consonant p before it. We change the y to i, then add er.",
      whyNot:
        "The spelling happyer keeps the y, and happyier has a y and an i together. The spelling happiar ends in ar, but the ending we need is er.",
    },
    superlativeExplanation: {
      whyRight:
        "Happy ends in y, with the consonant p before it. We change the y to i, then add est.",
      whyNot:
        "The spelling happyest keeps the y, and happyiest has a y and an i together. The spelling happiist ends in ist, but the ending we need is est.",
    },
  },
  {
    base: "funny",
    comparative: "funnier",
    superlative: "funniest",
    comparativeSlips: ["funnyer", "funier", "funnyier"],
    superlativeSlips: ["funnyest", "funiest", "funnist"],
    comparativeExplanation: {
      whyRight:
        "Funny ends in y, with the consonant n before it. We change the y to i, then add er. Both letter ns stay.",
      whyNot:
        "The spelling funnyer keeps the y, and funnyier has a y and an i together. The spelling funier has lost one n from funny.",
    },
    superlativeExplanation: {
      whyRight:
        "Funny ends in y, with the consonant n before it. We change the y to i, then add est. Both letter ns stay.",
      whyNot:
        "The spelling funnyest keeps the y, and funiest has lost one n from funny. The spelling funnist has no e, so the est ending is not all there.",
    },
  },
  {
    base: "easy",
    comparative: "easier",
    superlative: "easiest",
    comparativeSlips: ["easyer", "easer", "easyier"],
    superlativeSlips: ["easyest", "easest", "easiist"],
    comparativeExplanation: {
      whyRight:
        "Easy ends in y, with the consonant s before it. We change the y to i, then add er.",
      whyNot:
        "The spelling easyer keeps the y, and easyier has a y and an i together. The spelling easer has lost the y without putting an i in its place.",
    },
    superlativeExplanation: {
      whyRight:
        "Easy ends in y, with the consonant s before it. We change the y to i, then add est.",
      whyNot:
        "The spelling easyest keeps the y, and easest has no i in place of the y. The spelling easiist ends in ist, but the ending we need is est.",
    },
  },
  {
    base: "shiny",
    comparative: "shinier",
    superlative: "shiniest",
    comparativeSlips: ["shinyer", "shinnier", "shinyier"],
    superlativeSlips: ["shinyest", "shinniest", "shiniist"],
    comparativeExplanation: {
      whyRight:
        "Shiny ends in y, with the consonant n before it. We change the y to i, then add er.",
      whyNot:
        "The spelling shinyer keeps the y, and shinyier has a y and an i together. The spelling shinnier has an extra n, but shiny has just one.",
    },
    superlativeExplanation: {
      whyRight:
        "Shiny ends in y, with the consonant n before it. We change the y to i, then add est.",
      whyNot:
        "The spelling shinyest keeps the y, and shinniest has an extra n, but shiny has just one. The spelling shiniist ends in ist instead of est.",
    },
  },
  {
    base: "nice",
    comparative: "nicer",
    superlative: "nicest",
    comparativeSlips: ["niceer", "nicor", "nicier"],
    superlativeSlips: ["niceest", "nicist", "niciest"],
    comparativeExplanation: {
      whyRight:
        "Nice already ends in e. We drop that e before we add er, so there is only one e in the ending.",
      whyNot:
        "The spelling niceer keeps both letter es. The spelling nicor ends in or instead of er, and nicier has an i that isn't needed.",
    },
    superlativeExplanation: {
      whyRight:
        "Nice already ends in e. We drop that e before we add est, so there is only one e in the ending.",
      whyNot:
        "The spelling niceest keeps both letter es. The spelling nicist ends in ist instead of est, and niciest has an i that isn't needed.",
    },
  },
  {
    base: "late",
    comparative: "later",
    superlative: "latest",
    comparativeSlips: ["lateer", "latier", "latr"],
    superlativeSlips: ["lateest", "latist", "lattest"],
    comparativeExplanation: {
      whyRight:
        "Late already ends in e. We drop that e before we add er, so there is only one e in the ending.",
      whyNot:
        "The spelling lateer keeps both letter es, and latier has an i that isn't needed. The spelling latr has no e at all, so the er ending is not all there.",
    },
    superlativeExplanation: {
      whyRight:
        "Late already ends in e. We drop that e before we add est, so there is only one e in the ending.",
      whyNot:
        "The spelling lateest keeps both letter es, and latist ends in ist instead of est. The spelling lattest has a double t, but late has a long a sound, so one t is enough.",
    },
  },
  {
    base: "large",
    comparative: "larger",
    superlative: "largest",
    comparativeSlips: ["largeer", "largor", "more large"],
    superlativeSlips: ["largeest", "largist", "most large"],
    comparativeExplanation: {
      whyRight:
        "Large already ends in e. We drop that e before we add er, so there is only one e in the ending.",
      whyNot:
        "The spelling largeer keeps both letter es, and largor ends in or instead of er. We don't say more large, because short words like large take er.",
    },
    superlativeExplanation: {
      whyRight:
        "Large already ends in e. We drop that e before we add est, so there is only one e in the ending.",
      whyNot:
        "The spelling largeest keeps both letter es, and largist ends in ist instead of est. We don't say most large, because short words like large take est.",
    },
  },
  {
    base: "tall",
    comparative: "taller",
    superlative: "tallest",
    comparativeSlips: ["taler", "tallor", "tallier"],
    superlativeSlips: ["talest", "tallist", "tallost"],
    comparativeExplanation: {
      whyRight:
        "Tall already ends in two consonants, ll. We don't change the word at all. We just add er.",
      whyNot:
        "The spelling taler has lost one l, and tallor ends in or instead of er. The spelling tallier has an i, but we only need that when a word ends in y.",
    },
    superlativeExplanation: {
      whyRight:
        "Tall already ends in two consonants, ll. We don't change the word at all. We just add est.",
      whyNot:
        "The spelling talest has lost one l. The spelling tallist ends in ist and tallost ends in ost, but the ending we need is est.",
    },
  },
  {
    base: "fast",
    comparative: "faster",
    superlative: "fastest",
    comparativeSlips: ["fastter", "fastor", "fastier"],
    superlativeSlips: ["fasttest", "fastist", "fastiest"],
    comparativeExplanation: {
      whyRight:
        "Fast ends in two consonants, s and t. We don't need to double anything, so we just add er.",
      whyNot:
        "The spelling fastter has an extra t, and fastor ends in or instead of er. The spelling fastier has an i, but we only need that when a word ends in y.",
    },
    superlativeExplanation: {
      whyRight:
        "Fast ends in two consonants, s and t. We don't need to double anything, so we just add est.",
      whyNot:
        "The spelling fasttest has an extra t, and fastist ends in ist instead of est. The spelling fastiest has an i, but we only need that when a word ends in y.",
    },
  },
];

const buildAdjectiveFormQuestions = ({
  base,
  comparative,
  superlative,
  comparativeSlips,
  superlativeSlips,
  comparativeExplanation,
  superlativeExplanation,
}: AdjectiveForms): EnglishQuestion[] => [
  buildSequenceQuestion(
    [base, gapMark, superlative],
    comparative,
    comparativeSlips,
    comparativeExplanation,
  ),
  buildSequenceQuestion(
    [base, comparative, gapMark],
    superlative,
    superlativeSlips,
    superlativeExplanation,
  ),
];

const dictionarySlipCount = 3;

const assertDictionaryOrder = (
  words: readonly string[],
  sortingLetterCount: number,
): void => {
  words.slice(1).forEach((word, index) => {
    const previousWord = words[index];
    const previousKey = previousWord.slice(0, sortingLetterCount);
    const key = word.slice(0, sortingLetterCount);
    if (key <= previousKey || word <= previousWord) {
      throw new InvalidCurriculumFileError(
        `"${word}" must sort after "${previousWord}" by its first ${String(sortingLetterCount)} letters`,
      );
    }
  });
};

const listNearestWordsOutside = (
  words: readonly string[],
  first: number,
  last: number,
): string[] =>
  words
    .map((word, index) => ({
      word,
      distance: index < first ? first - index : index - last,
    }))
    .filter(({ distance }) => distance > 0)
    .sort((left, right) => left.distance - right.distance)
    .slice(0, dictionarySlipCount)
    .map(({ word }) => word);

const letterOrdinals = ["first", "second", "third", "fourth"];
const sharedStartNames = [
  "",
  "letter is",
  "two letters are",
  "three letters are",
];

const explainMisplacedWords = (
  misplacedWords: readonly string[],
  side: "before" | "after",
  outerCarriage: string,
  letterIndex: number,
): string[] => {
  if (misplacedWords.length === 0) {
    return [];
  }
  const isOneWord = misplacedWords.length === 1;
  const sortingLetters = misplacedWords.map((word) => word[letterIndex]);
  return [
    `The ${isOneWord ? "word" : "words"} ${joinWithAnd(misplacedWords)} ${isOneWord ? "belongs" : "belong"} ${side} ${outerCarriage}, because ${joinWithAnd(sortingLetters)} ${isOneWord ? "comes" : "come"} ${side} ${outerCarriage[letterIndex]} in the alphabet.`,
  ];
};

const explainDictionaryOrder = (
  words: readonly string[],
  firstIndex: number,
  answerIndex: number,
  slips: readonly string[],
  sortingLetterCount: number,
): AnswerExplanation => {
  const letterIndex = sortingLetterCount - 1;
  const answer = words[answerIndex];
  const previousWord = words[answerIndex - 1];
  const nextWord = words[answerIndex + 1];
  const firstWord = words[firstIndex];
  const ordinal = letterOrdinals[letterIndex];
  return {
    whyRight: `The first ${sharedStartNames[letterIndex]} the same in every word, so the ${ordinal} letter decides the order. In the alphabet, ${answer[letterIndex]} comes after ${previousWord[letterIndex]} and before ${nextWord[letterIndex]}, so ${answer} goes between ${previousWord} and ${nextWord}.`,
    whyNot: [
      `Look at the ${ordinal} letter of each word.`,
      ...explainMisplacedWords(
        slips.filter((slip) => slip < firstWord),
        "before",
        firstWord,
        letterIndex,
      ),
      ...explainMisplacedWords(
        slips.filter((slip) => slip > nextWord),
        "after",
        nextWord,
        letterIndex,
      ),
    ].join(" "),
  };
};

const buildDictionaryQuestion = (
  words: readonly string[],
  firstIndex: number,
  answerIndex: number,
  sortingLetterCount: number,
): EnglishQuestion => {
  const lastIndex = answerIndex + 1;
  const slips = listNearestWordsOutside(words, firstIndex, lastIndex);
  return buildSequenceQuestion(
    [...words.slice(firstIndex, answerIndex), gapMark, words[lastIndex]],
    words[answerIndex],
    slips,
    explainDictionaryOrder(
      words,
      firstIndex,
      answerIndex,
      slips,
      sortingLetterCount,
    ),
  );
};

const buildDictionaryQuestions = (
  words: readonly string[],
  sortingLetterCount: number,
): EnglishQuestion[] => {
  assertDictionaryOrder(words, sortingLetterCount);
  const threeCarriageQuestions = listIndexesBetween(1, words.length - 2).map(
    (answerIndex) =>
      buildDictionaryQuestion(
        words,
        answerIndex - 1,
        answerIndex,
        sortingLetterCount,
      ),
  );
  const fourCarriageQuestions = listIndexesBetween(2, words.length - 2)
    .filter((answerIndex) => answerIndex % 3 === 0)
    .map((answerIndex) =>
      buildDictionaryQuestion(
        words,
        answerIndex - 2,
        answerIndex,
        sortingLetterCount,
      ),
    );
  return [...threeCarriageQuestions, ...fourCarriageQuestions];
};

const twoLetterWordLists = [
  [
    "sand",
    "seal",
    "ship",
    "sky",
    "slide",
    "smile",
    "snow",
    "spoon",
    "squirrel",
    "star",
    "sun",
    "swan",
  ],
  ["bag", "bed", "bird", "blue", "boat", "bread", "bus"],
  ["cake", "cherry", "circle", "clock", "coat", "crab", "cup"],
];

const threeLetterWordLists = [
  [
    "cabin",
    "cake",
    "calf",
    "camel",
    "candle",
    "cape",
    "car",
    "castle",
    "cat",
    "cave",
  ],
  ["stable", "step", "stick", "stone", "strong", "stuck", "sty"],
  [
    "paddle",
    "page",
    "paint",
    "palace",
    "pancake",
    "paper",
    "parrot",
    "path",
    "paw",
  ],
];

const fourLetterWordLists = [
  [
    "stable",
    "stack",
    "stadium",
    "stage",
    "stair",
    "stamp",
    "stand",
    "star",
    "station",
    "stay",
  ],
  ["place", "plain", "planet", "plaster", "plate", "play"],
  ["marble", "march", "margin", "market", "marsh", "marvel"],
  [
    "track",
    "trade",
    "traffic",
    "train",
    "tram",
    "transport",
    "trap",
    "travel",
    "tray",
  ],
];

const buildDictionaryQuestionsFromLists = (
  wordLists: readonly (readonly string[])[],
  sortingLetterCount: number,
): EnglishQuestion[] =>
  wordLists.flatMap((words) =>
    buildDictionaryQuestions(words, sortingLetterCount),
  );

const adverbialQuestions: EnglishQuestion[] = [
  buildSequenceQuestion(
    ["Firstly", gapMark, "Thirdly"],
    "Secondly",
    ["Fourthly", "Finally", "Lastly"],
    {
      whyRight:
        "These adverbials number the points in order. Secondly comes from second, the position between first and third.",
      whyNot:
        "Fourthly would come after Thirdly, so it is too late for this gap. Finally and Lastly both introduce the very last point, but Thirdly still has to follow.",
    },
  ),
  buildSequenceQuestion(
    ["Secondly", gapMark, "Fourthly"],
    "Thirdly",
    ["Firstly", "Fifthly", "Finally"],
    {
      whyRight:
        "These adverbials follow the order of the ordinal numbers. Third sits between second and fourth, so Thirdly links the two.",
      whyNot:
        "Firstly opens the list, so it belongs before Secondly. Fifthly comes after Fourthly, and Finally signals the last point, although Fourthly is still to come.",
    },
  ),
  buildSequenceQuestion(
    ["Firstly", "Secondly", gapMark, "Fourthly"],
    "Thirdly",
    ["Fifthly", "Sixthly", "Finally"],
    {
      whyRight:
        "The carriages count through the points one at a time: first, second, third, fourth. Thirdly fills the only position missing from the sequence.",
      whyNot:
        "Fifthly and Sixthly both come after Fourthly, so they jump too far ahead. Finally closes a list, so it cannot come before a fourth point.",
    },
  ),
  buildSequenceQuestion(
    ["Thirdly", gapMark, "Fifthly"],
    "Fourthly",
    ["Firstly", "Secondly", "Sixthly"],
    {
      whyRight:
        "The adverbials are built from ordinal numbers, and fourth is the one between third and fifth. Fourthly therefore keeps the points in order.",
      whyNot:
        "Firstly and Secondly both come before Thirdly, so they would take the reader backwards. Sixthly comes after Fifthly, so it skips too far ahead.",
    },
  ),
  buildSequenceQuestion(
    ["In the morning", gapMark, "In the evening"],
    "In the afternoon",
    ["At dawn", "At midnight", "The next morning"],
    {
      whyRight:
        "The adverbials follow one day in time order. The afternoon begins at midday, when the morning ends, and leads into the evening.",
      whyNot:
        "At dawn is the very start of the morning, so it is too early. At midnight comes after the evening, and The next morning moves on to another day.",
    },
  ),
  buildSequenceQuestion(
    ["At dawn", gapMark, "At dusk"],
    "At midday",
    ["At midnight", "Before dawn", "After dusk"],
    {
      whyRight:
        "Dawn is when the sun comes up and dusk is when it goes down. Midday, or noon, falls between them, in the middle of the daylight hours.",
      whyNot:
        "At midnight falls in the night, outside the time from dawn to dusk. Before dawn comes earlier than the first carriage, and After dusk comes later than the last one.",
    },
  ),
  buildSequenceQuestion(
    ["At breakfast", gapMark, "At teatime"],
    "At lunchtime",
    ["At bedtime", "At midnight", "At dawn"],
    {
      whyRight:
        "The adverbials follow the meals of a day in order. Lunchtime is around the middle of the day, after breakfast and before teatime.",
      whyNot:
        "At bedtime and At midnight both come after teatime, so they are too late. At dawn is when the day begins, usually before breakfast, so it is too early.",
    },
  ),
  buildSequenceQuestion(
    ["On Monday", gapMark, "On Wednesday"],
    "On Tuesday",
    ["On Friday", "On Sunday", "On Thursday"],
    {
      whyRight:
        "The adverbials name days of the week in order. Tuesday is the day after Monday and the day before Wednesday.",
      whyNot:
        "On Thursday and On Friday come after Wednesday, so they are too late in the week. On Sunday is the day before Monday, so it doesn't fall between the two carriages.",
    },
  ),
  buildSequenceQuestion(
    ["In January", gapMark, "In March"],
    "In February",
    ["In April", "In May", "In December"],
    {
      whyRight:
        "The adverbials follow the months of the year. February is the second month, so it falls between January, the first, and March, the third.",
      whyNot:
        "In April and In May are the fourth and fifth months, so both come after March. In December is the twelfth month, just before a new January begins.",
    },
  ),
  buildSequenceQuestion(
    ["In spring", gapMark, "In autumn"],
    "In summer",
    ["In winter", "At Christmas", "At New Year"],
    {
      whyRight:
        "The seasons follow a fixed cycle: spring, summer, autumn, winter. Summer is therefore the season that links spring to autumn.",
      whyNot:
        "In winter comes after autumn in the cycle. At Christmas and At New Year are both winter celebrations in the UK, so neither falls between spring and autumn.",
    },
  ),
  buildSequenceQuestion(
    ["Yesterday", gapMark, "Tomorrow"],
    "Today",
    ["Last week", "Next week", "Next year"],
    {
      whyRight:
        "These adverbials move from past to future one day at a time. Today is the present day, with yesterday just before it and tomorrow just after.",
      whyNot:
        "Last week goes further back into the past than yesterday. Next week and Next year usually point further into the future than tomorrow, so none of them sits in between.",
    },
  ),
  buildSequenceQuestion(
    ["Last year", gapMark, "Next year"],
    "This year",
    ["Long ago", "In ten years", "Two years ago"],
    {
      whyRight:
        "The adverbials step forward one year at a time. This year is the present, so it links last year in the past to next year in the future.",
      whyNot:
        "Long ago and Two years ago are both further back in time than last year. In ten years is much further ahead than next year, so it goes beyond the last carriage.",
    },
  ),
  buildSequenceQuestion(
    ["Earlier today", gapMark, "Later today"],
    "Right now",
    ["Last week", "Next week", "Yesterday"],
    {
      whyRight:
        "The sequence moves through a single day from past to future. Right now is the present moment, which separates earlier today from later today.",
      whyNot:
        "Yesterday and Last week both come before today began, so they are too early. Next week comes after today has ended, so it is too late.",
    },
  ),
  buildSequenceQuestion(
    ["At the start", gapMark, "At the end"],
    "In the middle",
    ["Before it began", "After it ended", "Long before"],
    {
      whyRight:
        "The adverbials trace something from beginning to finish. The middle is the part between the start and the end.",
      whyNot:
        "Before it began and Long before both describe times earlier than the start. After it ended describes a time later than the end, so all three fall outside the sequence.",
    },
  ),
  buildSequenceQuestion(
    ["In the past", gapMark, "In the future"],
    "Nowadays",
    ["Long ago", "In years to come", "Once upon a time"],
    {
      whyRight:
        "Nowadays means at the present time. The present is the link between the past and the future, so it completes the sequence.",
      whyNot:
        "Long ago and Once upon a time both refer to the past, which the first carriage already covers. In years to come refers to the future, which is the last carriage.",
    },
  ),
];

export const alphabetTrain: EnglishGameContent = {
  1: {
    skillId: "english.alphabet-order",
    ask: "Which letter goes in the empty carriage?",
    hint: "Sing the alphabet up to the letter before the gap.",
    questions: [
      ...listIndexesBetween(shownLetterCount, alphabet.length - 1).map(
        buildNextLetterQuestion,
      ),
      ...listIndexesBetween(1, alphabet.length - 2).map(
        buildMiddleLetterQuestion,
      ),
    ],
  },
  2: {
    skillId: "english.comparatives-and-superlatives-er-est",
    ask: "Which word goes in the empty carriage?",
    hint: "Check the ending: does the last letter double, or does y turn into i?",
    questions: adjectiveForms.flatMap(buildAdjectiveFormQuestions),
  },
  3: {
    skillId: "english.alphabetical-order-first-two-letters",
    ask: "Which word goes in the empty carriage?",
    hint: "They all start the same, so compare the second letters.",
    questions: buildDictionaryQuestionsFromLists(twoLetterWordLists, 2),
  },
  4: {
    skillId: "english.alphabetical-order-first-three-letters",
    ask: "Which word goes in the empty carriage?",
    hint: "The first two letters match, so compare the third letters.",
    questions: buildDictionaryQuestionsFromLists(threeLetterWordLists, 3),
  },
  5: {
    skillId: "english.alphabetical-order-first-four-letters",
    ask: "Which word goes in the empty carriage?",
    hint: "The first three letters match, so compare the fourth letters.",
    questions: buildDictionaryQuestionsFromLists(fourLetterWordLists, 4),
  },
  6: {
    skillId: "english.adverbials-of-time-and-number",
    ask: "Which words go in the empty carriage?",
    hint: "Read the carriages in order and think what comes in between.",
    questions: adverbialQuestions,
  },
};
