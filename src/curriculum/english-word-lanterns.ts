import type { AnswerExplanation } from "./answer-explanations.js";
import {
  buildWordLinkQuestion,
  type EnglishGameContent,
  type EnglishQuestion,
  type WordLink,
} from "./english-questions.js";

interface RhymeFamily {
  ending: string;
  words: string[];
}

const rhymeFamilies: RhymeFamily[] = [
  { ending: "at", words: ["cat", "hat", "mat", "bat"] },
  { ending: "og", words: ["dog", "log", "frog", "fog"] },
  { ending: "en", words: ["pen", "hen", "ten", "men"] },
  { ending: "ug", words: ["bug", "rug", "mug", "jug"] },
  { ending: "ig", words: ["pig", "wig", "dig", "big"] },
  { ending: "op", words: ["top", "hop", "mop", "shop"] },
  { ending: "in", words: ["pin", "bin", "tin", "fin"] },
  { ending: "ed", words: ["bed", "red", "fed", "shed"] },
  { ending: "un", words: ["sun", "bun", "run", "fun"] },
  { ending: "ake", words: ["cake", "lake", "snake", "bake"] },
  { ending: "ing", words: ["king", "ring", "sing", "wing"] },
  { ending: "ell", words: ["bell", "shell", "well", "smell"] },
  { ending: "ain", words: ["rain", "train", "chain", "brain"] },
  { ending: "oat", words: ["boat", "coat", "goat", "float"] },
];

const buildRhymeQuestions = (): EnglishQuestion[] =>
  rhymeFamilies.flatMap((family) => {
    const { ending, words } = family;
    const slips = rhymeFamilies
      .filter((otherFamily) => otherFamily !== family)
      .flatMap((otherFamily) => otherFamily.words);
    return words.map((word, index) => {
      const answer = words[(index + 1) % words.length];
      return buildWordLinkQuestion(word, "rhymes-with", answer, slips, {
        whyRight: `Say ${word} and ${answer}. They both end with the sound ${ending}, so they rhyme.`,
        whyNot: `Rhyming words sound the same at the end. The other words do not end with the sound ${ending}, like ${word} does.`,
      });
    });
  });

type WordLinkRow = [
  word: string,
  answer: string,
  slips: string[],
  explanation: AnswerExplanation,
];

const buildWordLinkQuestions = (
  link: WordLink,
  rows: readonly WordLinkRow[],
): EnglishQuestion[] =>
  rows.map(([word, answer, slips, explanation]) =>
    buildWordLinkQuestion(word, link, answer, slips, explanation),
  );

