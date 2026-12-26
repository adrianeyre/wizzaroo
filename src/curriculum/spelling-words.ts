import type { YearGroup } from "./skills.js";

export const spellingSkillIds = [
  "english.common-exception-words",
  "english.more-common-exception-words",
  "english.word-list-lower-key-stage-2",
  "english.word-list-upper-key-stage-2",
] as const;

export type SpellingSkillId = (typeof spellingSkillIds)[number];

export interface SpellingWord {
  word: string;
  clue: string;
  /** The tricky part of the spelling, in words for the Years that learn it. */
  why: string;
}

export const spellingWordLists: Record<
  SpellingSkillId,
  readonly SpellingWord[]
> = {
  "english.common-exception-words": [
    {
      word: "school",
      clue: "The place where you learn with your teacher",
      why: "The ch makes a k sound here. The oo makes the long sound in moon.",
    },
    {
      word: "friend",
      clue: "Someone you like to play with",
      why: "There is an i before the e, but you can't hear it. Look for end at the end of friend.",
    },
    {
      word: "house",
      clue: "A home that people live in",
      why: "The ou makes the sound in out. There is a quiet e at the end.",
    },
    {
      word: "push",
      clue: "The opposite of pull",
      why: "The u sounds like the oo in book. The sh makes one sound.",
    },
    {
      word: "pull",
      clue: "The opposite of push",
      why: "The u sounds like the oo in book. There are two l's at the end.",
    },
    {
      word: "full",
      clue: "The opposite of empty",
      why: "The u sounds like the oo in book. There are two l's at the end.",
    },
    {
      word: "love",
      clue: "A big, warm feeling for someone you care about",
      why: "The o sounds like the u in cup. The e at the end is quiet.",
    },
    {
      word: "come",
      clue: "The opposite of go: please ___ to my party",
      why: "The o sounds like the u in cup. The e at the end is quiet.",
    },
    {
      word: "one",
      clue: "The number before two",
      why: "It sounds like won, but it starts with o. This is a word to learn by heart.",
    },
    {
      word: "once",
      clue: "One time, as in ___ upon a time",
      why: "It starts with o, just like one. The ce makes the s sound.",
    },
    {
      word: "today",
      clue: "Not yesterday, not tomorrow, but ___",
      why: "It is to and day joined together. The ay makes one long sound.",
    },
    {
      word: "here",
      clue: "In this place: come over ___",
      why: "The letters e, r, e sound like the word ear. You can see here inside there and where.",
    },
    {
      word: "there",
      clue: "The opposite of here",
      why: "Start with here and put a t in front. Here and there are both about places.",
    },
    {
      word: "where",
      clue: "A question word about a place: ___ is my coat?",
      why: "Start with here and put a w in front. Here and where are both about places.",
    },
    {
      word: "said",
      clue: "Yesterday she ___ hello to me.",
      why: "The ai sounds like the e in red. This is a word to learn by heart.",
    },
    {
      word: "says",
      clue: "I say, you say, she ___",
      why: "It is say with an s on the end. The ay sounds like the e in red.",
    },
    {
      word: "was",
      clue: "I ___ happy yesterday.",
      why: "The a sounds like the o in hot. The s sounds like a z.",
    },
    {
      word: "were",
      clue: "We ___ at the park yesterday.",
      why: "The er makes the sound in her. The e at the end is quiet.",
    },
    {
      word: "they",
      clue: "A word for 'those people': ___ are my friends.",
      why: "It starts with the. The ey makes the same sound as the ay in day.",
    },
    {
      word: "some",
      clue: "Not all of them, just ___",
      why: "The o sounds like the u in cup. The e at the end is quiet.",
    },
    {
      word: "ask",
      clue: "To say a question to someone",
      why: "Say it slowly and write each sound: a, s, k.",
    },
    {
      word: "our",
      clue: "Belonging to us: this is ___ class",
      why: "The ou makes the sound in out. Then there is an r at the end.",
    },
    {
      word: "your",
      clue: "Belonging to you: is this ___ bag?",
      why: "Look for you at the start. Then add an r.",
    },
    {
      word: "put",
      clue: "___ your coat on the peg",
      why: "The u sounds like the oo in book.",
    },
    {
      word: "are",
      clue: "We ___ going to the park.",
      why: "It sounds like the name of the letter r. It has a at the start and a quiet e at the end.",
    },
    {
      word: "has",
      clue: "I have a bike and Sam ___ one too.",
      why: "The s at the end sounds like a z.",
    },
    {
      word: "you",
      clue: "Thank ___!",
      why: "The ou makes the long oo sound in moon.",
    },
  ],
  "english.more-common-exception-words": [
    {
      word: "door",
      clue: "You open it to go into a room",
      why: "The oor makes the sound in or. Floor ends with the same letters.",
    },
    {
      word: "floor",
      clue: "You stand on it inside a room",
      why: "The oor makes the sound in or. Door ends with the same letters.",
    },
    {
      word: "because",
      clue: "A word that gives a reason: I smiled ___ I was happy",
      why: "The au sounds like the o in hot. The se at the end sounds like a z.",
    },
    {
      word: "kind",
      clue: "Nice and helpful to others",
      why: "The i says its own name, just like in find and mind.",
    },
    {
      word: "behind",
      clue: "At the back of",
      why: "It is be and hind joined together. The i says its own name, like in find.",
    },
    {
      word: "children",
      clue: "More than one child",
      why: "It is child with ren on the end. The i is long in child but short in children.",
    },
    {
      word: "climb",
      clue: "To go up a tree or a ladder",
      why: "The b at the end is silent, so you write it but don't say it. The i says its own name.",
    },
    {
      word: "cold",
      clue: "The opposite of hot",
      why: "You can see old inside cold. The o says its own name.",
    },
    {
      word: "gold",
      clue: "A shiny yellow metal",
      why: "You can see old inside gold. The o says its own name.",
    },
    {
      word: "old",
      clue: "The opposite of new",
      why: "The o says its own name. The same three letters are in cold, gold and told.",
    },
    {
      word: "every",
      clue: "Each one: ___ day",
      why: "It is ever with a y on the end. The e in the middle is easy to miss when you say it.",
    },
    {
      word: "great",
      clue: "Very good; it rhymes with plate",
      why: "The ea sounds like the ay in day. Break is spelled the same way.",
    },
    {
      word: "break",
      clue: "To smash something into pieces",
      why: "The ea sounds like the ay in day. Great is spelled the same way.",
    },
    {
      word: "pretty",
      clue: "Nice to look at: as ___ as a picture",
      why: "The e sounds like the i in sit. There are two t's, and the y at the end sounds like ee.",
    },
    {
      word: "beautiful",
      clue: "Very lovely to look at",
      why: "It starts with b, e, a, u. It ends in ful, with only one l.",
    },
    {
      word: "fast",
      clue: "The opposite of slow",
      why: "There is no r in fast, even if you say it with an ar sound.",
    },
    {
      word: "last",
      clue: "The opposite of first",
      why: "There is no r in last, even if you say it with an ar sound.",
    },
    {
      word: "father",
      clue: "Another word for dad",
      why: "The a makes an ar sound, but there is no r after it. The er is at the end.",
    },
    {
      word: "grass",
      clue: "Green plants that grow in a field",
      why: "There are two s's at the end. There is no r after the a, even if you say it with an ar sound.",
    },
    {
      word: "plant",
      clue: "A living thing that grows in soil",
      why: "There is no r after the a, even if you say it with an ar sound. It ends in nt.",
    },
    {
      word: "path",
      clue: "A little track to walk along",
      why: "The th makes one sound. There is no r after the a, even if you say it with an ar sound.",
    },
    {
      word: "bath",
      clue: "You wash in it, full of warm water",
      why: "The th makes one sound. There is no r after the a, even if you say it with an ar sound.",
    },
    {
      word: "hour",
      clue: "Sixty minutes",
      why: "The h at the start is silent. Hour sounds just like our.",
    },
    {
      word: "move",
      clue: "To go from one place to another",
      why: "The o sounds like the oo in moon. The e at the end is silent.",
    },
    {
      word: "sugar",
      clue: "Sweet white grains that go in cakes",
      why: "The s sounds like sh. The end is spelled ar, not er.",
    },
    {
      word: "eye",
      clue: "You see with it",
      why: "There is an e on each side of the y, like two eyes with a nose between them.",
    },
    {
      word: "whole",
      clue: "All of something, not just a part",
      why: "The w at the start is silent. Without the w it is hole, which is a gap in the ground.",
    },
    {
      word: "many",
      clue: "A lot of: there were ___ people there",
      why: "The a sounds like the e in hen. The y at the end sounds like ee.",
    },
    {
      word: "clothes",
      clue: "Things you wear",
      why: "You can see cloth at the start, because clothes are made of cloth.",
    },
    {
      word: "busy",
      clue: "Having lots to do",
      why: "The u sounds like the i in sit, and the s sounds like a z.",
    },
    {
      word: "people",
      clue: "Men, women and children",
      why: "There is an o after the first e, but you can't hear it. The end is spelled ple.",
    },
    {
      word: "water",
      clue: "You drink it when you are thirsty",
      why: "The a sounds like the or in fork. The end is spelled er.",
    },
    {
      word: "again",
      clue: "One more time",
      why: "It ends in ain, like rain, but many people say it like the e in hen.",
    },
    {
      word: "half",
      clue: "One of two equal parts",
      why: "The l is silent, so you write it but don't say it.",
    },
    {
      word: "money",
      clue: "Coins and notes you spend",
      why: "The o sounds like the u in cup. The ey at the end sounds like ee.",
    },
    {
      word: "wild",
      clue: "Not tame: a ___ animal",
      why: "The i says its own name, just like in child.",
    },
    {
      word: "both",
      clue: "The two of them together",
      why: "The o says its own name, and the th at the end makes one sound.",
    },
    {
      word: "child",
      clue: "A young boy or girl",
      why: "The i says its own name, just like in wild.",
    },
    {
      word: "find",
      clue: "To discover something you were looking for",
      why: "The i says its own name, just like in kind and mind.",
    },
    {
      word: "told",
      clue: "Past of tell: She ___ me a story.",
      why: "You can see old inside told. The o says its own name.",
    },
  ],
  "english.word-list-lower-key-stage-2": [
    {
      word: "accident",
      clue: "Something that happens by mistake",
      why: "There are two c's, and each has its own sound. The first says k, and the second says s because an i comes after it.",
    },
    {
      word: "address",
      clue: "Your house number, street and town",
      why: "There are two d's and two s's. It helps to think of add and then ress.",
    },
    {
      word: "answer",
      clue: "What you give back to a question",
      why: "The w is silent. You write it after the s, but you never say it.",
    },
    {
      word: "arrive",
      clue: "To get to a place",
      why: "There are two r's. The word ends in ve, because English words hardly ever end in just v.",
    },
    {
      word: "believe",
      clue: "To think something is true",
      why: "The long e sound is spelled ie, with the i before the e. Look for the word lie hiding in the middle.",
    },
    {
      word: "bicycle",
      clue: "It has two wheels and pedals",
      why: "The prefix bi- means two, and a cycle is a wheel or circle. The first c says s because a y follows it.",
    },
    {
      word: "breathe",
      clue: "To take air in and out of your lungs",
      why: "It is breath with an e on the end. That e makes the ea sound long, as in tree.",
    },
    {
      word: "build",
      clue: "To make something by putting parts together",
      why: "There is a silent u before the i, so the short i sound is spelled ui.",
    },
    {
      word: "calendar",
      clue: "It shows the days, weeks and months of the year",
      why: "It ends in ar, although it sounds like er. The middle is spelled len.",
    },
    {
      word: "caught",
      clue: "Past of catch",
      why: "The letters augh make the or sound, and the gh is silent. Taught and naughty have the same pattern.",
    },
    {
      word: "centre",
      clue: "The middle of something",
      why: "The c is soft before e, so it says s. In the UK we end this word with re, not er.",
    },
    {
      word: "century",
      clue: "One hundred years",
      why: "The start, cent, means one hundred. The c is soft because an e comes after it.",
    },
    {
      word: "circle",
      clue: "A round, flat shape",
      why: "The first c is soft because an i follows it, and the second c is hard. The word ends in le.",
    },
    {
      word: "different",
      clue: "Not the same",
      why: "There are two f's. The e in the middle is easy to miss, so think of differ and then ent.",
    },
    {
      word: "difficult",
      clue: "Hard to do",
      why: "There are two f's, then an i. Say it in beats to hear every part: dif-fi-cult.",
    },
    {
      word: "disappear",
      clue: "To vanish from sight",
      why: "It is the prefix dis- added to appear. That gives one s and two p's.",
    },
    {
      word: "early",
      clue: "Before the usual time; the opposite of late",
      why: "You can see ear at the start. Here the ear letters make the er sound in her.",
    },
    {
      word: "eight",
      clue: "The number after seven",
      why: "The letters eigh make the long a sound, and the gh is silent. Weight has the same pattern.",
    },
    {
      word: "enough",
      clue: "As much as you need",
      why: "The letters ough make an uff sound here. The gh says f.",
    },
    {
      word: "exercise",
      clue: "Running and jumping to keep fit",
      why: "There is no c straight after the x. The c comes later, in the ending cise.",
    },
    {
      word: "famous",
      clue: "Known by lots of people",
      why: "It comes from fame. The e is dropped before the suffix -ous, which means full of.",
    },
    {
      word: "favourite",
      clue: "The one you like best",
      why: "It is built from favour, which keeps its u in the UK. Then add ite.",
    },
    {
      word: "february",
      clue: "The second month of the year",
      why: "There is an r straight after the b that is easy to miss. Say it slowly: Feb-ru-ary.",
    },
    {
      word: "fruit",
      clue: "Apples, pears and bananas",
      why: "The letters ui make the long oo sound, so the i is easy to forget.",
    },
    {
      word: "grammar",
      clue: "The rules for how words fit together in sentences",
      why: "There are two m's, and it ends in ar, not er.",
    },
    {
      word: "group",
      clue: "A number of people or things together",
      why: "The letters ou make the long oo sound here, as they do in soup.",
    },
    {
      word: "guard",
      clue: "Someone who keeps watch",
      why: "There is a silent u after the g. The ar sound is spelled uar.",
    },
    {
      word: "guide",
      clue: "Someone who shows you the way",
      why: "The silent u keeps the g hard. Without it, the i would make the g soft, as in giant.",
    },
    {
      word: "heart",
      clue: "It pumps blood around your body",
      why: "The letters ear make an ar sound here. You can see hear at the start of heart.",
    },
    {
      word: "height",
      clue: "How tall something is",
      why: "The letters eigh make a long i sound here, and the word ends in t, not th.",
    },
    {
      word: "history",
      clue: "The study of what happened long ago",
      why: "The o in the middle is easy to miss. You can see story hiding at the end of history.",
    },
    {
      word: "imagine",
      clue: "To make a picture in your mind",
      why: "The g is soft, so it sounds like j, because an i follows it. The ending ine sounds like in.",
    },
    {
      word: "island",
      clue: "Land with water all around it",
      why: "The s is silent. It helps to remember that an island is land.",
    },
    {
      word: "knowledge",
      clue: "Everything you know",
      why: "It is built from know, so it keeps the silent k. Then add ledge.",
    },
    {
      word: "library",
      clue: "A place where you can borrow books",
      why: "There are two r's, and the first is easy to miss. Say it slowly: li-bra-ry.",
    },
    {
      word: "medicine",
      clue: "Something you take to help you get better",
      why: "The c is soft, so it sounds like s, because an i follows it. The middle vowel is an i: med-i-cine.",
    },
    {
      word: "minute",
      clue: "Sixty seconds",
      why: "It ends in ute, although it sounds like it. Look for min at the start.",
    },
    {
      word: "naughty",
      clue: "Behaving badly",
      why: "The letters augh make the or sound, and the gh is silent. Caught has the same pattern.",
    },
    {
      word: "often",
      clue: "Lots of times",
      why: "There is a t in the middle that many people don't say. The ending is en.",
    },
    {
      word: "opposite",
      clue: "Completely different, like hot and cold",
      why: "There are two p's but only one s. It ends in ite.",
    },
    {
      word: "ordinary",
      clue: "Normal, not special",
      why: "The a near the end is easy to miss when you say it. The ending is ary.",
    },
    {
      word: "perhaps",
      clue: "Maybe",
      why: "The h in the middle is easy to miss. It is per and haps joined together.",
    },
    {
      word: "popular",
      clue: "Liked by lots of people",
      why: "It ends in ar, not er. The middle is a u: pop-u-lar.",
    },
    {
      word: "potatoes",
      clue: "Vegetables that make chips and mash",
      why: "One potato ends in o, so the plural adds -es, not just -s.",
    },
    {
      word: "quarter",
      clue: "One of four equal parts",
      why: "The letter q has a u after it, and the ar makes the or sound here.",
    },
    {
      word: "question",
      clue: "Something you ask",
      why: "The letter q has a u after it. The ending is spelled tion, although it sounds like chun.",
    },
    {
      word: "remember",
      clue: "The opposite of forget",
      why: "It is built from re- and member. Every vowel in it is an e.",
    },
    {
      word: "separate",
      clue: "To split apart",
      why: "There is an a in the middle, not an e. Look for a rat hiding in sep-a-rat-e.",
    },
    {
      word: "special",
      clue: "Better or more important than usual",
      why: "The letters ci make the sh sound, and the ending is al.",
    },
    {
      word: "straight",
      clue: "Not bent or curved",
      why: "The letters aigh make the long a sound, and the gh is silent.",
    },
    {
      word: "strange",
      clue: "Odd or unusual",
      why: "The e at the end does two jobs. It makes the a long and the g soft.",
    },
    {
      word: "strength",
      clue: "How strong someone is",
      why: "It comes from strong. The g is easy to miss, so listen for eng and then th.",
    },
    {
      word: "surprise",
      clue: "Something you did not expect",
      why: "There is an r before the p that is easy to miss: sur and then prise.",
    },
    {
      word: "thought",
      clue: "An idea in your mind",
      why: "The letters ough make the or sound, and the gh is silent. Bought has the same pattern.",
    },
    {
      word: "through",
      clue: "In one side and out of the other",
      why: "The letters ough make the long oo sound here. Don't forget the r after the th.",
    },
    {
      word: "weight",
      clue: "How heavy something is",
      why: "It is weigh with a t on the end. The letters eigh make the long a sound.",
    },
  ],
  "english.word-list-upper-key-stage-2": [
    {
      word: "accompany",
      clue: "To go somewhere with someone",
      why: "It is built from company, with ac- in front. That is why there are two c's.",
    },
    {
      word: "achieve",
      clue: "To succeed in doing something",
      why: "The long e sound is spelled ie, following the rule i before e. The word ends in ve, not v.",
    },
    {
      word: "amateur",
      clue: "Someone who does something for fun, not as a job",
      why: "It came into English from French, which explains the eur ending. The middle vowel is an a: am-a-teur.",
    },
    {
      word: "ancient",
      clue: "Very, very old",
      why: "The letters ci make a sh sound, and ie follows the c because the sound isn't a long e.",
    },
    {
      word: "awkward",
      clue: "Clumsy or uncomfortable",
      why: "It has an unusual w-k-w in the middle. Split it into awk and ward to remember them all.",
    },
    {
      word: "bargain",
      clue: "Something bought for less than it is worth",
      why: "The ending is spelled ain, although it sounds like in. Captain and mountain share the pattern.",
    },
    {
      word: "bruise",
      clue: "A dark mark on your skin after a bump",
      why: "The letters ui make the long oo sound, as in fruit. The ending se sounds like z.",
    },
    {
      word: "category",
      clue: "A group of things that are alike",
      why: "The vowel in the middle is an e, but it is unstressed and hard to hear: cat-e-gory.",
    },
    {
      word: "committee",
      clue: "A group of people chosen to make decisions",
      why: "Three letters are doubled: two m's, two t's and two e's. It is built from commit.",
    },
    {
      word: "communicate",
      clue: "To share information with others",
      why: "There are two m's but only one n. It shares its beginning with community and common.",
    },
    {
      word: "community",
      clue: "The people who live in one area",
      why: "There are two m's but only one n. The suffix -ity turns the root into a noun.",
    },
    {
      word: "competition",
      clue: "A contest to find a winner",
      why: "It comes from compete, so the vowel after the p is an e: com-pet-i-tion.",
    },
    {
      word: "curiosity",
      clue: "Wanting to know or learn things",
      why: "It comes from curious, but the u after the o is dropped before -ity.",
    },
    {
      word: "definite",
      clue: "Certain; sure",
      why: "There is no a in it. It is built from finite, which means having an end or a limit.",
    },
    {
      word: "determined",
      clue: "Not giving up",
      why: "It is determine with a d on the end, so the ending is ined. Look for term in the middle.",
    },
    {
      word: "develop",
      clue: "To grow or change over time",
      why: "There is no e at the end, and nothing is doubled: one v, one l and one p.",
    },
    {
      word: "dictionary",
      clue: "A book of words and their meanings",
      why: "It is built from diction, which is about choosing words, and the suffix -ary.",
    },
    {
      word: "embarrass",
      clue: "To make someone feel awkward or silly",
      why: "There are two r's and two s's, but the m isn't doubled.",
    },
    {
      word: "environment",
      clue: "The natural world around us",
      why: "There is an n before the suffix -ment that is easy to miss: environ and then ment.",
    },
    {
      word: "equipment",
      clue: "The tools you need for a job",
      why: "It is equip and the suffix -ment. There is no extra e or t between them.",
    },
    {
      word: "excellent",
      clue: "Extremely good",
      why: "There is a c after the x, and two l's because it is built from excel. The ending is -ent.",
    },
    {
      word: "explanation",
      clue: "A reason that makes something clear",
      why: "It comes from explain, but the i is dropped before the ending: explan and then ation.",
    },
    {
      word: "familiar",
      clue: "Well known to you",
      why: "It is related to family, and the ending is iar. Nothing is doubled.",
    },
    {
      word: "foreign",
      clue: "From another country",
      why: "The e comes before the i, and the g is silent. Reign ends with the same letters.",
    },
    {
      word: "forty",
      clue: "Four tens",
      why: "It comes from four, but it loses the u. Fourteen keeps it, which is why the two are easily muddled.",
    },
    {
      word: "frequently",
      clue: "Often",
      why: "It is frequent and the suffix -ly. The ending -ent comes straight after qu.",
    },
    {
      word: "government",
      clue: "The group of people who run a country",
      why: "It is govern and the suffix -ment, so there is an n before the m that is hard to hear.",
    },
    {
      word: "guarantee",
      clue: "A firm promise",
      why: "There is a silent u after the g, and the stressed ending is a double e.",
    },
    {
      word: "identity",
      clue: "Who a person is",
      why: "It is related to identify, so it keeps ident and adds -ity.",
    },
    {
      word: "immediately",
      clue: "Right now, at once",
      why: "There are two m's, and it is immediate with -ly, so the e before the suffix stays.",
    },
    {
      word: "individual",
      clue: "A single person",
      why: "It is related to divide, so di and vi both have an i. The ending is ual: in-di-vid-u-al.",
    },
    {
      word: "interrupt",
      clue: "To stop someone while they are speaking",
      why: "The prefix inter- means between, and rupt means break. Joining them gives two r's.",
    },
    {
      word: "language",
      clue: "The words people use to speak and write",
      why: "The letters gu make a gw sound, and then comes the ending age. The u goes before the a.",
    },
    {
      word: "leisure",
      clue: "Free time to relax",
      why: "The e comes before the i, which breaks the usual pattern. The ending is sure.",
    },
    {
      word: "lightning",
      clue: "A flash of light in a storm",
      why: "There is no e in the middle. Lightening is a different word, which means getting lighter.",
    },
    {
      word: "marvellous",
      clue: "Wonderful",
      why: "In the UK the l in marvel is doubled before the suffix -ous.",
    },
    {
      word: "mischievous",
      clue: "Playfully naughty",
      why: "It comes from mischief, with the f changed to v. The ending is just -ous, with no extra i.",
    },
    {
      word: "muscle",
      clue: "It helps your body move",
      why: "The c is silent, but you can hear it in the related word muscular. The ending is le.",
    },
    {
      word: "necessary",
      clue: "Needed",
      why: "There is one c and there are two s's. Think of a shirt: one collar and two sleeves.",
    },
    {
      word: "neighbour",
      clue: "Someone who lives next door",
      why: "The letters eigh make the long a sound, and in the UK the ending is our.",
    },
    {
      word: "nuisance",
      clue: "Something annoying",
      why: "The letters ui make the long oo sound, as in fruit. The ending is -ance.",
    },
    {
      word: "opportunity",
      clue: "A chance to do something",
      why: "There are two p's but only one t in the middle. The suffix -ity makes it a noun.",
    },
    {
      word: "parliament",
      clue: "Where the UK's laws are made",
      why: "There is an ia in the middle that is hard to hear. Look for I am inside it: parl-i-am-ent.",
    },
    {
      word: "persuade",
      clue: "To get someone to agree with you",
      why: "The u makes a w sound after the s, as it does in suede. The prefix is per-, not pur-.",
    },
    {
      word: "physical",
      clue: "To do with the body",
      why: "The f sound is spelled ph, and the first short i sound is spelled with a y.",
    },
    {
      word: "privilege",
      clue: "A special right or advantage",
      why: "There are two i's and then two e's, and there is no d before the g: priv-i-lege.",
    },
    {
      word: "queue",
      clue: "A line of people waiting",
      why: "Only the q is heard. The four vowels after it, u-e-u-e, are silent.",
    },
    {
      word: "recognise",
      clue: "To know someone because you have seen them before",
      why: "The g is easy to miss. It is part of cogn, which means know and also appears in cognitive.",
    },
    {
      word: "recommend",
      clue: "To say that something is good",
      why: "It is the prefix re- added to commend, so there is one c but two m's.",
    },
    {
      word: "restaurant",
      clue: "A place where you pay to eat a meal",
      why: "It came from French, and the middle is spelled au, although we hardly say it: rest-au-rant.",
    },
    {
      word: "rhyme",
      clue: "Words that end with the same sound, like cat and hat",
      why: "The h after the r is silent, and the y makes the long i sound.",
    },
    {
      word: "rhythm",
      clue: "A regular beat in music",
      why: "It has no a, e, i, o or u. A y makes the short i sound, and there is a silent h after the r.",
    },
    {
      word: "shoulder",
      clue: "Where your arm joins your body",
      why: "The letters ou make the long o sound here. You can see should at the start.",
    },
    {
      word: "signature",
      clue: "Your name, written in your own way",
      why: "It is built from sign. The g is silent in sign, but you can hear it in signature.",
    },
    {
      word: "soldier",
      clue: "A member of an army",
      why: "The letters di make a j sound. The ending is ier.",
    },
    {
      word: "stomach",
      clue: "Where your food goes after you swallow it",
      why: "The ch makes a hard k sound, and the first vowel is an o, although it sounds like a short u.",
    },
    {
      word: "sufficient",
      clue: "Enough",
      why: "There are two f's. The ending is cient, where the ci makes a sh sound.",
    },
    {
      word: "suggest",
      clue: "To put forward an idea",
      why: "There are two g's, although in the UK we usually hear just one j sound.",
    },
    {
      word: "symbol",
      clue: "A sign that stands for something",
      why: "The short i sound is spelled with a y, and the ending is ol.",
    },
    {
      word: "system",
      clue: "A set of parts that work together",
      why: "The short i sound is spelled with a y, as it is in symbol. The ending is em.",
    },
    {
      word: "temperature",
      clue: "How hot or cold something is",
      why: "It is built from temper. The er and the a in the middle are hard to hear: tem-per-a-ture.",
    },
    {
      word: "thorough",
      clue: "Careful and complete",
      why: "The ending ough sounds like uh. It has an extra o that through doesn't have.",
    },
    {
      word: "twelfth",
      clue: "Number 12 in order",
      why: "It comes from twelve, with the ve changed to f. The f is easy to miss when you say it.",
    },
    {
      word: "variety",
      clue: "Lots of different kinds",
      why: "It comes from vary. The y changes to i, and then the ending is ety, not ity.",
    },
    {
      word: "vegetable",
      clue: "A plant we eat, like a carrot",
      why: "The e in the middle is hard to hear. Split it into veg-e-table to remember it.",
    },
    {
      word: "vehicle",
      clue: "A car, bus or lorry",
      why: "The h is silent for most speakers. The ending is icle, as it is in article.",
    },
    {
      word: "yacht",
      clue: "A boat with sails",
      why: "The ch is silent, because the word came from Dutch. The vowel is an a, although it sounds like a short o.",
    },
  ],
};

export const spellingSkillByYear: Record<YearGroup, SpellingSkillId> = {
  1: "english.common-exception-words",
  2: "english.more-common-exception-words",
  3: "english.word-list-lower-key-stage-2",
  4: "english.word-list-lower-key-stage-2",
  5: "english.word-list-upper-key-stage-2",
  6: "english.word-list-upper-key-stage-2",
};
