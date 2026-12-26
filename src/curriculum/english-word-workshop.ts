import {
  buildClueQuestion,
  type EnglishGameContent,
} from "./english-questions.js";

export const wordWorkshop: EnglishGameContent = {
  1: {
    skillId: "english.prefix-un",
    ask: "Which word means this?",
    hint: "Adding un- to the start of a word makes its opposite.",
    questions: [
      buildClueQuestion(
        "not happy",
        "unhappy",
        ["happy", "happier", "happiest"],
        {
          whyRight:
            "The letters un at the start mean not. So unhappy means not happy.",
          whyNot:
            "Happy is the opposite, a smiley feeling. Happier means more happy. Happiest means the most happy.",
        },
      ),
      buildClueQuestion("not kind", "unkind", ["kind", "kinder", "kindest"], {
        whyRight:
          "The letters un at the start mean not. An unkind person is not kind.",
        whyNot:
          "Kind means nice to others. Kinder means more kind. Kindest means the most kind.",
      }),
      buildClueQuestion("not fair", "unfair", ["fair", "fairer", "fairest"], {
        whyRight:
          "The letters un at the start mean not. It is unfair if only one of us gets a turn.",
        whyNot:
          "Fair means everyone gets the same chance. Fairer means more fair. Fairest means the most fair.",
      }),
      buildClueQuestion("not safe", "unsafe", ["safe", "safer", "safest"], {
        whyRight:
          "The letters un at the start mean not. A wobbly wall is unsafe, so it is not safe.",
        whyNot:
          "Safe means it will not hurt you. Safer means more safe. Safest means the most safe.",
      }),
      buildClueQuestion(
        "not lucky",
        "unlucky",
        ["lucky", "luckier", "luckiest"],
        {
          whyRight:
            "The letters un at the start mean not. So unlucky means not lucky.",
          whyNot:
            "Lucky means good things happen to you. Luckier means more lucky. Luckiest means the most lucky.",
        },
      ),
      buildClueQuestion("not tidy", "untidy", ["tidy", "tidier", "tidiest"], {
        whyRight:
          "The letters un at the start mean not. An untidy room has toys all over the floor.",
        whyNot:
          "Tidy means neat. Tidier means more neat. Tidiest means the most neat of all.",
      }),
      buildClueQuestion("not well", "unwell", ["well", "better", "best"], {
        whyRight:
          "The letters un at the start mean not. If you are unwell, you feel poorly.",
        whyNot:
          "Well means you feel fine. Better means you feel less poorly. Best means better than all the rest.",
      }),
      buildClueQuestion(
        "the opposite of lock",
        "unlock",
        ["lock", "locked", "locking"],
        {
          whyRight:
            "The letters un can mean undo. When you unlock a door, it can open again.",
          whyNot:
            "Lock means to shut with a key. Locked and locking are about shutting it too. They do not undo it.",
        },
      ),
      buildClueQuestion(
        "the opposite of pack",
        "unpack",
        ["pack", "packed", "packing"],
        {
          whyRight:
            "The letters un can mean undo. When you unpack a bag, you take things out.",
          whyNot:
            "Pack means to put things in a bag. Packed and packing are about putting things in too.",
        },
      ),
      buildClueQuestion(
        "the opposite of tie",
        "untie",
        ["tie", "tied", "tying"],
        {
          whyRight:
            "The letters un can mean undo. When you untie a lace, the knot comes out.",
          whyNot:
            "Tie means to make a knot. Tied and tying are about making a knot too. They do not undo it.",
        },
      ),
      buildClueQuestion(
        "the opposite of zip",
        "unzip",
        ["zip", "zipped", "zipping"],
        {
          whyRight:
            "The letters un can mean undo. When you unzip your coat, it comes open.",
          whyNot:
            "Zip means to do your coat up. Zipped and zipping are about doing it up too.",
        },
      ),
      buildClueQuestion(
        "the opposite of load",
        "unload",
        ["load", "loaded", "loading"],
        {
          whyRight:
            "The letters un can mean undo. When you unload a van, you take things off it.",
          whyNot:
            "Load means to put things on. Loaded and loading are about putting things on too.",
        },
      ),
      buildClueQuestion(
        "the opposite of wrap",
        "unwrap",
        ["wrap", "wrapped", "wrapping"],
        {
          whyRight:
            "The letters un can mean undo. When you unwrap a present, you take the paper off.",
          whyNot:
            "Wrap means to put paper on. Wrapped and wrapping are about putting it on too.",
        },
      ),
      buildClueQuestion(
        "the opposite of fold",
        "unfold",
        ["fold", "folded", "folding"],
        {
          whyRight:
            "The letters un can mean undo. When you unfold a map, you open it out.",
          whyNot:
            "Fold means to bend it over. Folded and folding are about bending it over too.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.suffixes-ful-less-ness-ly",
    ask: "Which word means this?",
    hint: "-ful means full of, -less means without, -ness makes a naming word and -ly tells how.",
    questions: [
      buildClueQuestion(
        "full of care",
        "careful",
        ["careless", "carefully", "caring"],
        {
          whyRight:
            "The ending ful means full of. A careful person takes lots of care.",
          whyNot:
            "Careless means without care, so it is the opposite. Carefully tells us how something is done. Caring means being kind and looking after others.",
        },
      ),
      buildClueQuestion(
        "without care",
        "careless",
        ["careful", "carefully", "caring"],
        {
          whyRight:
            "The ending less means without. A careless person does things without taking care.",
          whyNot:
            "Careful means full of care, so it is the opposite. Carefully tells us how something is done. Caring means being kind to others.",
        },
      ),
      buildClueQuestion(
        "full of hope",
        "hopeful",
        ["hopeless", "hopefully", "hoping"],
        {
          whyRight:
            "The ending ful means full of. If you are hopeful, you have lots of hope.",
          whyNot:
            "Hopeless means without hope, so it is the opposite. Hopefully means in a hopeful way. Hoping is something you do.",
        },
      ),
      buildClueQuestion(
        "without hope",
        "hopeless",
        ["hopeful", "hopefully", "hoping"],
        {
          whyRight:
            "The ending less means without. If you feel hopeless, you have no hope left.",
          whyNot:
            "Hopeful means full of hope, so it is the opposite. Hopefully means in a hopeful way. Hoping is something you do.",
        },
      ),
      buildClueQuestion(
        "full of help",
        "helpful",
        ["helpless", "helper", "helping"],
        {
          whyRight:
            "The ending ful means full of. A helpful friend gives you lots of help.",
          whyNot:
            "Helpless means without help, so it is the opposite. A helper is a person who helps. Helping is something you do.",
        },
      ),
      buildClueQuestion(
        "without help",
        "helpless",
        ["helpful", "helper", "helping"],
        {
          whyRight:
            "The ending less means without. A helpless baby bird can't look after itself.",
          whyNot:
            "Helpful means full of help, so it is the opposite. A helper is a person who helps. Helping is something you do.",
        },
      ),
      buildClueQuestion(
        "full of pain",
        "painful",
        ["painless", "painfully", "pained"],
        {
          whyRight: "The ending ful means full of. A painful knee hurts a lot.",
          whyNot:
            "Painless means without pain, so it is the opposite. Painfully means in a way that hurts. A pained face is one that shows hurt.",
        },
      ),
      buildClueQuestion(
        "without pain",
        "painless",
        ["painful", "painfully", "pained"],
        {
          whyRight:
            "The ending less means without. If something is painless, it does not hurt.",
          whyNot:
            "Painful means full of pain, so it is the opposite. Painfully means in a way that hurts. A pained face is one that shows hurt.",
        },
      ),
      buildClueQuestion(
        "being kind",
        "kindness",
        ["kindly", "kinder", "unkind"],
        {
          whyRight:
            "The ending ness makes a naming word, called a noun. Kindness is the name for being kind.",
          whyNot:
            "Kindly means in a kind way. Kinder means more kind. Unkind means not kind.",
        },
      ),
      buildClueQuestion(
        "in a kind way",
        "kindly",
        ["kindness", "kinder", "unkind"],
        {
          whyRight:
            "The ending ly tells us how something is done. If you speak kindly, you speak in a kind way.",
          whyNot:
            "Kindness is the name for being kind. Kinder means more kind. Unkind means not kind.",
        },
      ),
      buildClueQuestion(
        "being sad",
        "sadness",
        ["sadly", "sadder", "saddest"],
        {
          whyRight:
            "The ending ness makes a naming word, called a noun. Sadness is the name for being sad.",
          whyNot:
            "Sadly means in a sad way. Sadder means more sad. Saddest means the most sad of all.",
        },
      ),
      buildClueQuestion(
        "in a sad way",
        "sadly",
        ["sadness", "sadder", "saddest"],
        {
          whyRight:
            "The ending ly tells us how something is done. If you wave sadly, you wave in a sad way.",
          whyNot:
            "Sadness is the name for being sad. Sadder means more sad. Saddest means the most sad of all.",
        },
      ),
      buildClueQuestion(
        "being dark",
        "darkness",
        ["darker", "darkest", "darken"],
        {
          whyRight:
            "The ending ness makes a naming word, called a noun. Darkness is the name for when it is dark.",
          whyNot:
            "Darker means more dark. Darkest means the most dark. Darken means to make something dark.",
        },
      ),
      buildClueQuestion(
        "in a quick way",
        "quickly",
        ["quicker", "quickest", "quick"],
        {
          whyRight:
            "The ending ly tells us how something is done. If you run quickly, you run in a quick way.",
          whyNot:
            "Quicker means more quick. Quickest means the most quick. Quick tells us what something is like, as in a quick cat.",
        },
      ),
      buildClueQuestion(
        "in a slow way",
        "slowly",
        ["slower", "slowest", "slow"],
        {
          whyRight:
            "The ending ly tells us how something is done. A snail moves slowly, in a slow way.",
          whyNot:
            "Slower means more slow. Slowest means the most slow. Slow tells us what something is like, as in a slow snail.",
        },
      ),
    ],
  },
  3: {
    skillId: "english.prefixes-dis-mis-re-sub-super-anti-auto",
    ask: "Which word means this?",
    hint: "A prefix changes the meaning: dis- means not, mis- means wrongly, re- means again and sub- means under.",
    questions: [
      buildClueQuestion(
        "not agree",
        "disagree",
        ["unagree", "misagree", "agreed"],
        {
          whyRight:
            "The prefix dis can mean not. When you disagree, you do not think the same as someone else.",
          whyNot:
            "Unagree and misagree are not real words, because agree goes with the prefix dis. Agreed is a real word, but it means people thought the same.",
        },
      ),
      buildClueQuestion(
        "not honest",
        "dishonest",
        ["unhonest", "inhonest", "honesty"],
        {
          whyRight:
            "The prefix dis can mean not. A dishonest person does not tell the truth.",
          whyNot:
            "Unhonest and inhonest are not real words, because honest goes with the prefix dis. Honesty is the noun for telling the truth, so it is nearly the opposite.",
        },
      ),
      buildClueQuestion(
        "to not like something",
        "dislike",
        ["relike", "sublike", "liking"],
        {
          whyRight:
            "The prefix dis can turn a word into its opposite. To dislike something is to not like it.",
          whyNot:
            "Relike and sublike are not dictionary words, and their prefixes mean again and under. Liking something means you enjoy it, so that is the opposite.",
        },
      ),
      buildClueQuestion(
        "to behave badly",
        "misbehave",
        ["disbehave", "unbehave", "behaved"],
        {
          whyRight:
            "The prefix mis means badly or wrongly. To misbehave is to behave badly.",
          whyNot:
            "Disbehave and unbehave are not real words, because behave goes with the prefix mis. Behaved is the past tense of behave, and it doesn't say anything about being bad.",
        },
      ),
      buildClueQuestion(
        "to spell wrongly",
        "misspell",
        ["disspell", "respell", "speller"],
        {
          whyRight:
            "The prefix mis means wrongly. Add it to spell and you get misspell, with one s from mis and one s from spell.",
          whyNot:
            "Disspell is not a real word. Respell means to spell again, because re means again. A speller is a person who spells.",
        },
      ),
      buildClueQuestion(
        "to lead the wrong way",
        "mislead",
        ["dislead", "relead", "leader"],
        {
          whyRight:
            "The prefix mis means wrongly. To mislead someone is to lead them the wrong way, or make them believe something untrue.",
          whyNot:
            "Dislead and relead are not the words we use, because dis means not and re means again. A leader is a person who leads, with no mistake in the meaning.",
        },
      ),
      buildClueQuestion("to do again", "redo", ["undo", "outdo", "overdo"], {
        whyRight:
          "The prefix re means again. If you redo your work, you do it again.",
        whyNot:
          "Undo means to reverse what was done. Outdo means to do better than someone else. Overdo means to do something too much.",
      }),
      buildClueQuestion(
        "to appear again",
        "reappear",
        ["disappear", "misappear", "appeared"],
        {
          whyRight:
            "The prefix re means again. When the sun reappears from behind a cloud, it can be seen again.",
          whyNot:
            "Disappear means to go out of sight, so it is the opposite. Misappear is not a real word. Appeared is the past tense of appear, and it doesn't tell us it happened again.",
        },
      ),
      buildClueQuestion(
        "to build again",
        "rebuild",
        ["unbuild", "misbuild", "builder"],
        {
          whyRight:
            "The prefix re means again. To rebuild a wall that fell down is to build it again.",
          whyNot:
            "Unbuild and misbuild use prefixes that mean undo and wrongly, not again. A builder is a person who builds.",
        },
      ),
      buildClueQuestion(
        "a boat that goes under the sea",
        "submarine",
        ["marine", "mariner", "ultramarine"],
        {
          whyRight:
            "The prefix sub means under, and marine means to do with the sea. A submarine is a boat that goes under the sea.",
          whyNot:
            "Marine only means to do with the sea. A mariner is a sailor. Ultramarine is a bright blue colour.",
        },
      ),
      buildClueQuestion(
        "a very big shop",
        "supermarket",
        ["submarket", "market", "minimarket"],
        {
          whyRight:
            "The prefix super can mean bigger or greater. A supermarket is a very big shop that sells lots of different things.",
          whyNot:
            "Submarket starts with sub, which means under. A market is often a group of stalls. A minimarket is a small shop, because mini means small.",
        },
      ),
      buildClueQuestion(
        "a hero with special powers",
        "superhero",
        ["subhero", "heroic", "heroes"],
        {
          whyRight:
            "The prefix super means above or beyond. A superhero is a hero with powers beyond those of other people.",
          whyNot:
            "Subhero is not a real word, and sub means under. Heroic describes someone very brave. Heroes just means more than one hero.",
        },
      ),
      buildClueQuestion(
        "the opposite way to a clock",
        "anticlockwise",
        ["clockwise", "reclockwise", "subclockwise"],
        {
          whyRight:
            "The prefix anti means against or opposite. Anticlockwise means turning the opposite way to the hands of a clock.",
          whyNot:
            "Clockwise is the same way as a clock's hands. Reclockwise and subclockwise are not real words, because re means again and sub means under.",
        },
      ),
      buildClueQuestion(
        "a liquid that stops water freezing",
        "antifreeze",
        ["freezer", "refreeze", "unfreeze"],
        {
          whyRight:
            "The prefix anti means against. Antifreeze works against freezing, so drivers put it in their cars in winter.",
          whyNot:
            "A freezer is a machine that makes food very cold. Refreeze means to freeze again. Unfreeze means to thaw something that is already frozen.",
        },
      ),
      buildClueQuestion(
        "a famous person's signature",
        "autograph",
        ["paragraph", "photograph", "telegraph"],
        {
          whyRight:
            "The prefix auto means self, and graph means writing. An autograph is a person's own name, written by themselves.",
          whyNot:
            "All of these words end in graph. A paragraph is a group of sentences, a photograph is a picture taken by a camera, and a telegraph sent messages far away.",
        },
      ),
      buildClueQuestion(
        "a life story you write yourself",
        "autobiography",
        ["biography", "biographer", "biographic"],
        {
          whyRight:
            "The prefix auto means self. A biography is a life story, so an autobiography is the story of your own life, written by you.",
          whyNot:
            "A biography is a life story written by someone else. A biographer is the person who writes it. Biographic just means to do with a life story.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.prefixes-in-il-im-ir-inter",
    ask: "Which word means this?",
    hint: "Use il- before l, im- before m or p, ir- before r and in- before most other letters.",
    questions: [
      buildClueQuestion(
        "not legal",
        "illegal",
        ["unlegal", "inlegal", "imlegal"],
        {
          whyRight:
            "Legal starts with l, so we use the prefix il, which means not. Something illegal is against the law.",
          whyNot:
            "Unlegal, inlegal and imlegal are not real words. The prefix in, meaning not, changes to il before a root word beginning with l.",
        },
      ),
      buildClueQuestion(
        "not legible",
        "illegible",
        ["unlegible", "inlegible", "irlegible"],
        {
          whyRight:
            "Legible means clear enough to read. It starts with l, so the prefix meaning not is il, and illegible writing can't be read.",
          whyNot:
            "Unlegible, inlegible and irlegible are not the correct forms. The prefix ir goes before r, as in irregular, but legible begins with l and takes il.",
        },
      ),
      buildClueQuestion(
        "not logical",
        "illogical",
        ["unlogical", "inlogical", "imlogical"],
        {
          whyRight:
            "Logical means making good sense. It starts with l, so the prefix meaning not is il, and an illogical idea doesn't make sense.",
          whyNot:
            "Unlogical, inlogical and imlogical are not the correct forms. The prefix im goes before m or p, while a root starting with l takes il.",
        },
      ),
      buildClueQuestion(
        "not possible",
        "impossible",
        ["unpossible", "inpossible", "irpossible"],
        {
          whyRight:
            "Possible starts with p, so we use the prefix im, which means not. Something impossible can't be done.",
          whyNot:
            "Unpossible, inpossible and irpossible are not the correct forms. The prefix in changes to im before p, because the sounds m and p are easier to say together.",
        },
      ),
      buildClueQuestion(
        "not polite",
        "impolite",
        ["unpolite", "inpolite", "ilpolite"],
        {
          whyRight:
            "Polite starts with p, so the prefix meaning not is im. An impolite person is rude.",
          whyNot:
            "Unpolite, inpolite and ilpolite are not the correct forms. The prefix il goes before l, as in illegal, but polite begins with p and takes im.",
        },
      ),
      buildClueQuestion(
        "not patient",
        "impatient",
        ["unpatient", "irpatient", "ilpatient"],
        {
          whyRight:
            "Patient starts with p, so the prefix meaning not is im. An impatient person finds it hard to wait.",
          whyNot:
            "Unpatient, irpatient and ilpatient are not the correct forms. The prefix ir goes before r and il goes before l, but patient begins with p.",
        },
      ),
      buildClueQuestion(
        "not mature",
        "immature",
        ["unmature", "inmature", "irmature"],
        {
          whyRight:
            "Mature means fully grown or grown-up. It starts with m, so the prefix is im, which gives the word a double m.",
          whyNot:
            "Unmature, inmature and irmature are not the correct forms. The prefix in changes to im before m, and ir is only used before r.",
        },
      ),
      buildClueQuestion(
        "not perfect",
        "imperfect",
        ["unperfect", "inperfect", "ilperfect"],
        {
          whyRight:
            "Perfect starts with p, so the prefix meaning not is im. Something imperfect has a fault in it.",
          whyNot:
            "Unperfect, inperfect and ilperfect are not the correct forms. The prefix in changes to im before p, and il is only used before l.",
        },
      ),
      buildClueQuestion(
        "not regular",
        "irregular",
        ["unregular", "inregular", "imregular"],
        {
          whyRight:
            "Regular starts with r, so the prefix meaning not is ir. That gives the word a double r. Irregular things don't follow the usual pattern.",
          whyNot:
            "Unregular, inregular and imregular are not the correct forms. The prefix im goes before m or p, while a root starting with r takes ir.",
        },
      ),
      buildClueQuestion(
        "not responsible",
        "irresponsible",
        ["unresponsible", "inresponsible", "imresponsible"],
        {
          whyRight:
            "Responsible starts with r, so the prefix meaning not is ir. An irresponsible person can't be trusted to act sensibly.",
          whyNot:
            "Unresponsible, inresponsible and imresponsible are not the correct forms. The prefix in changes to ir before a root word beginning with r.",
        },
      ),
      buildClueQuestion(
        "not relevant",
        "irrelevant",
        ["unrelevant", "inrelevant", "ilrelevant"],
        {
          whyRight:
            "Relevant means linked to the subject. It starts with r, so the prefix is ir, and an irrelevant fact has nothing to do with the subject.",
          whyNot:
            "Unrelevant, inrelevant and ilrelevant are not the correct forms. The prefix il goes before l, but relevant begins with r and takes ir.",
        },
      ),
      buildClueQuestion(
        "not correct",
        "incorrect",
        ["uncorrect", "imcorrect", "ircorrect"],
        {
          whyRight:
            "Correct starts with c, so the prefix in, meaning not, stays as it is. Something incorrect is wrong.",
          whyNot:
            "Uncorrect, imcorrect and ircorrect are not the correct forms. The prefix im is for roots starting with m or p, and ir is for roots starting with r.",
        },
      ),
      buildClueQuestion(
        "not active",
        "inactive",
        ["unactive", "imactive", "ilactive"],
        {
          whyRight:
            "Active starts with the vowel a, so the prefix in, meaning not, doesn't change. An inactive volcano is not erupting.",
          whyNot:
            "Unactive, imactive and ilactive are not the correct forms. The prefix im goes before m or p and il goes before l, but active begins with a vowel.",
        },
      ),
      buildClueQuestion(
        "not visible",
        "invisible",
        ["unvisible", "imvisible", "irvisible"],
        {
          whyRight:
            "Visible starts with v, so the prefix in, meaning not, stays as it is. Something invisible can't be seen.",
          whyNot:
            "Unvisible, imvisible and irvisible are not the correct forms. The prefix im goes before m or p and ir goes before r, but visible begins with v.",
        },
      ),
      buildClueQuestion(
        "between nations",
        "international",
        ["national", "nationality", "nationalise"],
        {
          whyRight:
            "The prefix inter means between. An international match is played between teams from different nations.",
          whyNot:
            "National means belonging to one nation. Your nationality is the nation you belong to. To nationalise something is to put it under the control of the state.",
        },
      ),
      buildClueQuestion(
        "to act with each other",
        "interact",
        ["react", "enact", "overact"],
        {
          whyRight:
            "The prefix inter means between. When people interact, they act with each other, perhaps by talking or playing.",
          whyNot:
            "React means to act because of something that happened. Enact means to act something out or make it law. Overact means to act in an exaggerated way.",
        },
      ),
      buildClueQuestion(
        "joined to each other",
        "interconnected",
        ["connected", "disconnected", "reconnected"],
        {
          whyRight:
            "The prefix inter means between, so interconnected things have links running between them, joining each to the others.",
          whyNot:
            "Connected only means joined, without the prefix that means between. Disconnected means not joined any more, and reconnected means joined again.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.verb-suffixes-ate-ise-ify-en",
    ask: "Which verb means this?",
    hint: "The endings -ate, -ise, -ify and -en turn nouns and adjectives into verbs, like simplify and widen.",
    questions: [
      buildClueQuestion(
        "to make simple",
        "simplify",
        ["simpler", "simply", "simplicity"],
        {
          whyRight:
            "The suffix ify turns the adjective simple into a verb meaning to make simple. You might simplify a fraction.",
          whyNot:
            "Simpler is a comparative adjective meaning more simple, and simply is an adverb. Simplicity is a noun, the name for being simple. None of them is a verb for an action.",
        },
      ),
      buildClueQuestion(
        "to make clear",
        "clarify",
        ["clearer", "clearly", "clarity"],
        {
          whyRight:
            "The suffix ify makes a verb that means to make something so. Clarify means to make clear, and the spelling changes from clear to clar.",
          whyNot:
            "Clearer is a comparative adjective, and clearly is an adverb meaning in a clear way. Clarity is a noun, the quality of being clear. The clue needs a verb.",
        },
      ),
      buildClueQuestion(
        "to make pure",
        "purify",
        ["purer", "purely", "purity"],
        {
          whyRight:
            "The suffix ify turns the adjective pure into a verb. To purify water is to make it pure by taking the dirt out.",
          whyNot:
            "Purer is an adjective that compares, and purely is an adverb. Purity is a noun, the name for being pure. The clue describes an action, so it needs a verb.",
        },
      ),
      buildClueQuestion(
        "to make solid",
        "solidify",
        ["solidly", "solidity", "solids"],
        {
          whyRight:
            "The suffix ify turns solid into a verb meaning to make or become solid. Melted wax solidifies as it cools.",
          whyNot:
            "Solidly is an adverb meaning in a firm way. Solidity is the noun for being solid, and solids are materials that keep their shape. None of these is an action.",
        },
      ),
      buildClueQuestion(
        "to fill with terror",
        "terrify",
        ["terror", "terrible", "terribly"],
        {
          whyRight:
            "The suffix ify turns the noun terror into a verb. To terrify someone is to fill them with terror.",
          whyNot:
            "Terror is the noun for the feeling itself. Terrible is an adjective meaning very bad, and terribly is its adverb. Only a verb can match a clue that says to fill.",
        },
      ),
      buildClueQuestion("to make wide", "widen", ["wider", "widely", "width"], {
        whyRight:
          "The suffix en turns the adjective wide into a verb. To widen a road is to make it wide or wider.",
        whyNot:
          "Wider is a comparative adjective, used to compare two things. Widely is an adverb, and width is the noun for how wide something is. The clue needs a verb.",
      }),
      buildClueQuestion(
        "to make dark",
        "darken",
        ["darker", "darkly", "darkness"],
        {
          whyRight:
            "The suffix en turns the adjective dark into a verb. Clouds can darken the sky, which means they make it dark.",
          whyNot:
            "Darker is a comparative adjective and darkly is an adverb. Darkness is also linked to dark, but its suffix ness makes a noun rather than a verb.",
        },
      ),
      buildClueQuestion(
        "to make short",
        "shorten",
        ["shorter", "shortly", "shortage"],
        {
          whyRight:
            "The suffix en turns the adjective short into a verb. To shorten a rope is to make it short or shorter.",
          whyNot:
            "Shorter is an adjective that compares lengths. Shortly is an adverb that usually means soon, and a shortage is a noun meaning there is not enough of something.",
        },
      ),
      buildClueQuestion(
        "to make tight",
        "tighten",
        ["tighter", "tightly", "tightness"],
        {
          whyRight:
            "The suffix en turns the adjective tight into a verb. When you tighten a knot, you make it tight.",
          whyNot:
            "Tighter is a comparative adjective and tightly is an adverb, as in hold on tightly. Tightness is the noun for being tight. None of them names the action.",
        },
      ),
      buildClueQuestion(
        "to make sharp",
        "sharpen",
        ["sharper", "sharply", "sharpness"],
        {
          whyRight:
            "The suffix en turns the adjective sharp into a verb. You sharpen a pencil to make its point sharp.",
          whyNot:
            "Sharper is a comparative adjective, and sharply is an adverb meaning in a sharp way. Sharpness is a noun, because it ends in the suffix ness.",
        },
      ),
      buildClueQuestion(
        "to make modern",
        "modernise",
        ["modernity", "modernism", "modernly"],
        {
          whyRight:
            "The suffix ise turns the adjective modern into a verb. To modernise a kitchen is to make it modern.",
          whyNot:
            "Modernity is a noun for being modern, and modernism is a noun for a style of art and ideas. Modernly is an adverb. The clue asks for something you do.",
        },
      ),
      buildClueQuestion(
        "to give a summary",
        "summarise",
        ["summary", "summaries", "summarily"],
        {
          whyRight:
            "The suffix ise turns the noun summary into a verb, and the y is dropped. To summarise a story is to give its main points.",
          whyNot:
            "A summary is the short version itself, and summaries is the plural of that noun. Summarily is an adverb meaning quickly and without the usual steps. None is a verb.",
        },
      ),
      buildClueQuestion(
        "to sort into categories",
        "categorise",
        ["category", "categories", "categorical"],
        {
          whyRight:
            "The suffix ise turns the noun category into a verb, and the y is dropped. To categorise things is to sort them into groups.",
          whyNot:
            "A category is one group, and categories are several, so both are nouns. Categorical is an adjective that usually means completely definite. The clue needs a verb for sorting.",
        },
      ),
      buildClueQuestion(
        "to say sorry",
        "apologise",
        ["apology", "apologies", "apologetic"],
        {
          whyRight:
            "The suffix ise turns the noun apology into a verb, and the y is dropped. To apologise is to say sorry.",
          whyNot:
            "An apology is the message itself, and apologies is its plural, so both are nouns. Apologetic is an adjective that describes someone who is sorry.",
        },
      ),
      buildClueQuestion(
        "to make active",
        "activate",
        ["activity", "actively", "activist"],
        {
          whyRight:
            "The suffix ate turns the adjective active into a verb. To activate an alarm is to make it active, or switch it on.",
          whyNot:
            "Activity is a noun for something you do, and actively is an adverb. An activist is a person who campaigns for change. None of them means to make active.",
        },
      ),
      buildClueQuestion(
        "to give someone a motive",
        "motivate",
        ["motive", "motivation", "motivator"],
        {
          whyRight:
            "The suffix ate turns the noun motive into a verb. A motive is a reason for acting, so to motivate someone is to give them that reason.",
          whyNot:
            "A motive is the reason itself, and motivation is the wish to do something. A motivator is a person or thing that gives you a reason. All three are nouns, not verbs.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.hyphens-after-prefixes",
    ask: "Which word means this?",
    hint: "A hyphen after a prefix can change the meaning, like re-cover (cover again) and recover (get better).",
    questions: [
      buildClueQuestion(
        "to cover again",
        "re-cover",
        ["recover", "covered", "uncover"],
        {
          whyRight:
            "The prefix re means again, so re-cover means to cover again, as in re-cover a chair. The hyphen keeps it separate from recover, which has another meaning.",
          whyNot:
            "Recover, without a hyphen, means to get better or to get something back. Covered is a past tense with no sense of again, and uncover means to take a cover off.",
        },
      ),
      buildClueQuestion(
        "to sign again",
        "re-sign",
        ["resign", "signed", "design"],
        {
          whyRight:
            "The hyphen separates the prefix re, meaning again, from the verb sign. A player who re-signs for a club signs a new contract.",
          whyNot:
            "Resign, without a hyphen, means to give up a job, which is almost the opposite. Signed is a past tense that doesn't show repetition, and design means to plan how something will look.",
        },
      ),
      buildClueQuestion(
        "to form again",
        "re-form",
        ["reform", "formed", "deform"],
        {
          whyRight:
            "The hyphen shows that re simply means again here. A band that splits up and gets back together has re-formed.",
          whyNot:
            "Reform, without a hyphen, means to improve something by changing it. Formed is a past tense with no sense of again, and deform means to spoil the shape of something.",
        },
      ),
      buildClueQuestion(
        "to press again",
        "re-press",
        ["repress", "pressed", "impress"],
        {
          whyRight:
            "The hyphen shows that the prefix re, meaning again, has been added to press. You might re-press a button or re-press a creased shirt.",
          whyNot:
            "Repress, without a hyphen, means to hold back feelings or control people by force. Pressed is a past tense with no sense of again, and impress means to make someone admire you.",
        },
      ),
      buildClueQuestion(
        "to sort again",
        "re-sort",
        ["resort", "sorted", "assort"],
        {
          whyRight:
            "The hyphen marks re as a prefix meaning again, so re-sort means to sort again. You could re-sort a list into a new order.",
          whyNot:
            "Resort, without a hyphen, is a holiday place, or part of the phrase resort to. Sorted is a past tense with no sense of again, and assort means to arrange into groups.",
        },
      ),
      buildClueQuestion(
        "to enter again",
        "re-enter",
        ["renter", "entered", "entrance"],
        {
          whyRight:
            "The prefix re means again. The hyphen also separates two letter es, which makes re-enter easier to read.",
          whyNot:
            "A renter is a person who pays to use something. Entered is a past tense with no sense of again. An entrance is the place where you go in, so it is a noun rather than a verb.",
        },
      ),
      buildClueQuestion(
        "to elect again",
        "re-elect",
        ["select", "elected", "elector"],
        {
          whyRight:
            "The prefix re means again, so to re-elect a leader is to vote for them again. The hyphen separates two letter es that would otherwise sit side by side.",
          whyNot:
            "Select means to choose, but it contains no prefix meaning again. Elected is a past tense that doesn't show a repeat. An elector is a person who can vote.",
        },
      ),
      buildClueQuestion(
        "to examine again",
        "re-examine",
        ["examine", "examiner", "examined"],
        {
          whyRight:
            "The prefix re means again, so re-examine means to look closely once more. The hyphen keeps the e of re apart from the e of examine.",
          whyNot:
            "Examine means to look closely, but only once. An examiner is a person who tests or inspects, and examined is a past tense. None of them has the prefix that means again.",
        },
      ),
      buildClueQuestion(
        "to work together",
        "co-operate",
        ["operate", "operator", "operated"],
        {
          whyRight:
            "The prefix co means together, and operate means to work. The hyphen separates two letter os. Many people now also write it as cooperate.",
          whyNot:
            "Operate means to work or run something, without the idea of together. An operator is a person who runs a machine, and operated is a past tense.",
        },
      ),
      buildClueQuestion(
        "to organise people to work together",
        "co-ordinate",
        ["subordinate", "inordinate", "ordinal"],
        {
          whyRight:
            "The prefix co means together. To co-ordinate a team is to organise its people so that their work fits together, and the hyphen keeps the two letter os apart.",
          whyNot:
            "Subordinate means lower in rank, because sub means under. Inordinate means far too much. Ordinal describes numbers that show position, such as first and second.",
        },
      ),
      buildClueQuestion(
        "to own together",
        "co-own",
        ["owner", "disown", "owned"],
        {
          whyRight:
            "The prefix co means together, so people who co-own a boat share it. Without the hyphen, coown would be very hard to read.",
          whyNot:
            "An owner may own something alone, and the word is a noun. Disown means to say you no longer have any link with someone. Owned is a past tense with no idea of sharing.",
        },
      ),
      buildClueQuestion(
        "someone who writes a book with you",
        "co-author",
        ["authority", "authorise", "authored"],
        {
          whyRight:
            "The prefix co means together or jointly. A co-author shares the writing of a book with another author.",
          whyNot:
            "Authority means the power to make decisions, and authorise means to give official permission. Authored means wrote, so it is a verb. None of them names a writing partner.",
        },
      ),
      buildClueQuestion(
        "someone who works with you",
        "co-worker",
        ["workshop", "worked", "workload"],
        {
          whyRight:
            "The prefix co means together, so a co-worker is someone who works alongside you. The hyphen also stops readers from seeing the word cow at the start.",
          whyNot:
            "A workshop is a place where things are made or a session for learning skills. Worked is a past tense, and a workload is the amount of work to be done. None of them is a person.",
        },
      ),
      buildClueQuestion(
        "a captain who shares the job",
        "co-captain",
        ["captaincy", "captained", "captains"],
        {
          whyRight:
            "The prefix co means together or jointly. Two co-captains share the job of leading one team.",
          whyNot:
            "Captaincy is the job of being captain. Captained is a past tense meaning led. Captains means more than one captain, but they could each lead a different team.",
        },
      ),
      buildClueQuestion(
        "to edit again",
        "re-edit",
        ["edited", "editor", "edition"],
        {
          whyRight:
            "The prefix re means again, so to re-edit a film is to edit it again. The hyphen separates the two letter es, so the word is easy to read.",
          whyNot:
            "Edited is a past tense that doesn't show a repeat. An editor is the person who does the job, and an edition is one version of a book or newspaper.",
        },
      ),
    ],
  },
};
