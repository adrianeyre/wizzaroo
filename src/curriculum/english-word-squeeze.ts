import {
  buildClueQuestion,
  buildWordSumQuestion,
  type EnglishGameContent,
  type EnglishQuestion,
} from "./english-questions.js";

interface Contraction {
  words: string;
  shortForm: string;
  missingLetters: string;
}

const negativeContractions: Contraction[] = [
  { words: "do not", shortForm: "don't", missingLetters: "o" },
  { words: "does not", shortForm: "doesn't", missingLetters: "o" },
  { words: "did not", shortForm: "didn't", missingLetters: "o" },
  { words: "cannot", shortForm: "can't", missingLetters: "no" },
  { words: "could not", shortForm: "couldn't", missingLetters: "o" },
  { words: "is not", shortForm: "isn't", missingLetters: "o" },
  { words: "was not", shortForm: "wasn't", missingLetters: "o" },
  { words: "has not", shortForm: "hasn't", missingLetters: "o" },
];

const pronounContractions: Contraction[] = [
  { words: "I am", shortForm: "I'm", missingLetters: "a" },
  { words: "I will", shortForm: "I'll", missingLetters: "wi" },
  { words: "I have", shortForm: "I've", missingLetters: "ha" },
  { words: "it is", shortForm: "it's", missingLetters: "i" },
  { words: "you are", shortForm: "you're", missingLetters: "a" },
  { words: "we are", shortForm: "we're", missingLetters: "a" },
  { words: "they are", shortForm: "they're", missingLetters: "a" },
  { words: "she is", shortForm: "she's", missingLetters: "i" },
  { words: "let us", shortForm: "let's", missingLetters: "u" },
];

const explainMissingLetters = ({
  words,
  shortForm,
  missingLetters,
}: Contraction): string => {
  const isOneLetter = missingLetters.length === 1;
  const letters = Array.from(missingLetters).join(" and ");
  return `When we squeeze ${words} into ${shortForm}, the ${isOneLetter ? "letter" : "letters"} ${letters} ${isOneLetter ? "drops" : "drop"} out. The apostrophe shows where ${isOneLetter ? "it was" : "they were"}.`;
};

const buildContractionQuestions = (
  contractions: readonly Contraction[],
  explainSlips: (contraction: Contraction) => string,
): EnglishQuestion[] =>
  contractions.map((contraction) =>
    buildClueQuestion(
      contraction.words,
      contraction.shortForm,
      contractions
        .filter((otherContraction) => otherContraction !== contraction)
        .map(({ shortForm }) => shortForm),
      {
        whyRight: explainMissingLetters(contraction),
        whyNot: explainSlips(contraction),
      },
    ),
  );

const explainNegativeSlips = ({ words, shortForm }: Contraction): string =>
  `The other words all end in n't too, so they also mean not. But each one starts from a different word. Only ${shortForm} is short for ${words}.`;

const explainPronounSlips = ({ words, shortForm }: Contraction): string =>
  `The other words have apostrophes too, but they are squeezed from different pairs of words. Only ${shortForm} is short for ${words}.`;

const buildPluralPossessiveQuestion = (
  belonging: string,
  singular: string,
  plural: string,
): EnglishQuestion =>
  buildClueQuestion(
    `the ${belonging} belonging to the ${plural}`,
    `${plural}'`,
    [`${singular}'s`, plural, `${plural}'s`],
    {
      whyRight: `The owners are the ${plural}, so there is more than one ${singular}. The plural ${plural} already ends in s, so we just add an apostrophe after the s to show who owns the ${belonging}.`,
      whyNot: `The spelling ${singular}'s means there is only one ${singular}. The word ${plural} has no apostrophe, so it doesn't show owning. The spelling ${plural}'s has an extra s that isn't needed.`,
    },
  );

const capitalise = (word: string): string =>
  `${word.charAt(0).toUpperCase()}${word.slice(1)}`;

