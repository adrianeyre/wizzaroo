import type { YearGroup } from "../../curriculum/skills.js";
import {
  findEsEnding,
  listArticlePhrases,
  modalVerbs,
  relativePronouns,
  type RingSortCard,
} from "./ring-sort.js";
import { joinSentences } from "./step-explanations.js";

const quote = (word: string) => `“${word}”`;

/** What a modal verb is doing in its sentence. */
const modalMeanings: Readonly<Record<string, string>> = {
  can: "It tells us what someone or something is able to do.",
  could: "It tells us that something is possible.",
  may: "It tells us that something is possible.",
  might: "It tells us that something is possible, but not certain.",
  must: "It tells us that something has to be done.",
  shall: "It tells us what is going to happen.",
  should: "It gives advice about the right thing to do.",
  will: "It tells us that something is certain to happen.",
  would: "It makes a wish sound polite.",
};

const findArticleSound = (card: RingSortCard) =>
  listArticlePhrases().find(([phrase]) => phrase === card.family)?.[1];

const explainMore = (yearGroup: YearGroup, card: RingSortCard): string => {
  const { word, ringId, after } = card;
  switch (yearGroup) {
    case 1:
      return ringId === "es"
        ? "Say it out loud. You can hear an extra beat at the end."
        : `Say one ${word}, two ${card.sortedText}. It is easy to say with just s.`;
    case 2: {
      const [noun] = after.trim().split(" ");
      switch (ringId) {
        case "noun":
          return `You can put “a” or “the” in front of it: the ${word}.`;
        case "verb":
          return "It tells us what somebody did in the sentence.";
        case "adjective":
          return `It tells us what the ${noun} is like.`;
        default:
          return "It ends in -ly, like many adverbs.";
      }
    }
    case 3:
      switch (findArticleSound(card)) {
        case "silent-h":
          return "It is the sound that matters, not the first letter you see.";
        case "you":
          return "That is a consonant sound, even though the first letter is a vowel.";
        case "vowel":
          return "The n in an keeps the two vowel sounds apart, which makes it easier to say.";
        default:
          return "A word with a consonant sound at the start is easy to say after a.";
      }
    case 4:
      return ringId === "inter"
        ? "Its spelling never changes, whatever letter the root word starts with."
        : `The prefix means not, so ${card.sortedText} means not ${word}.`;
    case 5:
      if (ringId === "modal") {
        return modalMeanings[word.toLowerCase()] ?? "";
      }
      return ringId === "relative"
        ? "It joins the extra information to the noun, so we don't need a second sentence."
        : "";
    case 6:
      return ringId === "formal"
        ? "The formal word suits a letter, a report or a speech, where the reader may be someone you don't know."
        : "The everyday word suits a chat or a message to a friend, but it would sound too relaxed in a report.";
  }
};

/** Why a card belongs in its ring. */
export const explainRing = (yearGroup: YearGroup, card: RingSortCard): string =>
  joinSentences([card.explanation, explainMore(yearGroup, card)]);

const wordClassReasons: Readonly<Record<string, string>> = {
  noun: "A noun names a person, place or thing",
  verb: "A verb is something being done",
  adjective: "An adjective tells us what a noun is like",
  adverb: "An adverb tells us how something is done",
};

const wordClassJobs: Readonly<Record<string, string>> = {
  noun: "names something",
  verb: "is the action",
  adjective: "describes a noun",
  adverb: "tells us how",
};

const explainWrongPrefix = (card: RingSortCard, ringId: string): string => {
  const { word, ringId: rightId, sortedText } = card;
  const firstLetter = word.charAt(0);
  if (rightId === "inter") {
    return `The prefix ${ringId}- means not, but ${sortedText} doesn't mean “not ${word}”. It is about being between or among.`;
  }
  if (ringId === "inter") {
    return `The prefix inter- means between or among, but this word needs a prefix that means not.`;
  }
  if (ringId === "in") {
    return `The prefix in- changes its spelling before ${firstLetter}, so we write ${rightId}- instead. “in${word}” isn't a word.`;
  }
  const letters = ringId === "im" ? "m or p" : ringId.charAt(1);
  return `The prefix ${ringId}- only goes before ${letters}, but ${quote(word)} starts with ${firstLetter}.`;
};

const explainWrongArticle = (card: RingSortCard, ringId: string): string => {
  const phrase = `${ringId} ${card.family}`;
  switch (findArticleSound(card)) {
    case "vowel":
      return `“${phrase}” is hard to say, because two vowel sounds bump into each other. A only goes before a consonant sound.`;
    case "silent-h":
      return `The h looks like a consonant, but we don't say it. So “${phrase}” would put two vowel sounds together.`;
    case "you":
      return `The word starts with the letter u, but it sounds like “you”. An only goes before a vowel sound, so “${phrase}” isn't right.`;
    default:
      return `An only goes before a vowel sound. ${quote(card.word)} starts with a consonant sound, so “${phrase}” isn't right.`;
  }
};

const explainWrongGrammar = (card: RingSortCard, ringId: string): string => {
  const word = quote(card.word);
  const lowerWord = card.word.toLowerCase();
  switch (ringId) {
    case "modal":
      return `The modal verbs are ${modalVerbs.slice(0, -1).join(", ")} and ${modalVerbs[modalVerbs.length - 1]}, and ${word} isn't one of them.`;
    case "relative":
      return relativePronouns.includes(lowerWord)
        ? `${word} can be a relative pronoun in other sentences, but here it doesn't follow a noun and tell us more about it.`
        : `A relative pronoun starts a clause that tells us more about a noun, and ${word} doesn't do that.`;
    default:
      return card.ringId === "modal"
        ? `It can't be neither, because ${word} is one of the nine modal verbs.`
        : `It can't be neither, because ${word} comes after a noun and starts a clause about it.`;
  }
};

const explainWrongRing = (
  yearGroup: YearGroup,
  card: RingSortCard,
  ringId: string,
): string => {
  const { word } = card;
  switch (yearGroup) {
    case 1:
      return ringId === "s"
        ? `“${word}s” is hard to say, because ${word} ends in ${findEsEnding(word) ?? "s"}. It needs -es.`
        : `We only add -es after s, ss, x, z, ch or sh. ${quote(word)} doesn't end like that, so “${word}es” isn't right.`;
    case 2:
      return `${wordClassReasons[ringId]}, but ${quote(word)} ${wordClassJobs[card.ringId]}.`;
    case 3:
      return explainWrongArticle(card, ringId);
    case 4:
      return explainWrongPrefix(card, ringId);
    case 5:
      return explainWrongGrammar(card, ringId);
    case 6:
      return ringId === "formal"
        ? `${quote(word)} is a word we use when we chat, so it doesn't belong with the words for reports and speeches.`
        : `${quote(word)} means nearly the same as its everyday partner, but it isn't the one most people choose when they chat with friends.`;
  }
};

/** Why a card doesn't belong in the rings the Child tried. */
export const explainWrongRings = (
  yearGroup: YearGroup,
  card: RingSortCard,
  ringIds: readonly string[],
): string =>
  joinSentences(
    [...new Set(ringIds)].map((ringId) =>
      explainWrongRing(yearGroup, card, ringId),
    ),
  );