const differentlySpeltRhymes: WordLinkRow[] = [
  [
    "rain",
    "plane",
    ["rail", "ran", "plan"],
    {
      whyRight:
        "Say rain and plane slowly. They both end with the sound you hear in main. That sound can be spelt ain or ane.",
      whyNot:
        "Rail starts like rain but ends with an l sound. Ran and plan end in n, but their a sound is short, not long.",
    },
  ],
  [
    "night",
    "kite",
    ["knit", "nice", "net"],
    {
      whyRight:
        "Night and kite both end with the sound you hear in bite. The letters ight and ite can make the same sound.",
      whyNot:
        "Knit has a short i sound, and net has a short e sound. Nice has the long i sound, but it ends with an s sound, not a t.",
    },
  ],
  [
    "boat",
    "note",
    ["bat", "nut", "book"],
    {
      whyRight:
        "Boat and note both end with the sound oat. The letters oa and the letters o and e can both spell the long o sound.",
      whyNot:
        "Bat has a short a sound and nut has a short u sound. Book starts like boat, but it ends with a k sound.",
    },
  ],
  [
    "blue",
    "shoe",
    ["blow", "show", "bell"],
    {
      whyRight:
        "Blue and shoe both end with a long oo sound, like moo. It is spelt ue in blue and oe in shoe.",
      whyNot:
        "Blow and show look close, but they both end with a long o sound, like go. Bell starts like blue, but it ends with an l sound.",
    },
  ],
  [
    "tree",
    "sea",
    ["try", "set", "tray"],
    {
      whyRight:
        "Tree and sea both end with a long e sound, like me. It is spelt ee in tree and ea in sea.",
      whyNot:
        "Try ends with a long i sound, like my. Tray ends with a long a sound, like day. Set ends with a t sound.",
    },
  ],
  [
    "cake",
    "break",
    ["cap", "back", "bark"],
    {
      whyRight:
        "Cake and break both end with the sound ake. In break, the letters ea make a long a sound.",
      whyNot:
        "Cap ends with a p sound. Back ends in a k sound, but its a is short. In bark, the ar sounds like the end of car.",
    },
  ],
  [
    "bear",
    "chair",
    ["beard", "chain", "bean"],
    {
      whyRight:
        "Bear and chair both end with the sound you hear in air. It is spelt ear in bear and air in chair.",
      whyNot:
        "Beard looks like bear, but it has a different middle sound and ends in d. Chain and bean both end with an n sound.",
    },
  ],
  [
    "light",
    "white",
    ["lit", "wit", "lift"],
    {
      whyRight:
        "Light and white both end with the sound you hear in bite. The gh in light is silent, so we don't hear it.",
      whyNot:
        "Lit and wit end in t, but their i sound is short. Lift has a short i too, and an f sound before the t.",
    },
  ],
  [
    "snow",
    "go",
    ["now", "snug", "gate"],
    {
      whyRight:
        "Snow and go both end with a long o sound. It is spelt ow in snow and just o in go.",
      whyNot:
        "Now looks like snow, but it ends with the sound in cow. Snug ends with a g sound, and gate ends with a t sound.",
    },
  ],
  [
    "moon",
    "tune",
    ["moan", "ton", "mean"],
    {
      whyRight:
        "Moon and tune both end with a long oo sound and then n. It is spelt oo in moon, and u with an e at the end in tune.",
      whyNot:
        "Moan, ton and mean all end with n, but the vowel sound changes. Moan has a long o, ton sounds like sun, and mean has a long e.",
    },
  ],
  [
    "day",
    "weigh",
    ["dye", "wait", "dog"],
    {
      whyRight:
        "Day and weigh both end with a long a sound. It is spelt ay in day and eigh in weigh. The gh is silent.",
      whyNot:
        "Dye ends with a long i sound, like my. Wait has the long a sound, but then we hear a t. Dog ends with a g sound.",
    },
  ],
  [
    "coat",
    "wrote",
    ["cot", "rot", "cut"],
    {
      whyRight:
        "Coat and wrote both end with the sound oat. It is spelt oat in coat and ote in wrote.",
      whyNot:
        "Cot and rot end in t, but their o sound is short. Cut starts and ends like coat, but it has a short u sound.",
    },
  ],
  [
    "feet",
    "heat",
    ["fit", "hat", "hut"],
    {
      whyRight:
        "Feet and heat both end with the sound eet. The long e sound is spelt ee in feet and ea in heat.",
      whyNot:
        "Fit, hat and hut all end in t, but their middle sounds are short. Feet needs a long e sound in the middle.",
    },
  ],
  [
    "door",
    "four",
    ["dear", "fur", "deer"],
    {
      whyRight:
        "Door and four both end with the sound or. It is spelt oor in door and our in four.",
      whyNot:
        "Dear and deer both sound like the end of ear. Fur ends like her. None of them has the or sound at the end.",
    },
  ],
  [
    "fair",
    "pear",
    ["fire", "peer", "far"],
    {
      whyRight:
        "Fair and pear both end with the sound air. It is spelt air in fair and ear in pear.",
      whyNot:
        "Fire has a long i sound. Peer sounds like the end of ear, and far sounds like car. None of them ends with air.",
    },
  ],
  [
    "bird",
    "word",
    ["bard", "wood", "bud"],
    {
      whyRight:
        "Bird and word both end with the sound you hear in heard. It is spelt ird in bird and ord in word.",
      whyNot:
        "Bard has the ar sound from car. Wood has a short oo sound, and bud has a short u sound. They end in d, but the middle is different.",
    },
  ],
  [
    "hole",
    "bowl",
    ["hall", "howl", "ball"],
    {
      whyRight:
        "Hole and bowl both end with the sound ole. It is spelt ole in hole and owl in bowl.",
      whyNot:
        "Hall and ball rhyme with each other, but they have the or sound in the middle. Howl has the sound from cow.",
    },
  ],
  [
    "phone",
    "groan",
    ["fun", "grin", "gone"],
    {
      whyRight:
        "Phone and groan both end with a long o sound and then n. It is spelt one in phone and oan in groan.",
      whyNot:
        "Fun, grin and gone all end in n, but their vowel sounds are short. Gone looks like phone, but it has a short o sound.",
    },
  ],
  [
    "cry",
    "pie",
    ["cow", "pit", "play"],
    {
      whyRight:
        "Cry and pie both end with a long i sound. It is spelt y in cry and ie in pie.",
      whyNot:
        "Cow ends with the sound in now. Play ends with a long a sound. Pit has a short i sound and ends with a t.",
    },
  ],
];