const buildIrregularPluralPossessiveQuestion = (
  belonging: string,
  singular: string,
  plural: string,
): EnglishQuestion =>
  buildClueQuestion(
    `the ${belonging} belonging to the ${plural}`,
    `${plural}'s`,
    [`${plural}'`, `${plural}s'`, `${singular}'s`],
    {
      whyRight: `${capitalise(plural)} is an irregular plural, which means it isn't made by adding s to ${singular}. To show that the ${belonging} belong to the ${plural}, we add an apostrophe and then s.`,
      whyNot: `The spelling ${plural}' leaves out the s, but only a plural already ending in s can do that. The spelling ${plural}s' adds s to a word that is already plural. The word ${singular}'s means there is only one owner.`,
    },
  );

export const wordSqueeze: EnglishGameContent = {
  1: {
    skillId: "english.compound-words",
    ask: "Join the two words. Which word is it?",
    hint: "Say the two words one after the other, then write them with no gap.",
    questions: [
      buildWordSumQuestion(
        ["foot", "ball"],
        "football",
        ["footpath", "snowball", "handball"],
        {
          whyRight:
            "Say foot, then ball. Push them together and you get football. You kick it with your foot.",
          whyNot:
            "A footpath is for walking on. A snowball is made of snow. Handball is a game you play with your hands.",
        },
      ),
      buildWordSumQuestion(
        ["sun", "flower"],
        "sunflower",
        ["sunshine", "wildflower", "sunset"],
        {
          whyRight:
            "Say sun, then flower. Push them together and you get sunflower. It is a big yellow flower.",
          whyNot:
            "Sunshine is light from the sun. A wildflower grows in wild places. Sunset is when the sun goes down.",
        },
      ),
      buildWordSumQuestion(
        ["rain", "bow"],
        "rainbow",
        ["raincoat", "elbow", "rainfall"],
        {
          whyRight:
            "Say rain, then bow. Push them together and you get rainbow. You can see one when it rains and the sun shines.",
          whyNot:
            "A raincoat keeps you dry. Your elbow is where your arm bends. Rainfall is rain coming down.",
        },
      ),
      buildWordSumQuestion(
        ["bed", "room"],
        "bedroom",
        ["bedtime", "classroom", "bathroom"],
        {
          whyRight:
            "Say bed, then room. Push them together and you get bedroom. It is the room with your bed in it.",
          whyNot:
            "Bedtime is when you go to bed. A classroom is a room at school. A bathroom is a room with a bath.",
        },
      ),
      buildWordSumQuestion(
        ["tooth", "brush"],
        "toothbrush",
        ["toothpaste", "hairbrush", "paintbrush"],
        {
          whyRight:
            "Say tooth, then brush. Push them together and you get toothbrush. It brushes your teeth.",
          whyNot:
            "Toothpaste is what you put on the brush. A hairbrush is for hair. A paintbrush is for paint.",
        },
      ),
      buildWordSumQuestion(
        ["play", "ground"],
        "playground",
        ["playtime", "background", "underground"],
        {
          whyRight:
            "Say play, then ground. Push them together and you get playground. You can play on the ground there.",
          whyNot:
            "Playtime is when you play. The background is behind things in a picture. Underground means under the ground.",
        },
      ),
      buildWordSumQuestion(
        ["snow", "man"],
        "snowman",
        ["snowball", "postman", "snowflake"],
        {
          whyRight:
            "Say snow, then man. Push them together and you get snowman. He is made of snow.",
          whyNot:
            "A snowball is a ball of snow. A postman brings letters. A snowflake is one tiny bit of snow.",
        },
      ),
      buildWordSumQuestion(
        ["lady", "bird"],
        "ladybird",
        ["blackbird", "bluebird", "songbird"],
        {
          whyRight:
            "Say lady, then bird. Push them together and you get ladybird. It is a little beetle, often with spots.",
          whyNot:
            "These all end in bird, but the start is not lady. Blackbird starts with black. Bluebird starts with blue. Songbird starts with song.",
        },
      ),
      buildWordSumQuestion(
        ["farm", "yard"],
        "farmyard",
        ["farmhouse", "backyard", "shipyard"],
        {
          whyRight:
            "Say farm, then yard. Push them together and you get farmyard. It is the yard on a farm.",
          whyNot:
            "A farmhouse is the house on a farm. A backyard is behind a house. A shipyard is where ships are made.",
        },
      ),
      buildWordSumQuestion(
        ["cup", "cake"],
        "cupcake",
        ["cupboard", "pancake", "teacake"],
        {
          whyRight:
            "Say cup, then cake. Push them together and you get cupcake. It is a little cake in a paper cup.",
          whyNot:
            "A cupboard is for keeping things in. A pancake is cooked in a pan. A teacake is a sweet bun.",
        },
      ),
      buildWordSumQuestion(
        ["door", "bell"],
        "doorbell",
        ["doorway", "bluebell", "doormat"],
        {
          whyRight:
            "Say door, then bell. Push them together and you get doorbell. You ring it at the door.",
          whyNot:
            "A doorway is the gap you walk through. A bluebell is a flower. A doormat is for wiping your feet.",
        },
      ),
      buildWordSumQuestion(
        ["butter", "fly"],
        "butterfly",
        ["buttercup", "dragonfly", "housefly"],
        {
          whyRight:
            "Say butter, then fly. Push them together and you get butterfly. It has four pretty wings.",
          whyNot:
            "A buttercup is a yellow flower. A dragonfly starts with dragon. A housefly starts with house.",
        },
      ),
      buildWordSumQuestion(
        ["sand", "castle"],
        "sandcastle",
        ["sandpit", "sandwich", "sandpaper"],
        {
          whyRight:
            "Say sand, then castle. Push them together and you get sandcastle. You make one at the beach.",
          whyNot:
            "A sandpit is a place to play in sand. A sandwich is food. Sandpaper is rough paper.",
        },
      ),
      buildWordSumQuestion(
        ["star", "fish"],
        "starfish",
        ["starlight", "goldfish", "jellyfish"],
        {
          whyRight:
            "Say star, then fish. Push them together and you get starfish. This sea animal is shaped like a star.",
          whyNot:
            "Starlight is light from the stars. A goldfish starts with gold. A jellyfish starts with jelly.",
        },
      ),
      buildWordSumQuestion(
        ["hand", "bag"],
        "handbag",
        ["handshake", "schoolbag", "handball"],
        {
          whyRight:
            "Say hand, then bag. Push them together and you get handbag. You can hold it in your hand.",
          whyNot:
            "A handshake is a way to say hello. A schoolbag is for school. Handball is a game.",
        },
      ),
      buildWordSumQuestion(
        ["moon", "light"],
        "moonlight",
        ["moonbeam", "sunlight", "starlight"],
        {
          whyRight:
            "Say moon, then light. Push them together and you get moonlight. It is light we see from the moon.",
          whyNot:
            "A moonbeam starts with moon but ends with beam. Sunlight comes from the sun. Starlight comes from the stars.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.contractions",
    ask: "Squeeze the two words into one.",
    hint: "The apostrophe goes where the missing letters were.",
    questions: [
      ...buildContractionQuestions(negativeContractions, explainNegativeSlips),
      ...buildContractionQuestions(pronounContractions, explainPronounSlips),
    ],
  },
  3: {
    skillId: "english.plural-possessive-apostrophes",
    ask: "Who owns it? Pick the right spelling.",
    hint: "When the owners already end in s, just add an apostrophe after the s.",
    questions: [
      buildPluralPossessiveQuestion("coats", "girl", "girls"),
      buildPluralPossessiveQuestion("football", "boy", "boys"),
      buildPluralPossessiveQuestion("nests", "bird", "birds"),
      buildPluralPossessiveQuestion("tails", "cat", "cats"),
      buildPluralPossessiveQuestion("bones", "dog", "dogs"),
      buildPluralPossessiveQuestion("den", "fox", "foxes"),
      buildPluralPossessiveQuestion("toys", "puppy", "puppies"),
      buildPluralPossessiveQuestion("shells", "crab", "crabs"),
      buildPluralPossessiveQuestion("garden", "neighbour", "neighbours"),
      buildPluralPossessiveQuestion("books", "pupil", "pupils"),
      buildPluralPossessiveQuestion("hats", "clown", "clowns"),
      buildPluralPossessiveQuestion("eggs", "hen", "hens"),
      buildPluralPossessiveQuestion("staffroom", "teacher", "teachers"),
      buildPluralPossessiveQuestion("stripes", "zebra", "zebras"),
    ],
  },
  4: {
    skillId: "english.irregular-plural-possessives",
    ask: "Which spelling matches the words?",
    hint: "A plural without s, like children, takes 's; a plain plural needs no apostrophe.",
    questions: [
      buildIrregularPluralPossessiveQuestion("toys", "child", "children"),
      buildIrregularPluralPossessiveQuestion("coats", "man", "men"),
      buildIrregularPluralPossessiveQuestion("bags", "woman", "women"),
      buildIrregularPluralPossessiveQuestion("ideas", "person", "people"),
      buildIrregularPluralPossessiveQuestion("tails", "mouse", "mice"),
      buildIrregularPluralPossessiveQuestion("nests", "goose", "geese"),
      buildClueQuestion(
        "more than one child",
        "children",
        ["child's", "children's", "childs"],
        {
          whyRight:
            "Children is already the plural of child, and nothing belongs to anyone here. A plain plural needs no apostrophe.",
          whyNot:
            "The word child's means belonging to one child, and children's means belonging to several. Childs isn't a word, because child has the irregular plural children.",
        },
      ),
      buildClueQuestion(
        "more than one cat",
        "cats",
        ["cat's", "cats'", "cats's"],
        {
          whyRight:
            "We make the regular plural by adding s to cat. Nothing belongs to the cats here, so there is no apostrophe.",
          whyNot:
            "The word cat's means belonging to one cat, and cats' means belonging to more than one. The spelling cats's isn't used, because a plural ending in s only takes an apostrophe.",
        },
      ),
      buildClueQuestion(
        "the bowl belonging to the cat",
        "cat's",
        ["cats", "cats'", "cats's"],
        {
          whyRight:
            "There is one cat, and it owns the bowl. To show that one owner has something, we add an apostrophe and then s.",
          whyNot:
            "Cats has no apostrophe, so it just means more than one cat. The word cats' would mean several cats own the bowl. The spelling cats's adds an s that isn't needed.",
        },
      ),
      buildClueQuestion(
        "the bowls belonging to the cats",
        "cats'",
        ["cat's", "cats", "cats's"],
        {
          whyRight:
            "There is more than one cat, and the plural cats already ends in s. To show possession, we only add an apostrophe after that s.",
          whyNot:
            "The word cat's would mean only one cat is the owner. Cats is a plain plural, so it doesn't show possession. The spelling cats's adds a second s that isn't needed.",
        },
      ),
      buildClueQuestion(
        "more than one tree",
        "trees",
        ["tree's", "trees'", "trees's"],
        {
          whyRight:
            "We make the regular plural by adding s to tree. Nothing belongs to the trees here, so there is no apostrophe.",
          whyNot:
            "The word tree's means belonging to one tree, and trees' means belonging to more than one. The spelling trees's isn't used, because a plural ending in s only takes an apostrophe.",
        },
      ),
      buildClueQuestion(
        "the branches belonging to the tree",
        "tree's",
        ["trees", "trees'", "trees's"],
        {
          whyRight:
            "There is one tree, and the branches belong to it. To show possession for a singular noun, we add an apostrophe and then s.",
          whyNot:
            "Trees is a plain plural, so it doesn't show possession. The word trees' would mean the branches of several trees. The spelling trees's adds an s that isn't needed.",
        },
      ),
      buildClueQuestion(
        "more than one baby",
        "babies",
        ["baby's", "babies'", "babys"],
        {
          whyRight:
            "Baby ends in a consonant and then y, so the y changes to i and we add es. Nothing is owned, so there is no apostrophe.",
          whyNot:
            "The word baby's means belonging to one baby, and babies' means belonging to several. The spelling babys forgets to change the y to ies.",
        },
      ),
      buildClueQuestion(
        "the cot belonging to the baby",
        "baby's",
        ["babies", "babies'", "babys'"],
        {
          whyRight:
            "There is one baby, and the cot belongs to it. We keep the singular noun baby and add an apostrophe and then s.",
          whyNot:
            "Babies is a plain plural, so it doesn't show possession. The word babies' would mean several babies share the cot. The spelling babys' uses a plural that forgets to change y to ies.",
        },
      ),
      buildClueQuestion(
        "the cots belonging to the babies",
        "babies'",
        ["baby's", "babies", "babies's"],
        {
          whyRight:
            "There is more than one baby, so we start with the plural babies. It already ends in s, so we only add an apostrophe.",
          whyNot:
            "The word baby's would mean only one baby is the owner. Babies is a plain plural with no possession. The spelling babies's adds a second s that isn't needed.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.modal-verb-contractions",
    ask: "Squeeze the words into one.",
    hint: "Have shortens to 've, and not shortens to n't, so never write should of.",
    questions: [
      buildClueQuestion(
        "should have",
        "should've",
        ["should of", "shouldn't", "could've"],
        {
          whyRight:
            "In should've, the apostrophe stands for the missing letters ha of have. The ending 've is always short for have.",
          whyNot:
            "Should of is a common mix-up, because 've sounds like of when we speak, but of is not a verb. Shouldn't means should not, and could've means could have.",
        },
      ),
      buildClueQuestion(
        "would have",
        "would've",
        ["would of", "wouldn't", "should've"],
        {
          whyRight:
            "In would've, the apostrophe stands for the missing letters ha of have. The modal verb would stays whole.",
          whyNot:
            "Would of comes from the way 've sounds in speech, but of is not a verb. Wouldn't means would not, and should've starts with a different modal verb.",
        },
      ),
      buildClueQuestion(
        "could have",
        "could've",
        ["could of", "couldn't", "would've"],
        {
          whyRight:
            "In could've, the apostrophe stands for the missing letters ha of have. The modal verb could stays whole.",
          whyNot:
            "Could of comes from the way 've sounds in speech, but only have can follow could here. Couldn't means could not, and would've is short for would have.",
        },
      ),
      buildClueQuestion(
        "might have",
        "might've",
        ["might of", "mightn't", "must've"],
        {
          whyRight:
            "In might've, the apostrophe stands for the missing letters ha of have. The modal verb might shows that something was possible.",
          whyNot:
            "Might of copies the sound of 've, but of is not a verb. Mightn't means might not. Must've is short for must have, which is much more certain than might.",
        },
      ),
      buildClueQuestion(
        "must have",
        "must've",
        ["must of", "mustn't", "might've"],
        {
          whyRight:
            "In must've, the apostrophe stands for the missing letters ha of have. The modal verb must shows that we feel sure.",
          whyNot:
            "Must of copies the sound of 've, but of is not a verb. Mustn't means must not. Might've is short for might have, which is less certain than must.",
        },
      ),
      buildClueQuestion(
        "would not",
        "wouldn't",
        ["won't", "would'nt", "couldn't"],
        {
          whyRight:
            "Would and not join together, and the apostrophe takes the place of the o in not. That is why it sits between the n and the t.",
          whyNot:
            "Won't is short for will not, a different modal verb. The spelling would'nt puts the apostrophe before the n, where no letter is missing. Couldn't is short for could not.",
        },
      ),
      buildClueQuestion(
        "should not",
        "shouldn't",
        ["should'nt", "shoudn't", "shan't"],
        {
          whyRight:
            "Should and not join together, and the apostrophe takes the place of the o in not. That is why it sits between the n and the t.",
          whyNot:
            "The spelling should'nt has its apostrophe where no letter is missing. The spelling shoudn't has lost the silent l of should. Shan't is short for shall not.",
        },
      ),
      buildClueQuestion(
        "could not",
        "couldn't",
        ["could'nt", "can't", "wouldn't"],
        {
          whyRight:
            "Could and not join together, and the apostrophe takes the place of the o in not. That is why it sits between the n and the t.",
          whyNot:
            "The spelling could'nt has its apostrophe where no letter is missing. Can't is short for cannot, and wouldn't is short for would not, so they use other modal verbs.",
        },
      ),
      buildClueQuestion(
        "shall not",
        "shan't",
        ["shalln't", "shall'nt", "shouldn't"],
        {
          whyRight:
            "Shan't is an irregular contraction. Shall loses its double l, and the apostrophe marks the missing o of not.",
          whyNot:
            "Shalln't and shall'nt both keep the double l, and the second one also has its apostrophe in the wrong place. Shouldn't is short for should not, a different modal verb.",
        },
      ),
      buildClueQuestion(
        "will not",
        "won't",
        ["willn't", "will'nt", "wouldn't"],
        {
          whyRight:
            "Won't is an irregular contraction. It comes from woll, an old form of will, which is why there is an o. The apostrophe marks the missing o of not.",
          whyNot:
            "Willn't and will'nt look logical, but they aren't used in Standard English, because this contraction doesn't follow the usual pattern. Wouldn't is short for would not.",
        },
      ),
      buildClueQuestion(
        "must not",
        "mustn't",
        ["must'nt", "musn't", "mightn't"],
        {
          whyRight:
            "Must and not join together, and the apostrophe takes the place of the o in not. The t of must is silent when we speak, but we still write it.",
          whyNot:
            "The spelling must'nt has its apostrophe where no letter is missing. The spelling musn't leaves out the silent t of must. Mightn't is short for might not.",
        },
      ),
      buildClueQuestion("it will", "it'll", ["it'd", "its'll", "it's"], {
        whyRight:
          "In it'll, the apostrophe stands for the missing letters wi of will. The two letter ls that are left tell us the word was will.",
        whyNot:
          "The word it'd is short for it would or it had. The word it's is short for it is or it has. The spelling its'll adds an s that isn't in it will.",
      }),
      buildClueQuestion("she would", "she'd", ["she'll", "she's", "shed"], {
        whyRight:
          "In she'd, the apostrophe stands for the missing letters of would, so only the d is left. She'd can be short for she had as well.",
        whyNot:
          "She'll is short for she will, and she's is short for she is or she has. Shed has no apostrophe, so it is a different word, such as a hut in the garden.",
      }),
    ],
  },
  6: {
    skillId: "english.formal-expanded-contractions",
    ask: "Write it out in full for formal writing.",
    hint: "Put back the letters the apostrophe stands for, like won't for will not.",
    questions: [
      buildClueQuestion(
        "won't",
        "will not",
        ["would not", "want not", "was not"],
        {
          whyRight:
            "Won't is an irregular contraction of will not. The vowel changes to o because the word comes from woll, an older form of will.",
          whyNot:
            "Would not contracts to wouldn't, and was not contracts to wasn't. Want not begins with similar letters, but want is not the verb hidden inside won't.",
        },
      ),
      buildClueQuestion(
        "shan't",
        "shall not",
        ["should not", "shall we", "shall now"],
        {
          whyRight:
            "Shan't is an irregular contraction of shall not. The double l of shall disappears, and the apostrophe marks the missing o of not.",
          whyNot:
            "Should not contracts to shouldn't. Shall we and shall now begin with the right verb, but both lose the word not, so the negative meaning disappears.",
        },
      ),
      buildClueQuestion(
        "can't",
        "cannot",
        ["could not", "can now", "came not"],
        {
          whyRight:
            "The apostrophe in can't marks letters missing from cannot. Unlike most negatives of this kind, the full form is normally written as one word.",
          whyNot:
            "Could not contracts to couldn't and uses a different modal verb. Can now has now in place of not, so it means the opposite. Came not uses the past tense of come, which has no link to can't.",
        },
      ),
      buildClueQuestion(
        "mustn't",
        "must not",
        ["might not", "must now", "may not"],
        {
          whyRight:
            "In mustn't, the letters n't stand for not, and the apostrophe marks the missing o. The verb before them is must, which expresses a firm rule.",
          whyNot:
            "Might not contracts to mightn't, and it expresses possibility rather than a rule. May not uses another modal verb. Must now replaces not with now, which removes the negative meaning.",
        },
      ),
      buildClueQuestion(
        "couldn't",
        "could not",
        ["would not", "should not", "could now"],
        {
          whyRight:
            "In couldn't, the letters n't stand for not, and the apostrophe marks the missing o. The rest of the word is the modal verb could.",
          whyNot:
            "Would not contracts to wouldn't, and should not contracts to shouldn't, so each uses a different modal verb. Could now replaces not with now, which removes the negative meaning.",
        },
      ),
      buildClueQuestion(
        "wouldn't",
        "would not",
        ["will not", "should not", "could not"],
        {
          whyRight:
            "In wouldn't, the letters n't stand for not, and the apostrophe marks the missing o. The rest of the word is the modal verb would.",
          whyNot:
            "Will not contracts to won't. Should not contracts to shouldn't, and could not contracts to couldn't. All three are negative, but each uses a different modal verb.",
        },
      ),
      buildClueQuestion(
        "should've",
        "should have",
        ["shall have", "should not", "could have"],
        {
          whyRight:
            "The ending 've stands for have, and the apostrophe marks the missing letters ha. In formal writing we give both words in full.",
          whyNot:
            "Shall have uses shall, not should. Should not contracts to shouldn't, so it is negative. Could have contracts to could've, which expresses possibility rather than what was right to do.",
        },
      ),
      buildClueQuestion(
        "doesn't",
        "does not",
        ["did not", "do not", "does now"],
        {
          whyRight:
            "In doesn't, the letters n't stand for not, and the verb left is does. We use does with he, she, it or a singular noun.",
          whyNot:
            "Did not contracts to didn't, which is the past tense. Do not contracts to don't, which goes with I, you, we and they. Does now replaces not with now and loses the negative meaning.",
        },
      ),
      buildClueQuestion(
        "haven't",
        "have not",
        ["had not", "has not", "have now"],
        {
          whyRight:
            "In haven't, the letters n't stand for not, and the verb left is have. The apostrophe marks the missing o.",
          whyNot:
            "Had not contracts to hadn't, and has not contracts to hasn't, so the verb form is different in each. Have now replaces not with now, which removes the negative meaning.",
        },
      ),
      buildClueQuestion("aren't", "are not", ["were not", "is not", "am not"], {
        whyRight:
          "In aren't, the letters n't stand for not, and the verb left is are. The apostrophe marks the missing o.",
        whyNot:
          "Were not contracts to weren't, which is the past tense. Is not contracts to isn't, which goes with a singular subject. Am not goes with I, and is usually shortened to I'm not.",
      }),
      buildClueQuestion(
        "they're",
        "they are",
        ["there are", "they were", "they have"],
        {
          whyRight:
            "In they're, the apostrophe marks the missing a of are. Try the full form in a sentence to check it: they are ready.",
          whyNot:
            "There are sounds similar, but there is a different word from the pronoun they. They were is the past tense and isn't shortened to they're. They have contracts to they've.",
        },
      ),
      buildClueQuestion("we've", "we have", ["we are", "we had", "we will"], {
        whyRight:
          "The ending 've stands for have, and the apostrophe marks the missing letters ha. So we've expands to we have.",
        whyNot:
          "We are contracts to we're, and we will contracts to we'll. We had contracts to we'd, because its last letter is d. Each contraction keeps the final letters of its own verb.",
      }),
      buildClueQuestion(
        "you'll",
        "you will",
        ["you would", "you all", "you well"],
        {
          whyRight:
            "The ending 'll stands for will, and the apostrophe marks the missing letters wi. So you'll expands to you will.",
          whyNot:
            "You would contracts to you'd. You all and you well contain a double l, but all and well are not the verb that 'll replaces, so they don't give the future meaning.",
        },
      ),
      buildClueQuestion(
        "they'll",
        "they will",
        ["they would", "they all", "they tell"],
        {
          whyRight:
            "The ending 'll stands for will, and the apostrophe marks the missing letters wi. So they'll expands to they will.",
          whyNot:
            "They would contracts to they'd. They all and they tell contain a double l, but neither all nor tell is what 'll stands for, so the future meaning would be lost.",
        },
      ),
      buildClueQuestion(
        "you're",
        "you are",
        ["you were", "you have", "you will"],
        {
          whyRight:
            "In you're, the apostrophe marks the missing a of are. Expanding it is a good way to tell it from your, which shows possession.",
          whyNot:
            "You were is the past tense, and it isn't shortened to you're. You have contracts to you've, and you will contracts to you'll, so each has a different ending.",
        },
      ),
      buildClueQuestion("I'm", "I am", ["I was", "I may", "I will"], {
        whyRight:
          "In I'm, the apostrophe marks the missing a of am. Am is the form of the verb to be that goes with I in the present tense.",
        whyNot:
          "I was is the past tense, and it has no contraction. I may expresses possibility and isn't shortened to I'm, even though it has an m. I will contracts to I'll.",
      }),
    ],
  },
};
