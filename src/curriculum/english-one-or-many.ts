import {
  buildClueQuestion,
  buildSentenceGapQuestion,
  type EnglishGameContent,
  type EnglishQuestion,
} from "./english-questions.js";

const nounsTakingS = [
  "cat",
  "dog",
  "hat",
  "book",
  "tree",
  "frog",
  "ship",
  "egg",
  "duck",
  "star",
  "kite",
  "bell",
  "rock",
  "cup",
  "pen",
  "car",
];
const nounsTakingEs = [
  "fox",
  "box",
  "bus",
  "dish",
  "wish",
  "kiss",
  "church",
  "bench",
  "glass",
  "dress",
  "lunch",
  "match",
  "brush",
  "peach",
];
const nounsWithConsonantBeforeY = [
  "baby",
  "puppy",
  "lady",
  "party",
  "city",
  "story",
  "berry",
  "fly",
  "family",
  "pony",
  "cherry",
  "spy",
];
const nounsWithVowelBeforeY = [
  "day",
  "toy",
  "key",
  "boy",
  "monkey",
  "tray",
  "donkey",
];

const buildSEndingQuestion = (noun: string): EnglishQuestion =>
  buildClueQuestion(noun, "s", ["es"], {
    whyRight: `Say one ${noun}, two ${noun}s. There is no extra beat at the end, so we just add s.`,
    whyNot: `We add es when we hear an extra beat, like fox and foxes. We do not hear an extra beat in ${noun}s.`,
  });

const hissingEndings = ["sh", "ch", "ss", "s", "x"];

const buildEsEndingQuestion = (noun: string): EnglishQuestion => {
  const nounEnding =
    hissingEndings.find((ending) => noun.endsWith(ending)) ?? noun.slice(-1);
  return buildClueQuestion(noun, "es", ["s"], {
    whyRight: `The word ${noun} ends in ${nounEnding}. Say ${noun}es. You can hear an extra beat, so we add es.`,
    whyNot: `Just adding s makes ${noun}s. But we say ${noun}es, with an extra beat at the end.`,
  });
};

const buildConsonantYQuestion = (noun: string): EnglishQuestion => {
  const stem = noun.slice(0, -1);
  return buildClueQuestion(
    noun,
    `${stem}ies`,
    [`${noun}s`, `${noun}es`, `${stem}is`],
    {
      whyRight: `The letter before the y in ${noun} is ${stem.slice(-1)}. It is a consonant, which means it is not a, e, i, o or u. So we change the y to i and add es.`,
      whyNot: `The spelling ${noun}s keeps the y and just adds s. The spelling ${noun}es adds es but forgets to change the y. The spelling ${stem}is has no e.`,
    },
  );
};

const buildVowelYQuestion = (noun: string): EnglishQuestion => {
  const stem = noun.slice(0, -1);
  return buildClueQuestion(
    noun,
    `${noun}s`,
    [`${stem}ies`, `${noun}es`, `${stem}is`],
    {
      whyRight: `The letter before the y in ${noun} is ${stem.slice(-1)}. It is a vowel, so the y stays the same and we just add s.`,
      whyNot: `The spelling ${stem}ies changes the y to i, but we only do that after a consonant. The spelling ${noun}es has an extra e. The spelling ${stem}is has lost the y.`,
    },
  );
};