const wordFamilies: WordLinkRow[] = [
  [
    "help",
    "helpful",
    ["hello", "helmet", "yelp"],
    {
      whyRight:
        "Helpful is made from help and the suffix ful. A helpful person gives lots of help, so the meanings are linked as well.",
      whyNot:
        "Hello and helmet start with the same letters as help, and yelp ends like it. None of them is built from help, and their meanings have nothing to do with helping.",
    },
  ],
  [
    "solve",
    "solution",
    ["solid", "salute", "sole"],
    {
      whyRight:
        "Solve and solution are in one family. When you solve a problem, you find its solution. The spelling changes from solv to solu, but the meaning stays linked.",
      whyNot:
        "Solid and sole start with the same letters, but solid means firm and a sole is the bottom of a shoe. A salute is a kind of greeting. None is about finding an answer.",
    },
  ],
  [
    "teach",
    "teacher",
    ["peach", "beach", "team"],
    {
      whyRight:
        "Teacher is made from the root word teach and the suffix er. The suffix er can mean a person who does something, so a teacher is a person who teaches.",
      whyNot:
        "Peach and beach only rhyme with teach. A team is a group of people who work or play together. None of them is built from the word teach.",
    },
  ],
  [
    "play",
    "playful",
    ["plate", "plan", "clay"],
    {
      whyRight:
        "Playful is made from the root word play and the suffix ful. A playful puppy loves to play, so the meanings are linked too.",
      whyNot:
        "Plate and plan start like play, but a plate holds food and a plan is an idea for later. Clay only rhymes with play. None of them is about playing.",
    },
  ],
  [
    "kind",
    "kindness",
    ["kite", "find", "kitten"],
    {
      whyRight:
        "Kindness is made from the root word kind and the suffix ness. The suffix turns it into a noun, the name for being kind.",
      whyNot:
        "Kite and kitten share the first letters of kind, and find rhymes with it. A toy, a baby cat and looking for something have no link to being kind.",
    },
  ],
  [
    "friend",
    "friendship",
    ["fridge", "fried", "frond"],
    {
      whyRight:
        "Friendship is made from the root word friend and the suffix ship. It is the name for what two friends share.",
      whyNot:
        "Fridge, fried and frond all start with fr, like friend. A fridge keeps food cold, fried food is cooked in oil and a frond is a leaf, so they are not about friends.",
    },
  ],
  [
    "happy",
    "happiness",
    ["hippo", "nappy", "harp"],
    {
      whyRight:
        "Happiness is made from happy and the suffix ness. The y changes to i, but the root word is still happy.",
      whyNot:
        "Hippo and harp only share a few letters with happy, and nappy just rhymes with it. An animal, a musical instrument and a baby's nappy are not linked to being happy.",
    },
  ],
  [
    "care",
    "careful",
    ["car", "carrot", "scare"],
    {
      whyRight:
        "Careful is made from the root word care and the suffix ful. When you are careful, you take care.",
      whyNot:
        "Car and carrot begin with the same letters, but they are a vehicle and a vegetable. Scare has care hidden inside it, but it means to frighten, so it is not from that root.",
    },
  ],
  [
    "sign",
    "signal",
    ["sing", "sight", "sigh"],
    {
      whyRight:
        "Signal is built from the root word sign. Both are ways of giving a message without speaking. We say the g in signal, even though it is silent in sign.",
      whyNot:
        "Sing uses the same letters as sign in a different order. Sight is about seeing, and a sigh is a long breath out. None of them is about giving a message.",
    },
  ],
  [
    "child",
    "childhood",
    ["chill", "chilli", "mild"],
    {
      whyRight:
        "Childhood is made from the root word child and the suffix hood. It means the time when you are a child.",
      whyNot:
        "Chill and chilli share the first letters of child, but one means to cool down and the other is a spicy pepper. Mild means gentle, so it isn't linked to children either.",
    },
  ],
  [
    "paint",
    "painter",
    ["pain", "point", "saint"],
    {
      whyRight:
        "Painter is made from the root word paint and the suffix er. A painter is a person who paints.",
      whyNot:
        "Pain and point look a little like paint, but pain is hurting and a point is a sharp end. Saint rhymes with paint, but it means a very holy person.",
    },
  ],
  [
    "move",
    "movement",
    ["mouse", "cove", "mole"],
    {
      whyRight:
        "Movement is made from the root word move and the suffix ment. The suffix turns the verb into a noun, so movement is the act of moving.",
      whyNot:
        "Mouse and mole start with the same letters as move, but they are animals. Cove looks similar at the end, but it is a small bay by the sea.",
    },
  ],
  [
    "dark",
    "darkness",
    ["dart", "bark", "dare"],
    {
      whyRight:
        "Darkness is made from the root word dark and the suffix ness. It is the noun for when it is dark.",
      whyNot:
        "Dart and dare begin with dar, but a dart is a small pointed arrow and to dare is to be brave enough. Bark rhymes with dark, but it is the sound a dog makes.",
    },
  ],
  [
    "write",
    "writer",
    ["white", "wrist", "kite"],
    {
      whyRight:
        "Writer is made from the root word write and the suffix er. We drop one e, and the word means a person who writes.",
      whyNot:
        "White and kite rhyme with write, but they are a colour and a toy. Wrist starts with the same silent w, but it is part of your arm. None is about writing.",
    },
  ],
  [
    "sleep",
    "sleepy",
    ["sheep", "slip", "steep"],
    {
      whyRight:
        "Sleepy is made from the root word sleep and the suffix y. You feel sleepy when you are ready to sleep.",
      whyNot:
        "Sheep and steep rhyme with sleep, but one is an animal and the other describes a hill. To slip is to slide by accident, so it isn't linked to sleep.",
    },
  ],
  [
    "build",
    "builder",
    ["guild", "bold", "bull"],
    {
      whyRight:
        "Builder is made from the root word build and the suffix er. A builder is a person who builds things.",
      whyNot:
        "Guild rhymes with build, but it is a group of people with the same job. Bold means brave, and a bull is an animal. None of them is about building.",
    },
  ],
  [
    "rain",
    "rainy",
    ["train", "brain", "rail"],
    {
      whyRight:
        "Rainy is made from the root word rain and the suffix y. A rainy day is a day with lots of rain.",
      whyNot:
        "Train and brain have the letters of rain inside them, but they are a vehicle and part of your body. A rail is a bar or a train track, so it isn't about rain.",
    },
  ],
];

