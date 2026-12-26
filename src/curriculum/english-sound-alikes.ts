import type { AnswerExplanation } from "./answer-explanations.js";
import {
  buildSentenceGapQuestion,
  type EnglishGameContent,
  type EnglishQuestion,
} from "./english-questions.js";

interface ExplainedSentence extends AnswerExplanation {
  sentence: string;
}

export const buildSoundAlikeQuestions = (
  words: readonly string[],
  sentences: Record<string, ExplainedSentence>,
): EnglishQuestion[] =>
  Object.entries(sentences).map(([answer, { sentence, ...explanation }]) =>
    buildSentenceGapQuestion(
      sentence,
      answer,
      words.filter((word) => word !== answer),
      explanation,
    ),
  );

export const soundAlikes: EnglishGameContent = {
  1: {
    skillId: "english.spelling-ff-ll-ss-zz-ck-nk-tch",
    ask: "Which spelling is right?",
    hint: "Say the word slowly. Short words often end in ff, ll, ss, zz, ck, nk or tch.",
    questions: [
      buildSentenceGapQuestion(
        "The ___ said tick tock.",
        "clock",
        ["clok", "clocc", "clokc"],
        {
          whyRight:
            "After a short o, the k sound is written ck. The two letters make one sound.",
          whyNot:
            "Clok has lost its c. Clocc has no k. Clokc has the c and k the wrong way round.",
        },
      ),
      buildSentenceGapQuestion(
        "The cat jumped ___ the wall.",
        "off",
        ["of", "oph", "ov"],
        {
          whyRight: "Off means away from. After a short o, we double the f.",
          whyNot:
            "Of has one f and says ov, as in a cup of tea. Oph and ov are not how we write any word.",
        },
      ),
      buildSentenceGapQuestion(
        "The dragon let out a ___ of smoke.",
        "puff",
        ["puf", "pugh", "puph"],
        {
          whyRight: "Puff has a short u. After a short sound, we double the f.",
          whyNot:
            "Puf needs one more f. Pugh and puph try to make the f sound with other letters, but this word uses ff.",
        },
      ),
      buildSentenceGapQuestion(
        "We ran up the big green ___.",
        "hill",
        ["hil", "hile", "hyll"],
        {
          whyRight:
            "Hill has a short i. After it, we write two l's that make one sound.",
          whyNot:
            "Hil needs one more l. Hile would rhyme with smile. Hyll uses y, but this word uses i.",
        },
      ),
      buildSentenceGapQuestion(
        "The school ___ rang at nine.",
        "bell",
        ["bel", "bele", "beal"],
        {
          whyRight:
            "Bell has a short e. After it, we write two l's that make one sound.",
          whyNot:
            "Bel needs one more l. Bele and beal have extra vowels, but we only hear one short e.",
        },
      ),
      buildSentenceGapQuestion(
        "Mum gave me a ___ goodnight.",
        "kiss",
        ["kis", "kiz", "kise"],
        {
          whyRight:
            "Kiss has a short i. After it, we write two s's that make one sound.",
          whyNot:
            "Kis needs one more s. Kiz ends in z, but we hear sss. Kise has an e it does not need.",
        },
      ),
      buildSentenceGapQuestion(
        "She wore a pink ___ to the party.",
        "dress",
        ["dres", "dresz", "drees"],
        {
          whyRight:
            "Dress has a short e. After it, we write two s's that make one sound.",
          whyNot:
            "Dres needs one more s. Dresz has a z it does not need. Drees has ee, so it would say a long ee.",
        },
      ),
      buildSentenceGapQuestion(
        "The bees ___ in the garden.",
        "buzz",
        ["buz", "buzs", "buzze"],
        {
          whyRight:
            "Buzz has a short u. After it, we write two z's. They sound just like a bee!",
          whyNot:
            "Buz needs one more z. Buzs swaps a z for an s. Buzze has an e it does not need.",
        },
      ),
      buildSentenceGapQuestion(
        "The lemonade went ___ in my cup.",
        "fizz",
        ["fiz", "fizs", "phiz"],
        {
          whyRight:
            "Fizz has a short i. After it, we write two z's that make one sound.",
          whyNot:
            "Fiz needs one more z. Fizs swaps a z for an s. Phiz starts with ph, but this word starts with f.",
        },
      ),
      buildSentenceGapQuestion(
        "The ___ swam on the pond.",
        "duck",
        ["duk", "ducc", "dukc"],
        {
          whyRight:
            "After a short u, the k sound is written ck. Say it: d, u, ck.",
          whyNot:
            "Duk has lost its c. Ducc has no k. Dukc has the c and k the wrong way round.",
        },
      ),
      buildSentenceGapQuestion(
        "I lost one blue ___.",
        "sock",
        ["sok", "socc", "sokc"],
        {
          whyRight:
            "After a short o, the k sound is written ck. Say it: s, o, ck.",
          whyNot:
            "Sok has lost its c. Socc has no k. Sokc has the c and k the wrong way round.",
        },
      ),
      buildSentenceGapQuestion(
        "Her shoes are bright ___.",
        "pink",
        ["pinc", "pinck", "pingk"],
        {
          whyRight: "Say the end slowly: n, k. We write that sound nk.",
          whyNot:
            "Pinc ends in c, but this sound ends in k. Pinck has a c it does not need. Pingk has a g it does not need.",
        },
      ),
      buildSentenceGapQuestion(
        "Can I have a ___ of water?",
        "drink",
        ["drinc", "drinck", "dringk"],
        {
          whyRight:
            "Say the end slowly: n, k. We write that sound nk, like in pink.",
          whyNot:
            "Drinc ends in c, but it needs k. Drinck has an extra c. Dringk has an extra g.",
        },
      ),
      buildSentenceGapQuestion(
        "I put a coin in my piggy ___.",
        "bank",
        ["banc", "banck", "bangk"],
        {
          whyRight:
            "Say the end slowly: n, k. We write that sound nk, like in thank.",
          whyNot:
            "Banc ends in c, but it needs k. Banck has an extra c. Bangk has an extra g.",
        },
      ),
      buildSentenceGapQuestion(
        "Can you ___ the ball?",
        "catch",
        ["cach", "catsh", "kach"],
        {
          whyRight:
            "Catch has a short a. After it, we write the ch sound as tch.",
          whyNot:
            "Cach has lost its t. Catsh ends in sh, but we need ch. Kach starts with k, but this word starts with c.",
        },
      ),
      buildSentenceGapQuestion(
        "The ___ flew on her broom.",
        "witch",
        ["wich", "witsh", "wytch"],
        {
          whyRight:
            "Witch has a short i. After it, we write the ch sound as tch.",
          whyNot:
            "Wich has lost its t. Witsh ends in sh, but we need ch. Wytch uses y, but this word uses i.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.homophones",
    ask: "Which spelling fits the sentence?",
    hint: "These words sound the same. Think about what the sentence means.",
    questions: [
      ...buildSoundAlikeQuestions(["see", "sea"], {
        see: {
          sentence: "I can ___ a ship on the waves.",
          whyRight:
            "To see means to look with your eyes. You use your eyes to spot a ship.",
          whyNot:
            "Sea is the big, salty water that the ship sails on. It is a thing, not something your eyes do.",
        },
        sea: {
          sentence: "We swam in the ___ on holiday.",
          whyRight:
            "The sea is the big, salty water at the beach. You can swim in it.",
          whyNot:
            "See means to look with your eyes. You can't swim in that! The word for the water has an a, like in beach.",
        },
      }),
      ...buildSoundAlikeQuestions(["hear", "here"], {
        hear: {
          sentence: "Can you ___ the birds singing?",
          whyRight:
            "To hear means to notice a sound with your ears. You can spot the word ear inside it.",
          whyNot:
            "Here means in this place, as in “come here”. It is not something your ears can do.",
        },
        here: {
          sentence: "Come over ___ and sit down.",
          whyRight:
            "Here means in this place. It tells someone where to come and sit.",
          whyNot:
            "Hear means to notice a sound with your ears. This sentence is about a place, not a sound.",
        },
      }),
      ...buildSoundAlikeQuestions(["bear", "bare"], {
        bear: {
          sentence: "The brown ___ ate the honey.",
          whyRight: "A bear is a big, furry animal. Lots of bears love honey.",
          whyNot:
            "Bare means not covered by anything, like bare feet. That could not eat honey!",
        },
        bare: {
          sentence: "I walked on the sand in ___ feet.",
          whyRight:
            "Bare means not covered. Bare feet have no socks or shoes on.",
          whyNot:
            "A bear is a big, furry animal. You walked on your own feet, not on bear feet!",
        },
      }),
      ...buildSoundAlikeQuestions(["won", "one"], {
        won: {
          sentence: "Our team ___ the race.",
          whyRight:
            "Won means came first or beat the others. It is what happened when the team was fastest.",
          whyNot:
            "One is the number 1. It tells how many, but this sentence needs a word for what the team did.",
        },
        one: {
          sentence: "I have ___ red balloon.",
          whyRight:
            "One is the number 1. It tells you how many balloons there are.",
          whyNot:
            "Won means came first in a race or game. This sentence is counting, not talking about winning.",
        },
      }),
      ...buildSoundAlikeQuestions(["sun", "son"], {
        sun: {
          sentence: "The ___ is very hot today.",
          whyRight:
            "The sun is the bright star that warms us in the day. It makes the day hot.",
          whyNot:
            "A son is someone's boy child. This sentence is about the weather, not a family.",
        },
        son: {
          sentence: "Mr Jones has a ___ called Sam.",
          whyRight: "A son is a boy child. Sam is Mr Jones's boy.",
          whyNot:
            "The sun is the bright star in the sky. Mr Jones can't have that as a child!",
        },
      }),
      ...buildSoundAlikeQuestions(["blew", "blue"], {
        blew: {
          sentence: "The wind ___ my hat away.",
          whyRight:
            "Blew means pushed with moving air. It is the past of blow: today it blows, yesterday it blew.",
          whyNot:
            "Blue is a colour, like the sky. This sentence needs a word for what the wind did.",
        },
        blue: {
          sentence: "The sky is bright ___ today.",
          whyRight: "Blue is a colour. It tells you what the sky looks like.",
          whyNot:
            "Blew means pushed with moving air, like “the wind blew”. That tells what the wind did, not a colour.",
        },
      }),
      ...buildSoundAlikeQuestions(["night", "knight"], {
        night: {
          sentence: "The owl hunts at ___.",
          whyRight:
            "Night is the dark time when most of us sleep. Many owls hunt for food then.",
          whyNot:
            "A knight is a soldier in armour from long ago. It starts with a k that you don't say.",
        },
        knight: {
          sentence: "The ___ rode a white horse.",
          whyRight:
            "A knight was a soldier who wore armour and rode a horse. The k at the start is silent.",
          whyNot:
            "Night is the dark time after the day. The dark can't ride a horse!",
        },
      }),
      ...buildSoundAlikeQuestions(["two", "to", "too"], {
        two: {
          sentence: "I have ___ cats and a dog.",
          whyRight:
            "Two is the number 2. It tells you how many cats there are.",
          whyNot:
            "To shows where you go, as in “to the park”. Too means as well, or more than enough. Neither one is a number.",
        },
        to: {
          sentence: "We walked ___ the park.",
          whyRight:
            "To shows where you are going. Here, the walk ends at the park.",
          whyNot:
            "Two is the number 2, but nothing is being counted. Too means as well, or more than enough.",
        },
        too: {
          sentence: "Can I come ___?",
          whyRight:
            "Too means as well. The child wants to come along with the others.",
          whyNot:
            "To shows where you go, but no place comes next. Two is the number 2, and nothing is being counted.",
        },
      }),
      ...buildSoundAlikeQuestions(["there", "their", "they're"], {
        there: {
          sentence: "Look over ___ by the tree!",
          whyRight:
            "There means in that place. It tells you where to look, and it has the word here inside it.",
          whyNot:
            "Their means belonging to them, like “their garden”. They're is short for “they are”. Neither word tells you a place.",
        },
        their: {
          sentence: "The children played in ___ garden.",
          whyRight:
            "Their means belonging to them. The garden belongs to the children.",
          whyNot:
            "There means in that place, as in “over there”. They're is short for “they are”. “In they are garden” makes no sense.",
        },
        "they're": {
          sentence: "___ going to the zoo today.",
          whyRight:
            "They're is short for “they are”. The little mark, called an apostrophe, shows where the a is missing.",
          whyNot:
            "There means in that place. Their means belonging to them. You can check by saying “They are going to the zoo”.",
        },
      }),
      ...buildSoundAlikeQuestions(["quiet", "quite"], {
        quiet: {
          sentence: "Please be ___ in the library.",
          whyRight:
            "Quiet means making very little noise. That helps people read in the library.",
          whyNot:
            "Quite means fairly, as in “quite long”. The letters look alike, but quite rhymes with kite.",
        },
        quite: {
          sentence: "The film was ___ long.",
          whyRight:
            "Quite means fairly or rather. The film was a bit longer than you might think.",
          whyNot:
            "Quiet means with little noise, and it has two beats: qui-et. “Quiet long” does not make sense.",
        },
      }),
    ],
  },
  3: {
    skillId: "english.homophones-accept-to-mail",
    ask: "Which spelling fits the sentence?",
    hint: "These words sound alike. Think about what the sentence means.",
    questions: [
      ...buildSoundAlikeQuestions(["accept", "except"], {
        accept: {
          sentence: "Please ___ this gift from me.",
          whyRight:
            "To accept something means to say yes to it and take it. The speaker is asking someone to take the gift.",
          whyNot:
            "Except means “but not”, as in “everyone except Tom”. It leaves something out, so it cannot tell you what to do with a gift.",
        },
        except: {
          sentence: "Everyone came ___ Tom, who was ill.",
          whyRight:
            "Except means “but not”. Everyone was there, but Tom was left out because he was ill.",
          whyNot:
            "Accept is a verb that means to take something you are offered. Nobody is being offered anything here.",
        },
      }),
      ...buildSoundAlikeQuestions(["affect", "effect"], {
        affect: {
          sentence: "Will the rain ___ our picnic?",
          whyRight:
            "Affect is a verb that means to change something or make a difference to it. Rain could change the picnic.",
          whyNot:
            "An effect is the result of something, so it is usually a noun: “the effect of the rain”. After “Will the rain”, we need an action.",
        },
        effect: {
          sentence: "The magic spell had a strange ___.",
          whyRight:
            "An effect is a result, or what happens because of something. The strange thing that happened was the result of the spell.",
          whyNot:
            "Affect is usually a verb meaning to make a difference to something. The words “a strange” need a noun after them.",
        },
      }),
      ...buildSoundAlikeQuestions(["ball", "bawl"], {
        ball: {
          sentence: "Kick the ___ into the net.",
          whyRight:
            "A ball is a round thing that you can kick, throw or catch. It goes into the net to score a goal.",
          whyNot:
            "To bawl means to cry or shout very loudly. That is something you do, not something you can kick.",
        },
        bawl: {
          sentence: "The tired baby began to ___ loudly.",
          whyRight:
            "To bawl means to cry very loudly. That is what a tired baby might do.",
          whyNot:
            "A ball is a round toy or a grand dance. Neither one tells us what the baby began to do.",
        },
      }),
      ...buildSoundAlikeQuestions(["berry", "bury"], {
        berry: {
          sentence: "The bird ate a juicy red ___.",
          whyRight: "A berry is a small, juicy fruit. Many birds eat them.",
          whyNot:
            "To bury means to put something under the ground and cover it. It is an action, so a bird couldn't eat one!",
        },
        bury: {
          sentence: "The dog likes to ___ his bone.",
          whyRight:
            "To bury means to put something in the ground and cover it up. Dogs often hide bones this way.",
          whyNot:
            "A berry is a small, juicy fruit. It is a noun, but this gap needs a verb to say what the dog does.",
        },
      }),
      ...buildSoundAlikeQuestions(["brake", "break"], {
        brake: {
          sentence: "Pull the ___ to stop your bike.",
          whyRight:
            "A brake is the part of a bike or car that makes it slow down or stop.",
          whyNot:
            "To break means to smash something or stop it working. The two words share the same letters, but you pull the one ending in “ake”, like “make”.",
        },
        break: {
          sentence: "Be careful not to ___ the glass.",
          whyRight:
            "To break something means to make it crack, snap or fall into pieces. Glass can do that very easily.",
          whyNot:
            "A brake is the part that stops a bike or car. It has nothing to do with smashing a glass.",
        },
      }),
      ...buildSoundAlikeQuestions(["fair", "fare"], {
        fair: {
          sentence: "It is not ___ to cheat.",
          whyRight:
            "Fair means treating everyone in the same way and following the rules. Cheating breaks the rules.",
          whyNot:
            "A fare is the money you pay to travel on a bus or train. The sentence is about playing by the rules, not paying.",
        },
        fare: {
          sentence: "Dad paid the bus ___ for us.",
          whyRight:
            "A fare is the money you pay to travel. Dad paid it so that everyone could ride on the bus.",
          whyNot:
            "Fair means following the rules, or a place with rides and stalls. The words “paid the bus” show that this is money for a journey.",
        },
      }),
      ...buildSoundAlikeQuestions(["grate", "great"], {
        grate: {
          sentence: "Please ___ the cheese for the pizza.",
          whyRight:
            "To grate food means to rub it on a rough tool so that it comes off in tiny strips. That is how cheese gets onto a pizza.",
          whyNot:
            "Great means very good or very big. It describes something, but this gap needs an action to do to the cheese.",
        },
        great: {
          sentence: "We had a ___ time at the party.",
          whyRight:
            "Great means very good. It describes the time everyone had.",
          whyNot:
            "To grate means to rub food into tiny strips. A grate can also be the metal frame in a fireplace. Neither describes a good party.",
        },
      }),
      ...buildSoundAlikeQuestions(["groan", "grown"], {
        groan: {
          sentence: "The tired giant let out a ___.",
          whyRight:
            "A groan is a long, low sound that you make when you are tired, sad or in pain.",
          whyNot:
            "Grown comes from the verb grow and means “got bigger”. A giant has grown, but he can't let out a “grown” from his mouth.",
        },
        grown: {
          sentence: "My sunflower has ___ very tall.",
          whyRight:
            "Grown comes from the verb grow. We use it after “has” to say that the sunflower got taller.",
          whyNot:
            "A groan is a long, low, unhappy sound. The sentence is about a plant getting taller, not making a noise.",
        },
      }),
      ...buildSoundAlikeQuestions(["heel", "heal"], {
        heel: {
          sentence: "My new shoe rubbed my ___.",
          whyRight:
            "Your heel is the back part of your foot. New shoes often rub there.",
          whyNot:
            "To heal means to get better after being hurt. A sore foot may heal, but the shoe rubbed a part of the body.",
        },
        heal: {
          sentence: "The cut on my knee will soon ___.",
          whyRight:
            "To heal means to get better after being hurt. The skin on the knee will join up again.",
          whyNot:
            "Your heel is the back part of your foot. It names a part of the body, but we need to know what the cut will do.",
        },
      }),
      ...buildSoundAlikeQuestions(["knot", "not"], {
        knot: {
          sentence: "Tie a ___ in the rope.",
          whyRight:
            "A knot is what you make when you tie rope or string together. The k at the start is silent.",
          whyNot:
            "Not is a word that makes a sentence mean “no”, as in “I am not cold”. You can't tie one in a rope.",
        },
        not: {
          sentence: "I am ___ hungry right now.",
          whyRight:
            "Not changes a sentence to its opposite. “I am not hungry” means I don't want food.",
          whyNot:
            "A knot is made by tying rope or string. It is a thing, so it doesn't fit between “am” and “hungry”.",
        },
      }),
      ...buildSoundAlikeQuestions(["mail", "male"], {
        mail: {
          sentence: "The postman brought the ___.",
          whyRight:
            "Mail means letters and parcels. A postman delivers them to your door.",
          whyNot:
            "Male means a boy, a man or an animal that can be a father. The postman brings letters, not that.",
        },
        male: {
          sentence: "A ___ peacock has bright feathers.",
          whyRight:
            "Male means a boy, a man or an animal that can be a father. Male peacocks have the long, bright feathers.",
          whyNot:
            "Mail means letters and parcels sent by post. A peacock isn't made of letters!",
        },
      }),
    ],
  },
  4: {
    skillId: "english.homophones-main-to-whose",
    ask: "Which spelling fits the sentence?",
    hint: "These words sound alike. Think about what the sentence means.",
    questions: [
      ...buildSoundAlikeQuestions(["main", "mane"], {
        main: {
          sentence: "The ___ road runs through the town.",
          whyRight:
            "Main is an adjective that means most important or biggest. The main road is the one most traffic uses.",
          whyNot:
            "A mane is the long hair on the neck of a horse or a lion. It is a noun, so it cannot describe a road.",
        },
        mane: {
          sentence: "The horse shook its long ___.",
          whyRight:
            "A mane is the long hair that grows along the neck of a horse, or around a lion's face. The horse is tossing its hair.",
          whyNot:
            "Main means most important, as in “the main road”. It describes a noun, but here we need to name something that a horse has.",
        },
      }),
      ...buildSoundAlikeQuestions(["meat", "meet"], {
        meat: {
          sentence: "The butcher sells ___ and sausages.",
          whyRight:
            "Meat is food that comes from animals, such as beef, lamb and chicken. A butcher's shop sells it.",
          whyNot:
            "To meet means to come together with someone. It is a verb, so it can't name something that is for sale.",
        },
        meet: {
          sentence: "Let's ___ at the park at two.",
          whyRight:
            "To meet means to come together at the same place. The friends are choosing a time and a place.",
          whyNot:
            "Meat is food that comes from animals. After “Let's” we need a verb to say what the friends will do.",
        },
      }),
      ...buildSoundAlikeQuestions(["medal", "meddle"], {
        medal: {
          sentence: "She won a gold ___ in the race.",
          whyRight:
            "A medal is a metal disc given as a prize. A gold one is usually given for first place.",
          whyNot:
            "To meddle means to interfere with something that isn't yours to touch. It is a verb, and nobody can win one in a race.",
        },
        meddle: {
          sentence: "Please do not ___ with my things.",
          whyRight:
            "To meddle means to interfere or fiddle with something that isn't your business. The speaker wants their things left alone.",
          whyNot:
            "A medal is a metal disc given as a prize. It is a noun, but “do not” has to be followed by a verb.",
        },
      }),
      ...buildSoundAlikeQuestions(["missed", "mist"], {
        missed: {
          sentence: "I ___ the bus this morning.",
          whyRight:
            "Missed is the past tense of miss. Here it means being too late to catch the bus.",
          whyNot:
            "Mist is a thin fog made of tiny drops of water. It sounds the same, but it isn't the past tense of any verb and says nothing about being late.",
        },
        mist: {
          sentence: "A grey ___ hung over the hills.",
          whyRight:
            "Mist is a thin fog made of tiny drops of water in the air. It can hang low over hills.",
          whyNot:
            "Missed is the past tense of miss, as in “I missed the bus”. After “A grey” we need a noun that names something you can see.",
        },
      }),
      ...buildSoundAlikeQuestions(["peace", "piece"], {
        peace: {
          sentence: "The cat slept in ___ and quiet.",
          whyRight:
            "Peace means calm, with no noise or fighting. “Peace and quiet” is a phrase we use for a restful time.",
          whyNot:
            "A piece is a part of something, such as a piece of cake. The cat slept calmly, not inside a slice of something.",
        },
        piece: {
          sentence: "Can I have a ___ of cake?",
          whyRight:
            "A piece is a part of something bigger. You can remember it because “piece” has “pie” inside it.",
          whyNot:
            "Peace means calm, or a time without war. You can enjoy peace, but you can't put it on a plate.",
        },
      }),
      ...buildSoundAlikeQuestions(["plain", "plane"], {
        plain: {
          sentence: "I like ___ crisps best.",
          whyRight:
            "Plain means simple, with nothing added. Plain crisps have no extra flavour.",
          whyNot:
            "A plane is a flying machine, or a tool for smoothing wood. It is a noun, so it doesn't describe a kind of crisp.",
        },
        plane: {
          sentence: "The ___ flew high above the clouds.",
          whyRight:
            "Plane is short for aeroplane. It is a flying machine, so it can travel above the clouds.",
          whyNot:
            "Plain means simple, or it can be a large area of flat land. Neither of those could fly high in the sky.",
        },
      }),
      ...buildSoundAlikeQuestions(["rain", "rein", "reign"], {
        rain: {
          sentence: "Take an umbrella in case of ___.",
          whyRight:
            "Rain is water that falls from the clouds. An umbrella keeps it off you.",
          whyNot:
            "A rein is a strap used to guide a horse. To reign means to rule as a king or queen. You wouldn't need an umbrella for either.",
        },
        rein: {
          sentence: "Hold the ___ to steer the pony.",
          whyRight:
            "A rein is a long strap fixed to a pony's bridle. The rider pulls it gently to steer.",
          whyNot:
            "Rain is water that falls from the clouds, so it can't be held to steer. A reign is the time when a king or queen rules.",
        },
        reign: {
          sentence: "The queen had a long and happy ___.",
          whyRight:
            "A reign is the time during which a king or queen rules. The queen ruled for many years.",
          whyNot:
            "Rain is water that falls from the clouds. A rein is a strap for guiding a horse. Only the word with a silent g is about ruling.",
        },
      }),
      ...buildSoundAlikeQuestions(["scene", "seen"], {
        scene: {
          sentence: "The first ___ of the play is in a wood.",
          whyRight:
            "A scene is one part of a play, set in one place. This play opens with a part that happens in a wood.",
          whyNot:
            "Seen comes from the verb see, as in “I have seen it”. After “The first” we need a noun, not part of a verb.",
        },
        seen: {
          sentence: "Have you ___ my pencil case?",
          whyRight:
            "Seen comes from the verb see. We use it with “have”, so “Have you seen” asks whether someone has spotted it.",
          whyNot:
            "A scene is a part of a play, or a view. It is a noun, so it can't follow “Have you” to ask about looking.",
        },
      }),
      ...buildSoundAlikeQuestions(["weather", "whether"], {
        weather: {
          sentence: "The ___ is sunny and warm today.",
          whyRight:
            "Weather is what it is like outside, such as sunny, wet or windy. The sentence describes today's sunshine.",
          whyNot:
            "Whether is a conjunction that shows a choice, a bit like “if”. It can't be sunny or warm.",
        },
        whether: {
          sentence: "I wonder ___ it will snow.",
          whyRight:
            "Whether is a conjunction used for a choice between two possibilities. It means “if” here: it may snow or it may not.",
          whyNot:
            "Weather means sun, wind, rain or snow. Snow makes it tempting, but the gap needs a word that means “if”.",
        },
      }),
      ...buildSoundAlikeQuestions(["whose", "who's"], {
        whose: {
          sentence: "___ coat is this on the floor?",
          whyRight:
            "Whose asks who something belongs to. The speaker wants to find the owner of the coat.",
          whyNot:
            "Who's is short for “who is” or “who has”. “Who is coat is this” makes no sense, so the apostrophe doesn't belong here.",
        },
        "who's": {
          sentence: "___ coming to my party?",
          whyRight:
            "Who's is a contraction of “who is”. The apostrophe shows where the letter i has been missed out.",
          whyNot:
            "Whose asks who owns something, as in “Whose coat is this?” Nobody is asking about an owner here; you can say “Who is coming”.",
        },
      }),
    ],
  },
  5: {
    skillId: "english.homophones-advice-to-guessed",
    ask: "Which spelling fits the sentence?",
    hint: "These words sound alike. Think about what the sentence means.",
    questions: [
      ...buildSoundAlikeQuestions(["advice", "advise"], {
        advice: {
          sentence: "Mum gave me good ___ about school.",
          whyRight:
            "Advice is a noun meaning helpful suggestions about what to do. “Good” describes it, which shows that a noun is needed.",
          whyNot:
            "Advise, with an s, is the verb: it means to give someone suggestions. Mum can advise you, but what she gives you is spelt with a c, like “ice”.",
        },
        advise: {
          sentence: "I ___ you to wear a warm coat.",
          whyRight:
            "Advise is a verb meaning to suggest what someone should do. It follows “I” and tells us what the speaker is doing.",
          whyNot:
            "Advice, with a c, is the noun for the suggestions themselves. You can give or take advice, but you can't say “I advice you”.",
        },
      }),
      ...buildSoundAlikeQuestions(["aloud", "allowed"], {
        aloud: {
          sentence: "Please read the poem ___.",
          whyRight:
            "Aloud means in a voice that others can hear. You can see the word “loud” inside it, which is a helpful reminder.",
          whyNot:
            "Allowed means given permission, as in “we are allowed to play”. It would not tell you how to read a poem.",
        },
        allowed: {
          sentence: "Dogs are not ___ in the shop.",
          whyRight:
            "Allowed means given permission. The sentence explains a rule: the shop does not let dogs come in.",
          whyNot:
            "Aloud means in a voice that people can hear. The dogs may well be loud, but this sentence is about permission, not sound.",
        },
      }),
      ...buildSoundAlikeQuestions(["altar", "alter"], {
        altar: {
          sentence: "Candles stood on the church ___.",
          whyRight:
            "An altar is the special table used for ceremonies in a church. Candles are often placed on it.",
          whyNot:
            "To alter something is to change it. It is a verb, so it can't name an object for candles to stand on.",
        },
        alter: {
          sentence: "The tailor will ___ my trousers.",
          whyRight:
            "To alter means to change something. A tailor might shorten trousers or take in the waist so that they fit.",
          whyNot:
            "An altar is the special table in a church. The word “will” needs a verb after it, and altar is a noun.",
        },
      }),
      ...buildSoundAlikeQuestions(["cereal", "serial"], {
        cereal: {
          sentence: "I eat ___ with milk for breakfast.",
          whyRight:
            "Cereal is a breakfast food made from grains such as wheat, oats or rice.",
          whyNot:
            "A serial is a story told in several parts, such as a television drama. You could watch one at breakfast, but you couldn't eat it with milk.",
        },
        serial: {
          sentence: "We watched a TV ___ about spies.",
          whyRight:
            "A serial is a story told in several parts, or episodes. It is related to the word “series”, which also begins with “ser”.",
          whyNot:
            "Cereal is a breakfast food made from grain. You might eat it while watching television, but it can't be a story about spies.",
        },
      }),
      ...buildSoundAlikeQuestions(["compliment", "complement"], {
        compliment: {
          sentence: "She paid me a kind ___ on my hair.",
          whyRight:
            "A compliment is a kind remark that praises someone. She said something nice about the speaker's hair.",
          whyNot:
            "A complement completes something or goes well with it. It shares its first six letters with “complete”, but the sentence is about praise.",
        },
        complement: {
          sentence: "The red scarf will ___ your coat.",
          whyRight:
            "To complement something is to go well with it and make it look complete. The scarf will suit the coat.",
          whyNot:
            "To compliment means to say something kind about someone. A scarf can look good with a coat, but it can't speak to praise it.",
        },
      }),
      ...buildSoundAlikeQuestions(["descent", "dissent"], {
        descent: {
          sentence: "The plane began its ___ to land.",
          whyRight:
            "A descent is a journey downwards. It comes from the verb “descend”, which is what a plane does before landing.",
          whyNot:
            "Dissent means disagreeing with an official opinion or rule. A plane coming down to land is moving, not arguing.",
        },
        dissent: {
          sentence: "The crowd shouted in ___ at the unfair rule.",
          whyRight:
            "Dissent means strong disagreement with a rule or opinion. The crowd shouted because they thought the rule was unfair.",
          whyNot:
            "A descent is a movement downwards, as when a plane comes in to land. Nothing is going down here; the people are objecting.",
        },
      }),
      ...buildSoundAlikeQuestions(["desert", "dessert"], {
        desert: {
          sentence: "Camels can live in the hot ___.",
          whyRight:
            "A desert is a very dry place where little rain falls and few plants grow. Camels are well suited to life there.",
          whyNot:
            "Dessert, with a double s, is the sweet course after a meal. Camels live in the dry place with a single s, not in a pudding!",
        },
        dessert: {
          sentence: "We had ice cream for ___.",
          whyRight:
            "Dessert is the sweet course at the end of a meal. One way to remember the double s is “sweet stuff”.",
          whyNot:
            "A desert, with a single s, is a dry place with very little rain. It would be far too hot for ice cream!",
        },
      }),
      ...buildSoundAlikeQuestions(["draft", "draught"], {
        draft: {
          sentence: "Write a ___ of your story first.",
          whyRight:
            "A draft is an early version of a piece of writing. You write it first, then improve it.",
          whyNot:
            "A draught is a stream of cold air that gets into a room. You can feel one, but you can't write one.",
        },
        draught: {
          sentence: "A cold ___ blew under the door.",
          whyRight:
            "A draught is a current of cool air that slips through a gap, such as the space under a door. In British English it has this unusual “augh” spelling.",
          whyNot:
            "A draft is a first version of a piece of writing. It might be on a sheet of paper, but it can't blow under a door as cold air.",
        },
      }),
      ...buildSoundAlikeQuestions(["farther", "father"], {
        farther: {
          sentence: "Which town is ___ away, Leeds or York?",
          whyRight:
            "Farther means at a greater distance. The question compares how far away two towns are, and you can see “far” at the start of the word.",
          whyNot:
            "A father is a male parent. Without the first r, the word is about family, so it can't compare two distances.",
        },
        father: {
          sentence: "My ___ cooked us pancakes.",
          whyRight:
            "A father is a male parent. “My” shows that the sentence is about someone in the speaker's family.",
          whyNot:
            "Farther means at a greater distance, as in “farther away”. It compares how far things are, so it can't be the person who is cooking.",
        },
      }),
      ...buildSoundAlikeQuestions(["guessed", "guest"], {
        guessed: {
          sentence: "I ___ the answer to the riddle.",
          whyRight:
            "Guessed is the past tense of guess. The verb “guess” plus the ending -ed shows that the speaker has already had a go.",
          whyNot:
            "A guest is a visitor, or someone staying in a hotel. It is a noun, but this gap needs a verb to say what the speaker did.",
        },
        guest: {
          sentence: "Our ___ stayed for dinner.",
          whyRight:
            "A guest is someone who has been invited to visit. “Our” shows that a noun is needed, and this visitor stayed to eat.",
          whyNot:
            "Guessed is the past tense of guess, as in “I guessed the answer”. It is an action, so it can't be the person who stayed for dinner.",
        },
      }),
    ],
  },
  6: {
    skillId: "english.homophones-heard-to-wary",
    ask: "Which spelling fits the sentence?",
    hint: "These words sound alike. Think about what the sentence means.",
    questions: [
      ...buildSoundAlikeQuestions(["heard", "herd"], {
        heard: {
          sentence: "I ___ a noise in the night.",
          whyRight:
            "Heard is the past tense of the verb “hear”. It keeps the word “ear” inside it, which links it to listening.",
          whyNot:
            "A herd is a large group of animals, such as cows or deer. It is a noun here, whereas the gap needs a past-tense verb to follow “I”.",
        },
        herd: {
          sentence: "A ___ of cows crossed the field.",
          whyRight:
            "A herd is a collective noun: it names a large group of animals that live or feed together, such as cows, deer or elephants.",
          whyNot:
            "Heard is the past tense of “hear”, so it describes noticing a sound. The article “A” and the phrase “of cows” show that a noun is needed.",
        },
      }),
      ...buildSoundAlikeQuestions(["led", "lead"], {
        led: {
          sentence: "The guide ___ us up the mountain.",
          whyRight:
            "Led is the past tense of the verb “lead”, which means to guide or go in front. The guide went ahead and we followed.",
          whyNot:
            "Lead sounds the same only when it names the heavy, grey metal. As a verb, lead rhymes with “seed” and is the present tense, so it doesn't fit a guide who has finished the climb.",
        },
        lead: {
          sentence: "Old water pipes were made of ___.",
          whyRight:
            "Lead, when it rhymes with “bed”, is a soft, heavy metal. It was once used for water pipes, until people learned that it is poisonous.",
          whyNot:
            "Led is the past tense of the verb “lead”, meaning guided. Pipes are made of a material, so the gap needs a noun rather than a verb.",
        },
      }),
      ...buildSoundAlikeQuestions(["morning", "mourning"], {
        morning: {
          sentence: "I wake up at seven every ___.",
          whyRight:
            "Morning is the early part of the day, before noon. Seven o'clock is a time when many people wake up.",
          whyNot:
            "Mourning means feeling or showing deep sadness after someone has died. Its extra u changes the meaning completely, and it isn't a time of day.",
        },
        mourning: {
          sentence: "The town was in ___ after the king died.",
          whyRight:
            "Mourning means showing deep sadness because someone has died. The town was grieving for its king.",
          whyNot:
            "Morning is the part of the day before noon. The clue is the king's death: the sentence describes grief, not a time of day.",
        },
      }),
      ...buildSoundAlikeQuestions(["past", "passed"], {
        past: {
          sentence: "We walked ___ the bakery.",
          whyRight:
            "Past is a preposition here, meaning up to and beyond. It shows the direction of the walk in relation to the bakery.",
          whyNot:
            "Passed is the past tense of the verb “pass”. You could say “We passed the bakery”, but this sentence already has its verb, “walked”.",
        },
        passed: {
          sentence: "She ___ her swimming test.",
          whyRight:
            "Passed is the past tense of the verb “pass”. Here it means that she was successful in her test.",
          whyNot:
            "Past can be a noun, an adjective, an adverb or a preposition, but it is never a verb. “She” needs a verb to say what she did.",
        },
      }),
      ...buildSoundAlikeQuestions(["precede", "proceed"], {
        precede: {
          sentence: "A short film will ___ the main film.",
          whyRight:
            "To precede means to come before. The prefix pre- means “before”, so the short film is shown first.",
          whyNot:
            "To proceed means to go forward or carry on, and it can't be followed directly by a noun like this. The short film comes ahead of the main one; it doesn't “carry on” it.",
        },
        proceed: {
          sentence: "Please ___ calmly to the exit.",
          whyRight:
            "To proceed means to go forward. The prefix pro- means “forward”, so people are being asked to move on to the exit.",
          whyNot:
            "To precede means to come before something else. It needs an object, as in “Monday precedes Tuesday”, but here people are simply being told to move.",
        },
      }),
      ...buildSoundAlikeQuestions(["principal", "principle"], {
        principal: {
          sentence: "The ___ of the college gave a speech.",
          whyRight:
            "A principal is the person in charge of a college or school. The word can also be an adjective meaning “main”.",
          whyNot:
            "A principle is a rule or belief that guides how you behave. A belief can't stand up and give a speech; only a person can.",
        },
        principle: {
          sentence: "Fairness is an important ___.",
          whyRight:
            "A principle is a belief or rule that guides behaviour. Fairness is an idea that people try to live by.",
          whyNot:
            "A principal is the head of a school or college, and as an adjective it means “main”. Fairness is an idea, not a person in charge.",
        },
      }),
      ...buildSoundAlikeQuestions(["profit", "prophet"], {
        profit: {
          sentence: "Our cake sale made a ___ of £20.",
          whyRight:
            "A profit is the money left over after you have paid your costs. The sale made £20 more than it cost to run.",
          whyNot:
            "A prophet is a person believed to speak for God or to foretell the future. The clue is the £20: the sentence is about money.",
        },
        prophet: {
          sentence: "The ___ said a great flood would come.",
          whyRight:
            "A prophet is someone believed to bring messages from God or to say what will happen in the future. This one foretold a flood.",
          whyNot:
            "A profit is the money left after costs have been paid. Money can't speak, so it couldn't say that a flood would come.",
        },
      }),
      ...buildSoundAlikeQuestions(["stationary", "stationery"], {
        stationary: {
          sentence: "The car stayed ___ at the red light.",
          whyRight:
            "Stationary is an adjective meaning not moving. The a in its ending can remind you of a “parked car”.",
          whyNot:
            "Stationery, spelt with an e, means writing materials such as pens, paper and envelopes. It is a noun, so it can't describe a car that is standing still.",
        },
        stationery: {
          sentence: "Pens and paper are kinds of ___.",
          whyRight:
            "Stationery is the noun for writing materials. The e in its ending can remind you of “envelope”.",
          whyNot:
            "Stationary, spelt with an a, is an adjective meaning not moving. Pens and paper may well lie still, but “kinds of” must be followed by a noun.",
        },
      }),
      ...buildSoundAlikeQuestions(["steal", "steel"], {
        steal: {
          sentence: "The fox tried to ___ the eggs.",
          whyRight:
            "To steal means to take something that doesn't belong to you. After “tried to”, the sentence needs a verb.",
          whyNot:
            "Steel is a strong metal made mostly from iron. It is usually a noun, and it has nothing to do with a fox taking eggs.",
        },
        steel: {
          sentence: "The bridge is made of strong ___.",
          whyRight:
            "Steel is a tough metal made mostly from iron with a little carbon. Its strength makes it ideal for bridges.",
          whyNot:
            "To steal means to take something without permission. A bridge must be made of a material, so a verb about theft makes no sense here.",
        },
      }),
      ...buildSoundAlikeQuestions(["wary", "weary"], {
        wary: {
          sentence: "The deer stayed ___, ready to run at any sound.",
          whyRight:
            "Wary means cautious and alert to danger. The clue is “ready to run at any sound”: the deer is on its guard.",
          whyNot:
            "Weary means very tired. A tired deer might be resting, but this one is tense and watchful, so the meanings don't match.",
        },
        weary: {
          sentence: "After the long hike we were ___ and sleepy.",
          whyRight:
            "Weary means very tired. The long hike and the word “sleepy” both point to people who have used up their energy.",
          whyNot:
            "Wary means cautious and on the lookout for danger. Nothing in the sentence is threatening; the walkers are simply worn out.",
        },
      }),
    ],
  },
};
