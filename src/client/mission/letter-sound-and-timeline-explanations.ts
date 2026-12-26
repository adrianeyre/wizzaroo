import type { AnswerExplanation } from "../../curriculum/answer-explanations.js";
import type { HistoryEvent } from "../../curriculum/history-quests.js";
import type { PhonicsSound } from "../../curriculum/phonics-sounds.js";
import { joinWords } from "./maths-explanations.js";

export const explainCapitalLetter = (
  smallLetter: string,
  capitalLetter: string,
  wrongChoices: readonly string[],
): AnswerExplanation => ({
  whyRight: `${capitalLetter} is the big way to write ${smallLetter}. They are the same letter. Use the capital ${capitalLetter} to start a name or a sentence.`,
  whyNot: `${joinWords(wrongChoices)} are capital letters too, but they go with ${joinWords(wrongChoices.map((letter) => letter.toLowerCase()))}.`,
});

/** A word to hear each sound in, whichever way it is spelt there. */
const wordsWithSound: Record<PhonicsSound, string> = {
  b: "ball",
  ch: "chip",
  d: "dog",
  f: "fish",
  g: "goat",
  h: "hat",
  j: "jam",
  k: "kite",
  l: "leg",
  m: "moon",
  n: "nest",
  ng: "ring",
  p: "pig",
  r: "red",
  s: "sun",
  sh: "shop",
  t: "tap",
  "th-unvoiced": "thin",
  "th-voiced": "this",
  v: "van",
  w: "wet",
  y: "yes",
  z: "zip",
  zh: "treasure",
  a: "cat",
  e: "pen",
  i: "pin",
  o: "hot",
  u: "cup",
  ai: "rain",
  ee: "tree",
  igh: "light",
  oa: "boat",
  "oo-long": "moon",
  "oo-short": "book",
  ar: "car",
  or: "fork",
  ur: "turn",
  ow: "cow",
  oi: "coin",
  ear: "hear",
  air: "chair",
  ure: "pure",
  schwa: "ladder",
};

export const explainSound = (
  sound: PhonicsSound,
  answer: string,
  wrongChoices: readonly string[],
): AnswerExplanation => ({
  whyRight: `The sound you heard can be written ${answer}. It is the same sound you hear in the word ${wordsWithSound[sound]}.${answer.length > 1 ? ` The letters ${joinWords(Array.from(answer.replaceAll("-", "")))} work together to make one sound.` : ""}`,
  whyNot: `The letters ${joinWords(wrongChoices)} make other sounds. Say each one out loud and you can hear they are different.`,
});

/**
 * Why an event comes first or next on a timeline: its date, against the
 * dates of the later events offered beside it.
 */
export const explainTimeline = (
  { label, date }: Pick<HistoryEvent, "label" | "date">,
  laterEvents: readonly Pick<HistoryEvent, "label" | "date">[],
): AnswerExplanation => ({
  whyRight: `${label} belongs here on the timeline: ${date}. That is earlier than everything else you could choose.`,
  whyNot: `These came later: ${laterEvents.map((later) => `${later.label} (${later.date})`).join(", ")}. On a timeline the earliest event always goes first.`,
});