const nounSynonyms: WordLinkRow[] = [
  [
    "house",
    "home",
    ["horse", "mouse", "hose"],
    {
      whyRight:
        "House and home are synonyms, which means they have nearly the same meaning. Both can name the place where someone lives.",
      whyNot:
        "Horse, mouse and hose only look or sound like house. A horse and a mouse are animals, and a hose is a pipe that carries water.",
    },
  ],
  [
    "boy",
    "lad",
    ["toy", "girl", "bag"],
    {
      whyRight:
        "Lad is an informal noun for a boy or young man, so the two words are synonyms.",
      whyNot:
        "Toy rhymes with boy, but it is something to play with. Girl is a word for a female child, so it doesn't mean the same as boy. A bag is for carrying things.",
    },
  ],
  [
    "present",
    "gift",
    ["past", "party", "card"],
    {
      whyRight:
        "A present and a gift are both things you give to someone, perhaps on a birthday. The nouns can swap places in a sentence, so they are synonyms.",
      whyNot:
        "Past is linked to a different meaning of present, the time now, and it means the time before. You may get presents and a card at a party, but neither word means a present.",
    },
  ],
  [
    "road",
    "street",
    ["river", "rock", "roof"],
    {
      whyRight:
        "A road and a street are both hard routes that vehicles travel along, so these nouns are synonyms. A street usually has buildings beside it.",
      whyNot:
        "River, rock and roof all start with r like road. A river is flowing water, a rock is a large stone and a roof is the top of a building.",
    },
  ],
  [
    "shop",
    "store",
    ["ship", "stone", "shoe"],
    {
      whyRight:
        "A shop and a store are both places where you can buy things. The nouns have the same meaning, so they are synonyms.",
      whyNot:
        "Ship and shoe look a little like shop, but they are a large boat and something for your foot. Stone looks like store, but it is a piece of rock.",
    },
  ],
  [
    "child",
    "youngster",
    ["chain", "grown-up", "teacher"],
    {
      whyRight:
        "A youngster is a young person, so it is a synonym for child. The word young inside it is a useful clue.",
      whyNot:
        "Chain only starts like child, and it is a row of joined metal rings. A grown-up is the opposite of a child, and a teacher is a person who helps children to learn.",
    },
  ],
  [
    "rubbish",
    "litter",
    ["rabbit", "ladder", "letter"],
    {
      whyRight:
        "Rubbish and litter both name things that people have thrown away. Litter is used most for rubbish dropped on the ground outside.",
      whyNot:
        "Rabbit looks a bit like rubbish, but it is an animal. Ladder and letter look or sound like litter, but you climb a ladder and send a letter.",
    },
  ],
  [
    "trip",
    "journey",
    ["trap", "jelly", "tripod"],
    {
      whyRight:
        "A trip and a journey both mean travelling from one place to another, so the nouns are synonyms.",
      whyNot:
        "Trap and tripod share letters with trip, but a trap catches things and a tripod is a stand with three legs. Jelly starts like journey, but it is a wobbly food.",
    },
  ],
  [
    "noise",
    "racket",
    ["nose", "rocket", "noon"],
    {
      whyRight:
        "A racket can mean a loud, unpleasant noise, as well as the bat used in tennis. In its noise meaning, it is a synonym.",
      whyNot:
        "Nose and noon look a little like noise, but they are part of your face and the middle of the day. Rocket looks like racket, but it is a spacecraft or a firework.",
    },
  ],
  [
    "friend",
    "pal",
    ["enemy", "pan", "pale"],
    {
      whyRight:
        "Pal is an informal noun for a friend, so the two words are synonyms. You might say, my pal and I played football.",
      whyNot:
        "An enemy is the opposite of a friend. Pan and pale look like pal, but a pan is used for cooking and pale describes a light colour.",
    },
  ],
  [
    "prize",
    "award",
    ["price", "prism", "sword"],
    {
      whyRight:
        "A prize and an award are both given to someone who has done well, so these nouns are synonyms.",
      whyNot:
        "Price sounds close to prize, but it is what something costs. A prism is a solid shape, and a sword is a weapon that only looks similar to award.",
    },
  ],
  [
    "dog",
    "hound",
    ["dot", "round", "hand"],
    {
      whyRight:
        "A hound is a dog, often one used for hunting or following a scent. That makes it a close synonym for dog.",
      whyNot:
        "Dot starts like dog, but it is a small round mark. Round and hand share letters with hound, but round describes a shape and a hand is part of your body.",
    },
  ],
  [
    "sea",
    "ocean",
    ["seat", "open", "oven"],
    {
      whyRight:
        "The sea and the ocean both name the huge areas of salt water that cover much of the Earth. The nouns are synonyms, though an ocean is usually larger.",
      whyNot:
        "A seat is for sitting on, and it only starts like sea. Open and oven share letters with ocean, but open means not shut and an oven is for baking.",
    },
  ],
  [
    "picture",
    "image",
    ["pitcher", "pirate", "igloo"],
    {
      whyRight:
        "An image is a picture of something, such as a drawing or a photograph, so the two nouns are synonyms.",
      whyNot:
        "A pitcher is a large jug, and it only sounds like picture. A pirate is a robber at sea, and an igloo is a house built from snow.",
    },
  ],
  [
    "story",
    "tale",
    ["storm", "tail", "table"],
    {
      whyRight:
        "A tale is a story, as in fairy tale, so the two nouns are synonyms.",
      whyNot:
        "Tail sounds exactly like tale, but it is part of an animal. Storm looks like story, but it is wild weather. A table is a piece of furniture.",
    },
  ],
  [
    "fear",
    "fright",
    ["feather", "flight", "bright"],
    {
      whyRight:
        "Fright is a sudden feeling of fear, so the two nouns are synonyms. The words frighten and frightened come from it.",
      whyNot:
        "A feather comes from a bird, and it only starts like fear. Flight means flying, and bright means full of light. They look like fright but have no link to being afraid.",
    },
  ],
  [
    "start",
    "beginning",
    ["star", "ending", "bagging"],
    {
      whyRight:
        "The start and the beginning of something are both its first part, so these nouns are synonyms.",
      whyNot:
        "A star shines in the sky, and it only looks like start. The ending is the last part, so it is the opposite. Bagging means putting things into bags.",
    },
  ],
];