export const oneOrMany: EnglishGameContent = {
  1: {
    skillId: "english.plurals-s-es",
    ask: "To make it plural, add s or es?",
    hint: "Say the plural. If it adds an extra beat, like foxes, add es.",
    questions: [
      ...nounsTakingS.map(buildSEndingQuestion),
      ...nounsTakingEs.map(buildEsEndingQuestion),
    ],
  },
  2: {
    skillId: "english.plurals-y-to-ies",
    ask: "Which is the right plural?",
    hint: "If a consonant comes before the y, change y to i and add es; after a vowel, just add s.",
    questions: [
      ...nounsWithConsonantBeforeY.map(buildConsonantYQuestion),
      ...nounsWithVowelBeforeY.map(buildVowelYQuestion),
    ],
  },
  3: {
    skillId: "english.a-or-an",
    ask: "Which word fits: a or an?",
    hint: "Use an before a vowel sound, like an apple or an hour, and a before other sounds.",
    questions: [
      buildSentenceGapQuestion("I ate ___ apple.", "an", ["a"], {
        whyRight:
          "Apple begins with the vowel sound a. We use an before a vowel sound, because it is easier to say: an apple.",
        whyNot:
          "We use a before a consonant sound, as in a pear. If we said a apple, two vowel sounds would bump together.",
      }),
      buildSentenceGapQuestion("We saw ___ elephant at the zoo.", "an", ["a"], {
        whyRight:
          "Elephant begins with the vowel sound e. We use an before a vowel sound, so we say an elephant.",
        whyNot:
          "We use a before a consonant sound, as in a lion. Elephant starts with a vowel sound, so a elephant is hard to say smoothly.",
      }),
      buildSentenceGapQuestion("She has ___ umbrella.", "an", ["a"], {
        whyRight:
          "Umbrella begins with the short vowel sound u, as in up. We use an before a vowel sound, so we say an umbrella.",
        whyNot:
          "We use a before a consonant sound, as in a raincoat. Some words that start with the letter u do take a, like unicorn, but umbrella starts with a vowel sound.",
      }),
      buildSentenceGapQuestion("He drew ___ octopus.", "an", ["a"], {
        whyRight:
          "Octopus begins with the vowel sound o. We use an before a vowel sound, so we say an octopus.",
        whyNot:
          "We use a before a consonant sound, as in a crab. Octopus starts with a vowel sound, so a octopus doesn't flow.",
      }),
      buildSentenceGapQuestion("We waited for ___ hour.", "an", ["a"], {
        whyRight:
          "The h in hour is silent, so the word starts with a vowel sound, just like our. That is why we say an hour.",
        whyNot:
          "The letter h often follows a, as in a house, because we hear the h there. In hour we can't hear it, so the first sound we say is a vowel.",
      }),
      buildSentenceGapQuestion("That was ___ honest answer.", "an", ["a"], {
        whyRight:
          "The h in honest is silent, so the first sound we hear is the vowel o. The word an goes before a vowel sound.",
        whyNot:
          "We would use a if we could hear the h, as in a happy answer. In honest the h is silent, so it's the sound that matters, not the first letter.",
      }),
      buildSentenceGapQuestion("I found ___ egg in the nest.", "an", ["a"], {
        whyRight:
          "Egg begins with the vowel sound e. We use an before a vowel sound, so we say an egg.",
        whyNot:
          "We use a before a consonant sound, as in a feather. Egg starts with a vowel sound, so a egg is hard to say smoothly.",
      }),
      buildSentenceGapQuestion("My uncle is ___ artist.", "an", ["a"], {
        whyRight:
          "Artist begins with the vowel sound ar. We use an before a vowel sound, so we say an artist.",
        whyNot:
          "We use a before a consonant sound, as in a painter. Artist starts with a vowel sound, so it needs the n in an to link the words.",
      }),
      buildSentenceGapQuestion("I saw ___ dog in the park.", "a", ["an"], {
        whyRight:
          "Dog begins with the consonant sound d. We use a before a consonant sound, so we say a dog.",
        whyNot:
          "We use an before a vowel sound, as in an owl. Dog starts with a consonant sound, so the extra n isn't needed.",
      }),
      buildSentenceGapQuestion("She rode ___ horse.", "a", ["an"], {
        whyRight:
          "We can hear the h at the start of horse, and h is a consonant sound. That is why we say a horse.",
        whyNot:
          "We use an when the h is silent, as in an hour. In horse we say the h, so the word starts with a consonant sound.",
      }),
      buildSentenceGapQuestion("___ unicorn has one horn.", "a", ["an"], {
        whyRight:
          "Unicorn is spelt with a u, but it starts with the sound y, as in you. The sound y is a consonant sound, so we say a unicorn.",
        whyNot:
          "It's an easy mix-up, because u is a vowel letter and we say an umbrella. The choice depends on the sound, and unicorn starts with a y sound.",
      }),
      buildSentenceGapQuestion("He wore ___ uniform to school.", "a", ["an"], {
        whyRight:
          "Uniform starts with the sound y, as in you, even though its first letter is u. That is a consonant sound, so we say a uniform.",
        whyNot:
          "We use an before a vowel sound, as in an untidy shirt. The letter u in uniform sounds like you, so it doesn't start with a vowel sound.",
      }),
      buildSentenceGapQuestion(
        "We live in ___ house by the sea.",
        "a",
        ["an"],
        {
          whyRight:
            "We can hear the h at the start of house, and h is a consonant sound. So we say a house.",
          whyNot:
            "We use an before a vowel sound or a silent h, as in an hour. The h in house is not silent, so an doesn't fit.",
        },
      ),
      buildSentenceGapQuestion("I need ___ pencil.", "a", ["an"], {
        whyRight:
          "Pencil begins with the consonant sound p. We use a before a consonant sound, so we say a pencil.",
        whyNot:
          "We use an before a vowel sound, as in an eraser. Pencil starts with a consonant sound, so the extra n isn't needed.",
      }),
      buildSentenceGapQuestion("It was ___ useful tip.", "a", ["an"], {
        whyRight:
          "Useful starts with the sound y, as in you, even though its first letter is u. We use a before that consonant sound.",
        whyNot:
          "We use an before a vowel sound, as in an unusual tip. Useful begins with a y sound, so its first letter can trick you.",
      }),
      buildSentenceGapQuestion("She ate ___ banana.", "a", ["an"], {
        whyRight:
          "Banana begins with the consonant sound b. We use a before a consonant sound, so we say a banana.",
        whyNot:
          "We use an before a vowel sound, as in an orange. Banana starts with a consonant sound, so the extra n isn't needed.",
      }),
    ],
  },
  4: {
    skillId: "english.standard-english-verb-forms",
    ask: "Which is Standard English?",
    hint: "In Standard English we say we were, I did and I have done, not we was or I done.",
    questions: [
      buildSentenceGapQuestion("We ___ late for school.", "were", ["was"], {
        whyRight:
          "The verb to be changes to match its subject. In Standard English, the plural pronoun we takes were in the past tense.",
        whyNot:
          "In Standard English, was goes with I, he, she and it. Some people say we was in their local dialect, but Standard English needs were after we.",
      }),
      buildSentenceGapQuestion("They ___ playing outside.", "were", ["was"], {
        whyRight:
          "They is a plural pronoun, because it stands for more than one person. In Standard English the past tense is they were.",
        whyNot:
          "In Standard English, was goes with I, he, she and it. They was is heard in some dialects, but it doesn't match in Standard English.",
      }),
      buildSentenceGapQuestion(
        "You ___ brilliant in the play.",
        "were",
        ["was"],
        {
          whyRight:
            "In Standard English, you always takes were in the past tense. This is true whether you means one person or many.",
          whyNot:
            "Was goes with I, he, she and it. It may seem to fit when you means one person, but Standard English still uses you were.",
        },
      ),
      buildSentenceGapQuestion(
        "I ___ my homework last night.",
        "did",
        ["done"],
        {
          whyRight:
            "Did is the simple past tense of do. The words last night show a finished action, and there is no helper verb, so did stands on its own.",
          whyNot:
            "Done needs a helper verb, called an auxiliary, as in I have done my homework. There is no have or has in this sentence, so done doesn't fit in Standard English.",
        },
      ),
      buildSentenceGapQuestion(
        "She ___ the washing-up after tea.",
        "did",
        ["done"],
        {
          whyRight:
            "Did is the simple past tense of do, and it needs no helper verb. The sentence tells us about one finished action after tea.",
          whyNot:
            "Done must follow an auxiliary verb such as has, as in she has done the washing-up. Without has, she done is dialect rather than Standard English.",
        },
      ),
      buildSentenceGapQuestion("I have ___ my best.", "done", ["did"], {
        whyRight:
          "After the auxiliary verb have, we need the past participle of do, which is done. Together they make the present perfect: I have done.",
        whyNot:
          "Did is the simple past, so it stands alone, as in I did my best. It can't follow have in Standard English.",
      }),
      buildSentenceGapQuestion(
        "He ___ to the shop yesterday.",
        "went",
        ["gone"],
        {
          whyRight:
            "Went is the simple past tense of go. Yesterday shows that the action is finished, and there is no auxiliary verb, so went is the form we need.",
          whyNot:
            "Gone is the past participle, so it needs an auxiliary verb before it, as in he has gone to the shop. This sentence has no has or had.",
        },
      ),
      buildSentenceGapQuestion("She has ___ home already.", "gone", ["went"], {
        whyRight:
          "After the auxiliary verb has, we need the past participle of go, which is gone. She has gone home is the present perfect form.",
        whyNot:
          "Went is the simple past, so it stands alone, as in she went home. In Standard English it doesn't follow has.",
      }),
      buildSentenceGapQuestion("I ___ a fox in the garden.", "saw", ["seen"], {
        whyRight:
          "Saw is the simple past tense of see. There is no auxiliary verb in the sentence, so saw does the job by itself.",
        whyNot:
          "Seen is the past participle, so it needs an auxiliary verb, as in I have seen a fox. I seen is heard in some dialects, but it isn't Standard English.",
      }),
      buildSentenceGapQuestion(
        "We have ___ that film before.",
        "seen",
        ["saw"],
        {
          whyRight:
            "After the auxiliary verb have, we need the past participle of see, which is seen. We have seen is the present perfect form.",
          whyNot:
            "Saw is the simple past, so it stands alone, as in we saw that film. In Standard English it doesn't follow have.",
        },
      ),
      buildSentenceGapQuestion("We ___ a song in assembly.", "sang", ["sung"], {
        whyRight:
          "Sang is the simple past tense of sing. There is no auxiliary verb before the gap, so the simple past is the form we need.",
        whyNot:
          "Sung is the past participle, so it needs an auxiliary verb, as in we have sung a song. The vowel pattern is sing, sang, sung.",
      }),
      buildSentenceGapQuestion(
        "He ___ me the answer yesterday.",
        "gave",
        ["give"],
        {
          whyRight:
            "Gave is the simple past tense of give. The word yesterday tells us the action happened in the past.",
          whyNot:
            "Give is the present tense, and with he it would need an s, as in he gives. The sentence is about yesterday, so the present tense doesn't match.",
        },
      ),
      buildSentenceGapQuestion("She ___ like spiders.", "doesn't", ["don't"], {
        whyRight:
          "Doesn't is short for does not. With he, she or it, Standard English uses does, so she doesn't is the matching form.",
        whyNot:
          "Don't is short for do not, which goes with I, you, we and they. She do not doesn't agree, so she don't isn't Standard English.",
      }),
      buildSentenceGapQuestion("They haven't got ___ sweets.", "any", ["no"], {
        whyRight:
          "Haven't already contains not, so the sentence is negative. Standard English uses any after a negative verb: they haven't got any sweets.",
        whyNot:
          "No is a second negative. Haven't got no sweets is a double negative, which Standard English avoids because one negative is enough.",
      }),
      buildSentenceGapQuestion(
        "I didn't do ___ wrong.",
        "anything",
        ["nothing"],
        {
          whyRight:
            "Didn't already contains not, which makes the sentence negative. Standard English then uses anything, so there is only one negative.",
          whyNot:
            "Nothing is also negative, so didn't do nothing is a double negative. The two negatives could even cancel out and mean that you did do something.",
        },
      ),
      buildSentenceGapQuestion("___ books are on my desk.", "those", ["them"], {
        whyRight:
          "Those is a determiner that points out particular things. It comes before the noun books, so those books is Standard English.",
        whyNot:
          "Them is a pronoun, so it takes the place of a noun, as in I put them on my desk. It can't sit in front of the noun books in Standard English.",
      }),
    ],
  },
  5: {
    skillId: "english.subject-verb-agreement",
    ask: "Which verb fits?",
    hint: "A singular subject needs a singular verb, and a plural subject needs a plural verb.",
    questions: [
      buildSentenceGapQuestion(
        "The dog ___ at the postman.",
        "barks",
        ["bark"],
        {
          whyRight:
            "The subject is the dog, which is singular. In the present tense, a singular subject like this takes a verb ending in s, so the dog barks.",
          whyNot:
            "Bark goes with a plural subject, such as the dogs, or with I and you. It is easy to think s means plural, but on a verb the s goes with a singular subject.",
        },
      ),
      buildSentenceGapQuestion(
        "The dogs ___ at the postman.",
        "bark",
        ["barks"],
        {
          whyRight:
            "The subject is the dogs, which is plural. A plural subject takes the present-tense verb without an s, so the dogs bark.",
          whyNot:
            "Barks goes with one dog. The s on dogs shows a plural noun, but adding s to a present-tense verb makes it singular, so the two wouldn't agree.",
        },
      ),
      buildSentenceGapQuestion("My friend ___ coming to tea.", "is", ["are"], {
        whyRight:
          "The subject is my friend, which means one person. A singular subject takes is, so the verb agrees with it.",
        whyNot:
          "Are goes with a plural subject, such as my friends, or with you, we and they. There is only one friend here, so are doesn't agree.",
      }),
      buildSentenceGapQuestion("My friends ___ coming to tea.", "are", ["is"], {
        whyRight:
          "The subject is my friends. The s shows that there is more than one, so the subject is plural and takes are.",
        whyNot:
          "Is goes with a singular subject, such as my friend. Because more than one friend is coming, the verb has to be plural as well.",
      }),
      buildSentenceGapQuestion(
        "The box of crayons ___ on the shelf.",
        "is",
        ["are"],
        {
          whyRight:
            "The main noun in the subject is box, not crayons. There is one box, so the verb must be singular: the box is on the shelf.",
          whyNot:
            "Are seems to fit because crayons stands right next to the gap. However, of crayons only tells us what is in the box, so the verb still agrees with box.",
        },
      ),
      buildSentenceGapQuestion(
        "The children ___ playing in the hall.",
        "are",
        ["is"],
        {
          whyRight:
            "Children is the irregular plural of child. It means more than one, so it takes the plural verb are, even though it doesn't end in s.",
          whyNot:
            "Is goes with a singular subject, such as the child. Children has no s at the end, which can make it look singular, but it is plural.",
        },
      ),
      buildSentenceGapQuestion(
        "The flowers in the pot ___ wilting.",
        "are",
        ["is"],
        {
          whyRight:
            "The main noun in the subject is flowers, which is plural. Leave out in the pot and the sentence is clear: the flowers are wilting.",
          whyNot:
            "Is would agree with pot, the noun nearest the gap. The pot isn't what is wilting, though, so the verb has to match flowers instead.",
        },
      ),
      buildSentenceGapQuestion(
        "The leader of the scouts ___ kind.",
        "is",
        ["are"],
        {
          whyRight:
            "The main noun in the subject is leader, and there is only one. The verb agrees with it: the leader is kind.",
          whyNot:
            "Are would match scouts, because that plural noun sits just before the gap. The words of the scouts only tell us which leader it is, so they don't decide the verb.",
        },
      ),
      buildSentenceGapQuestion(
        "Tom and Ella ___ best friends.",
        "are",
        ["is"],
        {
          whyRight:
            "The subject is Tom and Ella. Joining two people with and makes a plural subject, so it takes are.",
          whyNot:
            "Is would agree with Ella on her own, and her name is nearest to the gap. The sentence is about both people together, so a singular verb doesn't fit.",
        },
      ),
      buildSentenceGapQuestion(
        "My sister ___ the piano every day.",
        "plays",
        ["play"],
        {
          whyRight:
            "The subject is my sister, who is one person. In the present tense we add s to the verb for he, she or it, so she plays.",
          whyNot:
            "Play goes with I, you, we, they or a plural subject, such as my sisters. With one sister, the verb needs its s.",
        },
      ),
      buildSentenceGapQuestion("Bees ___ honey.", "make", ["makes"], {
        whyRight:
          "The subject is bees, which is plural. A plural subject takes the present-tense verb without an s, so bees make honey.",
        whyNot:
          "Makes goes with a singular subject, as in the bee makes honey. The s belongs on the noun here, because we mean bees in general.",
      }),
      buildSentenceGapQuestion(
        "The man with two dogs ___ next door.",
        "lives",
        ["live"],
        {
          whyRight:
            "The main noun in the subject is man, and there is only one. The verb agrees with him: the man lives next door.",
          whyNot:
            "Live would match two dogs, the words nearest the gap. The phrase with two dogs only adds a detail about the man, so it doesn't change the verb.",
        },
      ),
      buildSentenceGapQuestion(
        "Everyone ___ a turn on the swing.",
        "gets",
        ["get"],
        {
          whyRight:
            "Everyone is an indefinite pronoun, and it is grammatically singular. It takes the same verb form as he or she, so everyone gets a turn.",
          whyNot:
            "Get goes with a plural subject, such as all the children. Everyone means lots of people, but the word one inside it is a reminder that it takes a singular verb.",
        },
      ),
      buildSentenceGapQuestion(
        "The cakes on the plate ___ for later.",
        "are",
        ["is"],
        {
          whyRight:
            "The main noun in the subject is cakes, which is plural. Take out on the plate and you can hear it: the cakes are for later.",
          whyNot:
            "Is would agree with plate, the noun just before the gap. The plate only tells us where the cakes are, so it doesn't decide the verb.",
        },
      ),
      buildSentenceGapQuestion("One of my teeth ___ wobbly.", "is", ["are"], {
        whyRight:
          "The subject is built around the word one. Only one tooth is wobbly, so the verb is singular.",
        whyNot:
          "Are would agree with teeth, which is plural and close to the gap. The words of my teeth just tell us which group the one belongs to.",
      }),
      buildSentenceGapQuestion(
        "The list of names ___ very long.",
        "is",
        ["are"],
        {
          whyRight:
            "The main noun in the subject is list, and there is only one list. The verb is singular to agree with it.",
          whyNot:
            "Are would match names, the plural noun beside the gap. It is the list that is long, not the names, so the verb has to agree with list.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.subjunctive-and-formal-verbs",
    ask: "Which word fits formal English?",
    hint: "Formal writing uses the subjunctive, like if I were you or I insist that he be on time.",
    questions: [
      buildSentenceGapQuestion("If I ___ you, I would rest.", "were", ["was"], {
        whyRight:
          "The word if introduces something imagined, because I can never actually be you. Formal English uses the subjunctive were for this, even after I.",
        whyNot:
          "Was is the ordinary past tense, used for things that really happened, as in I was tired. It is common in informal speech here, but formal writing needs the subjunctive.",
      }),
      buildSentenceGapQuestion(
        "If she ___ taller, she could reach.",
        "were",
        ["was"],
        {
          whyRight:
            "She isn't taller, so the sentence imagines something that isn't true. The subjunctive form were marks that unreal condition in formal English.",
          whyNot:
            "Was normally agrees with she when we state a past fact, as in she was taller than me. Here nothing is being reported as fact, so was sounds informal.",
        },
      ),
      buildSentenceGapQuestion(
        "If he ___ here, he would help.",
        "were",
        ["was"],
        {
          whyRight:
            "He isn't here, and the clause he would help shows that the situation is imagined. The subjunctive uses were with every subject, including he.",
          whyNot:
            "Was matches he when we describe something that really happened, as in he was here yesterday. In a formal imagined condition, the usual agreement rule gives way to were.",
        },
      ),
      buildSentenceGapQuestion(
        "If it ___ sunny, we would swim.",
        "were",
        ["was"],
        {
          whyRight:
            "It isn't sunny, so the sentence describes an unreal condition. In formal English, the subjunctive were follows if, even though it is singular.",
          whyNot:
            "Was would suit a real past event, as in it was sunny on Monday. People often say if it was in conversation, but that is less formal than the subjunctive.",
        },
      ),
      buildSentenceGapQuestion(
        "I would sing if I ___ braver.",
        "were",
        ["was"],
        {
          whyRight:
            "The if clause comes second here, but it still imagines something that isn't true. The subjunctive were is therefore the formal choice after I.",
          whyNot:
            "Was fits a fact about the past, as in I was braver last time. The order of the clauses makes no difference, so an unreal condition still calls for were in formal English.",
        },
      ),
      buildSentenceGapQuestion("I wish it ___ the weekend.", "were", ["was"], {
        whyRight:
          "A wish describes something that isn't true at the moment. After I wish, formal English uses the subjunctive were, even with the singular pronoun it.",
        whyNot:
          "Was states a past fact, as in it was the weekend. It is often heard after I wish in everyday speech, but it isn't the formal subjunctive form.",
      }),
      buildSentenceGapQuestion(
        "___ I to win, I would share the prize.",
        "were",
        ["was"],
        {
          whyRight:
            "Were I to win is a very formal way of saying if I were to win. The word if is left out, and the subjunctive were moves in front of the subject.",
          whyNot:
            "Was can't be used in this inverted pattern. Was I at the start of a sentence sounds like a question, as in Was I late, rather than an imagined condition.",
        },
      ),
      buildSentenceGapQuestion("I insist that he ___ on time.", "be", ["is"], {
        whyRight:
          "Verbs such as insist are followed by the subjunctive when they introduce a demand. The subjunctive of to be is simply be, whatever the subject.",
        whyNot:
          "Is states a fact, as in he is on time. This sentence gives a demand about what should happen, not a report of what does happen, so is doesn't fit formal English.",
      }),
      buildSentenceGapQuestion(
        "They asked that the door ___ kept shut.",
        "be",
        ["is"],
        {
          whyRight:
            "Asked that introduces a request, so formal English uses the subjunctive be. It stays the same for every subject and also in sentences about the past.",
          whyNot:
            "Is would describe how the door actually is at the moment. The sentence is about what they wanted to happen, so the ordinary present tense doesn't suit it.",
        },
      ),
      buildSentenceGapQuestion(
        "The teacher asks that we ___ quiet.",
        "be",
        ["are"],
        {
          whyRight:
            "Asks that introduces a request, and formal requests take the subjunctive. The form is be, even with the plural subject we.",
          whyNot:
            "Are is the usual match for we when stating a fact, as in we are quiet. This is something the teacher wants, not something already true, so the subjunctive is needed.",
        },
      ),
      buildSentenceGapQuestion(
        "The rules require that she ___ a hat.",
        "wear",
        ["wears"],
        {
          whyRight:
            "After require that, formal English uses the subjunctive, which is the plain form of the verb. So it is she wear, with no s.",
          whyNot:
            "Wears would be right for a fact or habit, as in she wears a hat every day. Here it is a requirement, so the usual third-person s is dropped.",
        },
      ),
      buildSentenceGapQuestion(
        "I suggest that he ___ early.",
        "leave",
        ["leaves"],
        {
          whyRight:
            "Suggest that introduces a proposal, so the formal choice is the subjunctive. This is the base form of the verb, leave, even after he.",
          whyNot:
            "Leaves is the ordinary present tense, as in he leaves early on Fridays. That would report a habit, while the sentence suggests what he should do.",
        },
      ),
      buildSentenceGapQuestion(
        "It is vital that she ___ calm.",
        "stay",
        ["stays"],
        {
          whyRight:
            "Expressions of importance, such as it is vital that, are followed by the subjunctive in formal English. The base form stay is used without an s.",
          whyNot:
            "Stays states what she normally does, as in she stays calm in a storm. The sentence says what must happen, so the ordinary third-person s doesn't belong.",
        },
      ),
      buildSentenceGapQuestion(
        "The doctor advised that he ___ in bed.",
        "rest",
        ["rests"],
        {
          whyRight:
            "Advised that introduces a recommendation, so formal English uses the subjunctive. The base form rest stays the same after he, even though advised is in the past.",
          whyNot:
            "Rests describes a real habit, as in he rests in bed on Sundays. The doctor is saying what ought to happen, so the verb loses its third-person s.",
        },
      ),
      buildSentenceGapQuestion(
        "Each of the players ___ a medal.",
        "has",
        ["have"],
        {
          whyRight:
            "Each is singular, because it refers to the players one at a time. It is the head of the subject, so the verb must be has.",
          whyNot:
            "Have would agree with players, the plural noun beside the gap. However, of the players only tells us which group is meant, and the verb has to agree with each.",
        },
      ),
    ],
  },
};