const sharedRoots: WordLinkRow[] = [
  [
    "telephone",
    "television",
    ["telling", "tea", "elephant"],
    {
      whyRight:
        "Both words contain the Greek root tele, which means far away. A telephone carries sound from far away, and a television brings pictures from far away.",
      whyNot:
        "Telling begins with tel, but it comes from tell, an English word. Tea is a drink from a leaf, and elephant only shares some letters. None of them carries the idea of far away.",
    },
  ],
  [
    "microscope",
    "microphone",
    ["mirror", "mice", "scooter"],
    {
      whyRight:
        "Both words begin with the Greek root micro, meaning small. A microscope lets us see tiny things, and a microphone picks up small sounds so they can be made louder.",
      whyNot:
        "Mirror and mice start with mi, but not with the whole root micro. Scooter shares only the letters sco with microscope. None of them contains a part that means small.",
    },
  ],
  [
    "aquarium",
    "aquatic",
    ["acrobat", "quarry", "area"],
    {
      whyRight:
        "Both words contain the Latin root aqua, meaning water. An aquarium holds fish in water, and aquatic animals live in water.",
      whyNot:
        "Acrobat starts with a similar sound, but it isn't spelt with aqua. Quarry and area share a few letters with aquarium, but a quarry is dug for stone and an area is a space.",
    },
  ],
  [
    "bicycle",
    "biplane",
    ["bison", "bingo", "bird"],
    {
      whyRight:
        "Both words begin with bi, a Latin prefix meaning two. A bicycle has two wheels, and a biplane has two pairs of wings, one above the other.",
      whyNot:
        "Bison, bingo and bird all start with the letters bi, but there it isn't a separate part meaning two. A bison is an animal, bingo is a game, and a bird is simply a bird.",
    },
  ],
  [
    "autograph",
    "automatic",
    ["author", "autumn", "octopus"],
    {
      whyRight:
        "Both words begin with the Greek root auto, meaning self. An autograph is a name written by the person themselves, and an automatic machine works by itself.",
      whyNot:
        "Author and autumn start with aut, but they come from other roots and don't mean self. Octopus comes from the Greek for eight feet. The whole root auto has to be there, with its meaning.",
    },
  ],
  [
    "transport",
    "transfer",
    ["train", "trumpet", "tangle"],
    {
      whyRight:
        "Both words begin with the Latin prefix trans, meaning across. To transport is to carry something across from one place to another, and to transfer is to move it across.",
      whyNot:
        "Train, trumpet and tangle share a few letters with transport, but none has the whole prefix trans. A vehicle, an instrument and a knotty mess don't carry the meaning across.",
    },
  ],
  [
    "submarine",
    "subway",
    ["sugar", "summer", "sunflower"],
    {
      whyRight:
        "Both words begin with the Latin prefix sub, meaning under. A submarine travels under the sea, and a subway goes under a road or a city.",
      whyNot:
        "Sugar, summer and sunflower all start with su, but the prefix needs its b as well. A sweet food, a season and a plant have no meaning of under.",
    },
  ],
  [
    "octopus",
    "octagon",
    ["ostrich", "oval", "pocket"],
    {
      whyRight:
        "Both words contain the Greek root octo or octa, meaning eight. An octopus has eight arms, and an octagon has eight sides.",
      whyNot:
        "Ostrich and oval start with o, but not with oct. Pocket has the letters ock in the middle, which isn't the same root. None of them has anything to do with the number eight.",
    },
  ],
  [
    "photograph",
    "paragraph",
    ["paradise", "giraffe", "phone"],
    {
      whyRight:
        "Both words end with the Greek root graph, meaning writing or drawing. Photograph means drawing with light, and a paragraph is a section of writing.",
      whyNot:
        "Paradise starts like paragraph and giraffe has a similar sound to graph, but neither contains the root. Phone begins with ph, but it comes from the Greek for sound, not light or writing.",
    },
  ],
  [
    "triangle",
    "tricycle",
    ["trick", "tree", "angel"],
    {
      whyRight:
        "Both words begin with tri, which means three. A triangle has three angles, and a tricycle has three wheels.",
      whyNot:
        "Trick starts with the letters tri, but it isn't a prefix there and has no meaning of three. Tree sounds a little like three, and angel looks like angle, but neither shares a root with triangle.",
    },
  ],
  [
    "centimetre",
    "century",
    ["cinema", "entrance", "metal"],
    {
      whyRight:
        "Both words contain the Latin root cent, meaning a hundred. There are a hundred centimetres in a metre and a hundred years in a century.",
      whyNot:
        "Cinema sounds the same at the start, but it comes from a Greek word for movement. Entrance is about going in, and metal only looks like metre. None of them is linked to a hundred.",
    },
  ],
  [
    "thermometer",
    "thermal",
    ["theatre", "thunder", "mother"],
    {
      whyRight:
        "Both words contain the Greek root therm, meaning heat. A thermometer measures how hot something is, and thermal clothes keep heat in.",
      whyNot:
        "Theatre, thunder and mother all contain the letters th, but none has the whole root therm. They are a place for plays, a sound in a storm and a parent, not words about heat.",
    },
  ],
  [
    "export",
    "import",
    ["expert", "imp", "pottery"],
    {
      whyRight:
        "Both words contain the Latin root port, meaning carry. To export is to carry goods out of a country, and to import is to carry them in.",
      whyNot:
        "Expert starts with exp, but it ends in pert, not port. Imp is only the first part of import, and it means a mischievous creature. Pottery starts with pot, so it is about clay, not carrying.",
    },
  ],
  [
    "manuscript",
    "manual",
    ["mansion", "mango", "scrap"],
    {
      whyRight:
        "Both words contain the Latin root manu, meaning hand. A manuscript was first a book written by hand, and manual work is done with your hands.",
      whyNot:
        "Mansion and mango start with man, but they are a large house and a fruit, with no link to hands. Scrap looks a bit like script, but it means a small piece.",
    },
  ],
  [
    "biology",
    "geology",
    ["biscuit", "jelly", "gem"],
    {
      whyRight:
        "Both words end with ology, from Greek, meaning the study of something. Biology is the study of living things, and geology is the study of the Earth and its rocks.",
      whyNot:
        "Biscuit starts with bi, but it isn't built from bio, meaning life. Jelly and gem only sound like the start of geology. None of them ends with the root for a study.",
    },
  ],
  [
    "audience",
    "audible",
    ["auntie", "daisy", "dancer"],
    {
      whyRight:
        "Both words contain the Latin root aud, meaning hear. An audience listens to a show, and an audible sound is one you can hear.",
      whyNot:
        "Auntie starts with au but is missing the d, so it isn't the root. Daisy and dancer share a few letters with audience, but a flower and a performer aren't words about hearing.",
    },
  ],
  [
    "visible",
    "vision",
    ["village", "vinegar", "vest"],
    {
      whyRight:
        "Both words contain the Latin root vis, meaning see. Something visible can be seen, and your vision is your sight.",
      whyNot:
        "Village, vinegar and vest all start with v, but none has the root vis. A small town, a sour liquid and a piece of clothing are not words about seeing.",
    },
  ],
  [
    "spectator",
    "inspector",
    ["spaghetti", "sector", "speck"],
    {
      whyRight:
        "Both words contain the Latin root spect, meaning look. A spectator looks at a match or a show, and an inspector looks closely to check things.",
      whyNot:
        "Spaghetti starts with sp and speck starts with spec, but neither has the whole root spect. Sector looks like the end of inspector, but it means a part of something.",
    },
  ],
  [
    "portable",
    "porter",
    ["pork", "party", "potato"],
    {
      whyRight:
        "Both words contain the Latin root port, meaning carry. Something portable is easy to carry, and a porter's job is to carry luggage.",
      whyNot:
        "Pork starts with por, but it has a k where the root needs a t. Party and potato share other letters with portable, but none of these words means carrying.",
    },
  ],
];

const formalWords: WordLinkRow[] = [
  [
    "find out",
    "discover",
    ["dismiss", "wander", "forget"],
    {
      whyRight:
        "Discover means to find something out, and it suits formal writing. Phrasal verbs such as find out are often replaced by a single, more formal verb.",
      whyNot:
        "Dismiss means to send away or reject an idea, and wander means to walk with no fixed aim. Forget is close to the opposite, because it means to lose knowledge you once had.",
    },
  ],
  [
    "ask for",
    "request",
    ["reject", "return", "receive"],
    {
      whyRight:
        "Request means to ask for something politely or officially. One precise verb replaces the everyday phrase ask for.",
      whyNot:
        "Reject means to refuse something, and return means to give it back or come back. Receive means to be given something, which may happen after a request but isn't the act of asking.",
    },
  ],
  [
    "go in",
    "enter",
    ["exit", "depart", "remain"],
    {
      whyRight:
        "Enter means to go into a place, as on a sign that says Please knock before you enter. It is the formal equivalent of the phrase go in.",
      whyNot:
        "Exit and depart both describe leaving, so they are opposites of going in. Remain means to stay where you are, so there is no movement into a place at all.",
    },
  ],
  [
    "help",
    "assist",
    ["resist", "insist", "prevent"],
    {
      whyRight:
        "Assist means to help, and it is the word you would find in a formal letter or notice. The noun assistance comes from the same verb.",
      whyNot:
        "Resist and insist look similar because they share the ending sist, but resist means to fight against and insist means to demand firmly. Prevent means to stop something happening, not to help it.",
    },
  ],
  [
    "get",
    "obtain",
    ["obey", "contain", "discard"],
    {
      whyRight:
        "Obtain means to get something, often by making an effort, as in obtain permission. It is more formal and more precise than get.",
      whyNot:
        "Obey means to follow an order, and it only looks similar at the start. Contain means to hold inside. Discard means to throw away, which is nearly the opposite of getting something.",
    },
  ],
  [
    "need",
    "require",
    ["reply", "refuse", "retire"],
    {
      whyRight:
        "Require means to need, as in this task requires care. It is common in formal rules and instructions.",
      whyNot:
        "Reply means to answer, refuse means to say no, and retire means to stop working or to withdraw. They share the prefix re with require, but none of them expresses a need.",
    },
  ],
  [
    "try",
    "attempt",
    ["attend", "attach", "abandon"],
    {
      whyRight:
        "Attempt means to try to do something, and it can be a verb or a noun. It sounds more formal than try, as in attempt the final question.",
      whyNot:
        "Attend means to be present at something, and attach means to join one thing to another. Abandon means to give something up, which is what happens when somebody stops trying.",
    },
  ],
  [
    "enough",
    "sufficient",
    ["efficient", "excessive", "scarce"],
    {
      whyRight:
        "Sufficient means as much as is needed, so it is the formal word for enough. You might write that there was sufficient time to finish.",
      whyNot:
        "Efficient sounds similar, but it means working well without waste. Excessive means more than enough, and scarce means less than enough, so both describe the wrong amount.",
    },
  ],
  [
    "buy",
    "purchase",
    ["pursue", "persuade", "dispose"],
    {
      whyRight:
        "Purchase means to buy, and it can also be a noun for the thing bought. Shops use it in formal notices, such as proof of purchase.",
      whyNot:
        "Pursue means to chase, and persuade means to talk someone into something. Dispose, used with of, means to get rid of something, while buying is getting something new.",
    },
  ],
  [
    "tell",
    "inform",
    ["ignore", "conform", "perform"],
    {
      whyRight:
        "Inform means to give someone facts or news, so it is a formal word for tell. The noun information belongs to the same word family.",
      whyNot:
        "Conform and perform share the root form with inform, but conform means to follow the rules and perform means to carry out or act. Ignore means to take no notice, so nothing is told.",
    },
  ],
  [
    "start",
    "commence",
    ["conclude", "commend", "comment"],
    {
      whyRight:
        "Commence means to start, and it is used for formal events, as in the ceremony will commence at noon.",
      whyNot:
        "Conclude means to bring to an end, so it is the opposite. Commend means to praise, and comment means to give an opinion. Both of these look like commence, but neither is about starting.",
    },
  ],
  [
    "end",
    "conclude",
    ["include", "continue", "commence"],
    {
      whyRight:
        "Conclude means to bring something to an end, as in conclude a speech. The final part of a formal essay is called its conclusion for the same reason.",
      whyNot:
        "Include shares the ending clude, but it means to have something as a part. Continue means to carry on, and commence means to begin, so both are contrary to ending.",
    },
  ],
  [
    "show",
    "demonstrate",
    ["conceal", "hesitate", "decorate"],
    {
      whyRight:
        "Demonstrate means to show clearly how something works or that something is true. It is common in formal and scientific writing.",
      whyNot:
        "Conceal means to hide, so it is the opposite of show. Hesitate means to pause before acting, and decorate means to make something look attractive. They share only an ending with demonstrate.",
    },
  ],
  [
    "give",
    "provide",
    ["prevent", "divide", "withhold"],
    {
      whyRight:
        "Provide means to give someone what they need, as in the school will provide lunch. It is more formal than give.",
      whyNot:
        "Withhold means to refuse to give, so it is the opposite. Prevent means to stop something happening, and divide means to split into parts, although both look a little like provide.",
    },
  ],
  [
    "leave",
    "depart",
    ["arrive", "depend", "remain"],
    {
      whyRight:
        "Depart means to leave, especially at the start of a journey. You see it at stations and airports, where departures are listed.",
      whyNot:
        "Arrive means to reach a place, and remain means to stay there, so both contrast with leaving. Depend looks like depart, but it means to rely on someone or something.",
    },
  ],
  [
    "answer",
    "respond",
    ["request", "resign", "enquire"],
    {
      whyRight:
        "Respond means to answer or react to someone, so it is the formal choice. The noun response comes from the same family.",
      whyNot:
        "Request and enquire both mean asking, which comes before an answer. Resign means to give up a job, and it only resembles respond in its first letters.",
    },
  ],
  [
    "think about",
    "consider",
    ["confirm", "conceal", "deny"],
    {
      whyRight:
        "Consider means to think about something carefully, often before deciding. A single formal verb replaces the everyday phrase think about.",
      whyNot:
        "Confirm means to say that something is definitely true, and conceal means to hide it. Deny means to say that something is not true. None of these describes the careful thinking itself.",
    },
  ],
  [
    "about",
    "approximately",
    ["exactly", "apparently", "appropriately"],
    {
      whyRight:
        "Approximately means close to a number or amount but not exact, as in approximately fifty people. Here, about is an adverb with that same meaning.",
      whyNot:
        "Exactly is the opposite, because it leaves no room for estimating. Apparently means as far as one can tell, and appropriately means in a suitable way, although both look like approximately.",
    },
  ],
  [
    "check",
    "verify",
    ["vary", "modify", "ignore"],
    {
      whyRight:
        "Verify means to check that something is true or correct, as in verify the results. It comes from the Latin word for true.",
      whyNot:
        "Vary means to change or be different, and modify means to change something slightly. Ignore means to take no notice, which is the opposite of checking with care.",
    },
  ],
];

export const wordLanterns: EnglishGameContent = {
  1: {
    skillId: "english.rhyming-words",
    ask: "Which word rhymes?",
    hint: "Say both words out loud. Do they end with the same sound?",
    questions: buildRhymeQuestions(),
  },
  2: {
    skillId: "english.rhymes-with-different-spellings",
    ask: "Which word rhymes?",
    hint: "Say them out loud. A rhyme can be spelt with different letters.",
    questions: buildWordLinkQuestions("rhymes-with", differentlySpeltRhymes),
  },
  3: {
    skillId: "english.word-families",
    ask: "Which word is in the same family?",
    hint: "Find the word built from the same root, even if its ending changes.",
    questions: buildWordLinkQuestions("same-family-as", wordFamilies),
  },
  4: {
    skillId: "english.synonym-nouns",
    ask: "Which word means the same?",
    hint: "Try swapping it into a sentence. Does it still mean the same?",
    questions: buildWordLinkQuestions("same-meaning-as", nounSynonyms),
  },
  5: {
    skillId: "english.greek-and-latin-roots",
    ask: "Which word shares the same root?",
    hint: "Find the root part both words share, like tele, micro or aqua.",
    questions: buildWordLinkQuestions("same-root-as", sharedRoots),
  },
  6: {
    skillId: "english.formal-vocabulary",
    ask: "Which is the formal word?",
    hint: "Pick the word you would use in a letter to the head teacher.",
    questions: buildWordLinkQuestions("formal-word-for", formalWords),
  },
};
