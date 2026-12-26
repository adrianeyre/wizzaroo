import {
  buildWordSumQuestion,
  type EnglishGameContent,
} from "./english-questions.js";

export const suffixPotions: EnglishGameContent = {
  1: {
    skillId: "english.suffixes-ing-ed-er-est",
    ask: "Add the ending. Which spelling is right?",
    hint: "For these words, just add the ending and keep the word the same.",
    questions: [
      buildWordSumQuestion(
        ["hunt", "ing"],
        "hunting",
        ["huntting", "hunteing", "huntin"],
        {
          whyRight:
            "Hunt ends with two consonants, n and t. So we keep hunt the same and add ing.",
          whyNot:
            "The spelling huntting has an extra t. The spelling hunteing has an extra e. The spelling huntin has lost its g.",
        },
      ),
      buildWordSumQuestion(
        ["jump", "ed"],
        "jumped",
        ["jumpt", "jumpped", "jumpd"],
        {
          whyRight:
            "Jump stays the same. We just add ed. It sounds like jumpt, but we write ed.",
          whyNot:
            "The spelling jumpt has a t for the sound we hear. The spelling jumpped has an extra p. The spelling jumpd has no e.",
        },
      ),
      buildWordSumQuestion(
        ["quick", "er"],
        "quicker",
        ["quickker", "quikker", "quickor"],
        {
          whyRight: "Quick stays the same. We keep the ck and just add er.",
          whyNot:
            "The spelling quickker has an extra k. The spelling quikker has lost its c. The spelling quickor ends in or, not er.",
        },
      ),
      buildWordSumQuestion(
        ["fast", "est"],
        "fastest",
        ["fastist", "fasttest", "fastst"],
        {
          whyRight:
            "Fast stays the same. We just add est. Fast and est make fastest.",
          whyNot:
            "The spelling fastist ends in ist, not est. The spelling fasttest has an extra t. The spelling fastst has no e.",
        },
      ),
      buildWordSumQuestion(
        ["buzz", "ing"],
        "buzzing",
        ["buzing", "buzzzing", "buzzeing"],
        {
          whyRight:
            "Buzz already has two letter zs. We keep them both and just add ing.",
          whyNot:
            "The spelling buzing has only one z. The spelling buzzzing has three. The spelling buzzeing has an extra e.",
        },
      ),
      buildWordSumQuestion(
        ["help", "ed"],
        "helped",
        ["helpt", "helpped", "helpd"],
        {
          whyRight:
            "Help stays the same. We just add ed. The end sounds like t, but we write ed.",
          whyNot:
            "The spelling helpt has a t for the sound we hear. The spelling helpped has an extra p. The spelling helpd has no e.",
        },
      ),
      buildWordSumQuestion(
        ["play", "ing"],
        "playing",
        ["plaing", "playying", "playin"],
        {
          whyRight: "Play stays the same. We keep the y and just add ing.",
          whyNot:
            "The spelling plaing has lost its y. The spelling playying has two letter ys. The spelling playin has lost its g.",
        },
      ),
      buildWordSumQuestion(
        ["long", "er"],
        "longer",
        ["longger", "longor", "lonnger"],
        {
          whyRight:
            "Long stays the same. We just add er. A longer snake has more length.",
          whyNot:
            "The spelling longger has an extra g. The spelling longor ends in or, not er. The spelling lonnger has an extra n.",
        },
      ),
      buildWordSumQuestion(
        ["old", "est"],
        "oldest",
        ["oldist", "olddest", "oldst"],
        {
          whyRight:
            "Old stays the same. We just add est. The oldest child has the most birthdays.",
          whyNot:
            "The spelling oldist ends in ist, not est. The spelling olddest has an extra d. The spelling oldst has no e.",
        },
      ),
      buildWordSumQuestion(
        ["sing", "ing"],
        "singing",
        ["singging", "singin", "singeing"],
        {
          whyRight:
            "Sing stays the same. We just add ing. So we see ing two times in singing.",
          whyNot:
            "The spelling singging has an extra g. The spelling singin has lost its last g. The spelling singeing has an extra e.",
        },
      ),
      buildWordSumQuestion(
        ["fish", "ed"],
        "fished",
        ["fisht", "fishhed", "fishd"],
        {
          whyRight:
            "Fish stays the same. We just add ed. The end sounds like t, but we write ed.",
          whyNot:
            "The spelling fisht has a t for the sound we hear. The spelling fishhed has an extra h. The spelling fishd has no e.",
        },
      ),
      buildWordSumQuestion(
        ["cold", "er"],
        "colder",
        ["coldder", "coldor", "colda"],
        {
          whyRight:
            "Cold stays the same. We just add er. Ice is colder than milk.",
          whyNot:
            "The spelling coldder has an extra d. The spelling coldor ends in or. The spelling colda ends in a. We need er.",
        },
      ),
      buildWordSumQuestion(
        ["small", "est"],
        "smallest",
        ["smalest", "smallist", "smallst"],
        {
          whyRight:
            "Small stays the same. We keep both letter ls and just add est.",
          whyNot:
            "The spelling smalest has only one l. The spelling smallist ends in ist, not est. The spelling smallst has no e.",
        },
      ),
      buildWordSumQuestion(
        ["rest", "ing"],
        "resting",
        ["restting", "resteing", "restin"],
        {
          whyRight:
            "Rest ends with two consonants, s and t. So we keep rest the same and add ing.",
          whyNot:
            "The spelling restting has an extra t. The spelling resteing has an extra e. The spelling restin has lost its g.",
        },
      ),
      buildWordSumQuestion(
        ["thick", "est"],
        "thickest",
        ["thikest", "thickist", "thickst"],
        {
          whyRight: "Thick stays the same. We keep the ck and just add est.",
          whyNot:
            "The spelling thikest has lost its c. The spelling thickist ends in ist, not est. The spelling thickst has no e.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.suffix-spelling-rules",
    ask: "Add the suffix. Which spelling is right?",
    hint: "Drop a final e, double a short vowel's last letter, or change y to i.",
    questions: [
      buildWordSumQuestion(
        ["hike", "ing"],
        "hiking",
        ["hikeing", "hikking", "hikying"],
        {
          whyRight:
            "Hike ends in e. We drop the e before adding ing, so hike becomes hiking.",
          whyNot:
            "The spelling hikeing keeps the e. The spelling hikking has a double k, but the i in hike is long, so we don't double. The spelling hikying has a y that isn't needed.",
        },
      ),
      buildWordSumQuestion(
        ["pat", "ing"],
        "patting",
        ["pating", "pateing", "pattin"],
        {
          whyRight:
            "Pat has a short vowel sound and ends in one t. We double the t, then add ing.",
          whyNot:
            "The spelling pating has only one t, so the a would sound long. The spelling pateing has an extra e as well. The spelling pattin has lost the g from ing.",
        },
      ),
      buildWordSumQuestion(
        ["big", "est"],
        "biggest",
        ["bigest", "biggist", "bigiest"],
        {
          whyRight:
            "Big has a short vowel sound and ends in one g. We double the g, then add est.",
          whyNot:
            "The spelling bigest has only one g. The spelling biggist ends in ist instead of est. The spelling bigiest has an i, but big doesn't end in y.",
        },
      ),
      buildWordSumQuestion(["cry", "ed"], "cried", ["cryed", "cryd", "creid"], {
        whyRight:
          "Cry ends in y, with the consonant r before it. We change the y to i, then add ed.",
        whyNot:
          "The spelling cryed keeps the y. The spelling cryd keeps the y and has no e. The spelling creid has the i and e the wrong way round.",
      }),
      buildWordSumQuestion(
        ["happy", "er"],
        "happier",
        ["happyer", "happer", "happiar"],
        {
          whyRight:
            "Happy ends in y, with the consonant p before it. We change the y to i, then add er.",
          whyNot:
            "The spelling happyer keeps the y. The spelling happer has lost the y without putting in an i. The spelling happiar ends in ar instead of er.",
        },
      ),
      buildWordSumQuestion(
        ["copy", "es"],
        "copies",
        ["copys", "copyes", "copis"],
        {
          whyRight:
            "Copy ends in y, with the consonant p before it. We change the y to i, then add es.",
          whyNot:
            "The spelling copys just adds s to the y. The spelling copyes keeps the y as well as adding es. The spelling copis has lost the e.",
        },
      ),
      buildWordSumQuestion(
        ["enjoy", "ment"],
        "enjoyment",
        ["enjoiment", "enjoyement", "enjoymint"],
        {
          whyRight:
            "Enjoy ends in y, but there is a vowel, o, before it. So the y stays and we just add ment.",
          whyNot:
            "The spelling enjoiment changes the y to i, but we only do that after a consonant. The spelling enjoyement has an extra e. The spelling enjoymint ends in mint.",
        },
      ),
      buildWordSumQuestion(
        ["sad", "ness"],
        "sadness",
        ["sadnes", "saddness", "sadniss"],
        {
          whyRight:
            "The suffix ness starts with a consonant, so sad doesn't change. We just add ness, with two letter ss at the end.",
          whyNot:
            "The spelling sadnes has only one s at the end. The spelling saddness has a double d that isn't needed. The spelling sadniss has an i where the e should be.",
        },
      ),
      buildWordSumQuestion(
        ["care", "ful"],
        "careful",
        ["carefull", "carful", "carefel"],
        {
          whyRight:
            "The suffix ful starts with a consonant, so care keeps its e. The suffix ful has just one l.",
          whyNot:
            "The spelling carefull has two letter ls, like the word full, but the suffix has one. The spelling carful has lost the e from care. The spelling carefel has an e instead of u.",
        },
      ),
      buildWordSumQuestion(
        ["hope", "less"],
        "hopeless",
        ["hopless", "hopeles", "hopeliss"],
        {
          whyRight:
            "The suffix less starts with a consonant, so hope keeps its e. Then we add less, with two letter ss.",
          whyNot:
            "The spelling hopless has lost the e, so it would sound like hop. The spelling hopeles has only one s at the end. The spelling hopeliss has an i instead of an e.",
        },
      ),
      buildWordSumQuestion(
        ["bad", "ly"],
        "badly",
        ["baddly", "badley", "badlly"],
        {
          whyRight:
            "The suffix ly starts with a consonant, so bad doesn't change. We just add ly.",
          whyNot:
            "The spelling baddly has a double d that isn't needed. The spelling badley has an extra e. The spelling badlly has an extra l.",
        },
      ),
      buildWordSumQuestion(
        ["shine", "y"],
        "shiny",
        ["shiney", "shinie", "shinnie"],
        {
          whyRight:
            "Shine ends in e. We drop the e before adding y, so shine becomes shiny.",
          whyNot:
            "The spelling shiney keeps the e. The spelling shinie ends in ie instead of y. The spelling shinnie has that ending too, and an extra n.",
        },
      ),
      buildWordSumQuestion(
        ["run", "er"],
        "runner",
        ["runer", "runnor", "runnar"],
        {
          whyRight:
            "Run has a short vowel sound and ends in one n. We double the n, then add er.",
          whyNot:
            "The spelling runer has only one n. The spelling runnor ends in or and runnar ends in ar. They sound the same as er, but the ending here is er.",
        },
      ),
      buildWordSumQuestion(
        ["late", "est"],
        "latest",
        ["lateest", "lattest", "latist"],
        {
          whyRight:
            "Late ends in e. We drop that e before adding est, so there is only one e in the ending.",
          whyNot:
            "The spelling lateest keeps both letter es. The spelling lattest has a double t, but the a in late is long. The spelling latist ends in ist instead of est.",
        },
      ),
      buildWordSumQuestion(
        ["hurry", "ed"],
        "hurried",
        ["hurryed", "huried", "hurrid"],
        {
          whyRight:
            "Hurry ends in y, with the consonant r before it. We change the y to i, then add ed.",
          whyNot:
            "The spelling hurryed keeps the y. The spelling huried has lost one r from hurry. The spelling hurrid has lost the e from ed.",
        },
      ),
      buildWordSumQuestion(
        ["merry", "ment"],
        "merriment",
        ["merryment", "merrimint", "merement"],
        {
          whyRight:
            "Merry ends in y, with the consonant r before it. The y changes to i, then we add ment. Merriment means fun and laughter.",
          whyNot:
            "The spelling merryment keeps the y. The spelling merrimint ends in mint instead of ment. The spelling merement has lost an r and has e instead of i.",
        },
      ),
      buildWordSumQuestion(
        ["happy", "ness"],
        "happiness",
        ["happyness", "happiniss", "hapiness"],
        {
          whyRight:
            "Happy ends in y, with the consonant p before it. We change the y to i, then add ness.",
          whyNot:
            "The spelling happyness keeps the y. The spelling happiniss has an i instead of the e in ness. The spelling hapiness has lost one p from happy.",
        },
      ),
      buildWordSumQuestion(["hop", "ed"], "hopped", ["hoped", "hopt", "hopd"], {
        whyRight:
          "Hop has a short vowel sound and ends in one p. We double the p, then add ed.",
        whyNot:
          "Hoped is a real word, but it comes from hope, not hop. The spelling hopt has a t for the sound we hear. The spelling hopd has only one p and no e.",
      }),
    ],
  },
  3: {
    skillId: "english.suffixes-ly-ation-and-doubling",
    ask: "Add the suffix. Which spelling is right?",
    hint: "Double the last letter only when the end of the word is stressed, like beGIN.",
    questions: [
      buildWordSumQuestion(
        ["happy", "ly"],
        "happily",
        ["happyly", "happaly", "happly"],
        {
          whyRight:
            "Happy ends in y after a consonant, so the y changes to i. Then we add the suffix ly, which turns the adjective into an adverb.",
          whyNot:
            "The spelling happyly keeps the y. The spelling happaly has an a where the i should be. The spelling happly drops the y but puts no i in its place.",
        },
      ),
      buildWordSumQuestion(
        ["gentle", "ly"],
        "gently",
        ["gentlely", "gentley", "gentily"],
        {
          whyRight:
            "Gentle ends in le. When we add the suffix ly to a word like this, the le comes off, so gentle becomes gently.",
          whyNot:
            "The spelling gentlely keeps the le as well as adding ly. The spelling gentley has an e that isn't needed. The spelling gentily has an extra i in the middle.",
        },
      ),
      buildWordSumQuestion(
        ["basic", "ly"],
        "basically",
        ["basicly", "basicaly", "basiclly"],
        {
          whyRight:
            "Basic ends in ic. Most words ending in ic take ally instead of just ly, so basic becomes basically.",
          whyNot:
            "The spelling basicly adds only ly, which is how it can sound when we say it. The spelling basicaly has just one l. The spelling basiclly has lost the a.",
        },
      ),
      buildWordSumQuestion(
        ["inform", "ation"],
        "information",
        ["informition", "infomation", "informasion"],
        {
          whyRight:
            "Inform ends in a consonant, so it doesn't change. We just add the suffix ation, which turns the verb into a noun.",
          whyNot:
            "The spelling informition has an i where the a should be. The spelling infomation has lost the r from inform. The spelling informasion ends in sion instead of tion.",
        },
      ),
      buildWordSumQuestion(
        ["admire", "ation"],
        "admiration",
        ["admireation", "admiretion", "admirasion"],
        {
          whyRight:
            "Admire ends in e, and the suffix ation starts with a vowel. So we drop the e before we add ation.",
          whyNot:
            "The spelling admireation keeps the e. The spelling admiretion has an e where the a should be. The spelling admirasion ends in sion instead of tion.",
        },
      ),
      buildWordSumQuestion(
        ["prepare", "ation"],
        "preparation",
        ["prepareation", "preperation", "prepairation"],
        {
          whyRight:
            "Prepare ends in e, and the suffix ation starts with a vowel. We drop the e and keep the ar from prepare.",
          whyNot:
            "The spelling prepareation keeps the e. The spelling preperation has er in the middle instead of the ar from prepare. The spelling prepairation uses the letters in pair.",
        },
      ),
      buildWordSumQuestion(
        ["begin", "ing"],
        "beginning",
        ["begining", "beginnig", "beginneing"],
        {
          whyRight:
            "We stress the end of begin when we say it: beGIN. That means we double the n before adding ing.",
          whyNot:
            "The spelling begining has only one n in the middle. The spelling beginnig has lost the last n from ing. The spelling beginneing has an extra e.",
        },
      ),
      buildWordSumQuestion(
        ["forget", "ing"],
        "forgetting",
        ["forgeting", "forgettin", "forgetteing"],
        {
          whyRight:
            "We stress the end of forget when we say it: forGET. That means we double the t before adding ing.",
          whyNot:
            "The spelling forgeting has only one t. The spelling forgettin has lost the g from ing. The spelling forgetteing has an extra e.",
        },
      ),
      buildWordSumQuestion(
        ["regret", "ing"],
        "regretting",
        ["regreting", "regretin", "reggretting"],
        {
          whyRight:
            "We stress the end of regret when we say it: reGRET. That means we double the t before adding ing.",
          whyNot:
            "The spelling regreting has only one t. The spelling regretin has one t and no g at the end. The spelling reggretting doubles the first g as well, but only the last letter doubles.",
        },
      ),
      buildWordSumQuestion(
        ["admit", "ed"],
        "admitted",
        ["admited", "addmitted", "admittid"],
        {
          whyRight:
            "We stress the end of admit when we say it: adMIT. That means we double the t before adding ed.",
          whyNot:
            "The spelling admited has only one t. The spelling addmitted doubles the d, which isn't at the end of the word. The spelling admittid ends in id instead of ed.",
        },
      ),
      buildWordSumQuestion(
        ["garden", "ing"],
        "gardening",
        ["gardenning", "gardining", "gardenin"],
        {
          whyRight:
            "We stress the start of garden: GARden. The end isn't stressed, so the n stays single and we just add ing.",
          whyNot:
            "The spelling gardenning doubles the n, which only happens when the end of the word is stressed. The spelling gardining changes the e to i. The spelling gardenin has lost its last g.",
        },
      ),
      buildWordSumQuestion(
        ["limit", "ed"],
        "limited",
        ["limitted", "limmited", "limitid"],
        {
          whyRight:
            "We stress the start of limit: LIMit. The end isn't stressed, so the t stays single and we just add ed.",
          whyNot:
            "The spelling limitted doubles the t, which only happens when the end of the word is stressed. The spelling limmited has an extra m. The spelling limitid ends in id instead of ed.",
        },
      ),
      buildWordSumQuestion(
        ["visit", "ed"],
        "visited",
        ["visitted", "vissited", "visitid"],
        {
          whyRight:
            "We stress the start of visit: VISit. The end isn't stressed, so the t stays single and we just add ed.",
          whyNot:
            "The spelling visitted doubles the t, which only happens when the end of the word is stressed. The spelling vissited has an extra s. The spelling visitid ends in id instead of ed.",
        },
      ),
      buildWordSumQuestion(
        ["target", "ed"],
        "targeted",
        ["targetted", "targited", "targetid"],
        {
          whyRight:
            "We stress the start of target: TARget. The end isn't stressed, so the t stays single and we just add ed.",
          whyNot:
            "The spelling targetted doubles the t, which only happens when the end of the word is stressed. The spelling targited changes the e to i. The spelling targetid ends in id.",
        },
      ),
      buildWordSumQuestion(
        ["usual", "ly"],
        "usually",
        ["usualy", "usully", "usualley"],
        {
          whyRight:
            "Usual already ends in l. We keep that l and add the suffix ly, so the word has a double l.",
          whyNot:
            "The spelling usualy has only one l, so either usual or ly has lost a letter. The spelling usully has lost the a from usual. The spelling usualley has an extra e.",
        },
      ),
      buildWordSumQuestion(
        ["frantic", "ly"],
        "frantically",
        ["franticly", "franticaly", "frantickly"],
        {
          whyRight:
            "Frantic ends in ic. Most words ending in ic take ally instead of just ly, so frantic becomes frantically.",
          whyNot:
            "The spelling franticly adds only ly. The spelling franticaly has just one l. The spelling frantickly has a k that isn't needed, as well as a missing al.",
        },
      ),
      buildWordSumQuestion(
        ["sudden", "ly"],
        "suddenly",
        ["suddenley", "sudenly", "suddently"],
        {
          whyRight:
            "Sudden ends in a consonant, so it stays the same. We just add ly, and the adverb means in a sudden way.",
          whyNot:
            "The spelling suddenley has an extra e. The spelling sudenly has lost one d from sudden. The spelling suddently has a t that isn't in either part.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.suffixes-ous-tion-sion-cian",
    ask: "Add the ending. Which spelling is right?",
    hint: "Look at how the root ends: t gives -tion, d gives -sion, ss gives -ssion and c gives -cian.",
    questions: [
      buildWordSumQuestion(
        ["poison", "ous"],
        "poisonous",
        ["poisonus", "poisonious", "poisenous"],
        {
          whyRight:
            "The root word poison is complete, so the suffix ous is added with no change. The suffix makes an adjective meaning full of poison.",
          whyNot:
            "The spelling poisonus has lost the o from ous. The spelling poisonious has an extra i. The spelling poisenous changes the second o of poison to an e.",
        },
      ),
      buildWordSumQuestion(
        ["danger", "ous"],
        "dangerous",
        ["dangerus", "dangeros", "dangerious"],
        {
          whyRight:
            "The root word danger is complete, so the suffix ous is added with no change. It makes an adjective meaning full of danger.",
          whyNot:
            "The spelling dangerus has lost the o from ous, and dangeros has lost the u. The spelling dangerious has an extra i that isn't in either part.",
        },
      ),
      buildWordSumQuestion(
        ["mountain", "ous"],
        "mountainous",
        ["mountanous", "mountainus", "mountainious"],
        {
          whyRight:
            "The root word mountain is complete, so the suffix ous is added with no change. A mountainous country has many mountains.",
          whyNot:
            "The spelling mountanous has lost the i from mountain. The spelling mountainus has lost the o from ous. The spelling mountainious has an extra i.",
        },
      ),
      buildWordSumQuestion(
        ["fame", "ous"],
        "famous",
        ["fameous", "famus", "famious"],
        {
          whyRight:
            "Fame ends in e and the suffix ous starts with a vowel. We drop the e, so fame becomes famous.",
          whyNot:
            "The spelling fameous keeps the e. The spelling famus has lost the o from ous. The spelling famious has an i that isn't in either part.",
        },
      ),
      buildWordSumQuestion(
        ["courage", "ous"],
        "courageous",
        ["couragous", "courageus", "curageous"],
        {
          whyRight:
            "Courage ends in ge, and the e keeps the g soft, as in gem. We keep that e before adding ous.",
          whyNot:
            "The spelling couragous drops the e, so the g would look hard, as in gold. The spelling courageus has lost the o from ous. The spelling curageous has lost the first o of courage.",
        },
      ),
      buildWordSumQuestion(
        ["outrage", "ous"],
        "outrageous",
        ["outragous", "outrageus", "outragious"],
        {
          whyRight:
            "Outrage ends in ge, and the e keeps the g soft. We keep that e before adding ous. Outrageous means shocking.",
          whyNot:
            "The spelling outragous drops the e, so the g would look hard, as in gold. The spelling outrageus has lost the o from ous. The spelling outragious has an i in place of the e.",
        },
      ),
      buildWordSumQuestion(
        ["vary", "ous"],
        "various",
        ["varyous", "varius", "variouse"],
        {
          whyRight:
            "Vary ends in a consonant and then y, so the y changes to i before the suffix ous. Various means several different kinds.",
          whyNot:
            "The spelling varyous keeps the y. The spelling varius has lost the o from ous. The spelling variouse has an extra e at the end.",
        },
      ),
      buildWordSumQuestion(
        ["humour", "ous"],
        "humorous",
        ["humourous", "humerous", "humorus"],
        {
          whyRight:
            "When we add ous to humour, the our changes to or. So the first u in the ending of the root disappears: humorous.",
          whyNot:
            "The spelling humourous keeps the u of humour, which is an easy slip. The spelling humerous has an e where the o should be. The spelling humorus has lost the o from ous.",
        },
      ),
      buildWordSumQuestion(
        ["invent", "ion"],
        "invention",
        ["invension", "inventsion", "invenshun"],
        {
          whyRight:
            "Invent ends in t, so the ending is spelt tion. The t belongs to the root word, and we simply add ion.",
          whyNot:
            "The spelling invension uses sion, which suits roots ending in d, like expand. The spelling inventsion has an extra s. The spelling invenshun is written just as it sounds.",
        },
      ),
      buildWordSumQuestion(
        ["expand", "sion"],
        "expansion",
        ["expandsion", "expantion", "expanssion"],
        {
          whyRight:
            "Expand ends in d. The d is dropped and the ending is spelt sion, so expand becomes expansion.",
          whyNot:
            "The spelling expandsion keeps the d as well. The spelling expantion uses tion, which suits roots ending in t. The spelling expanssion has an extra s.",
        },
      ),
      buildWordSumQuestion(
        ["extend", "sion"],
        "extension",
        ["extention", "extendsion", "extenssion"],
        {
          whyRight:
            "Extend ends in d. The d is dropped and the ending is spelt sion, so extend becomes extension.",
          whyNot:
            "The spelling extention uses tion, which suits roots ending in t. The spelling extendsion keeps the d as well as adding sion. The spelling extenssion has an extra s.",
        },
      ),
      buildWordSumQuestion(
        ["comprehend", "sion"],
        "comprehension",
        ["comprehention", "comprehendsion", "comprehenssion"],
        {
          whyRight:
            "Comprehend ends in d. The d is dropped and the ending is spelt sion. Comprehension means understanding.",
          whyNot:
            "The spelling comprehention uses tion, which suits roots ending in t. The spelling comprehendsion keeps the d as well as adding sion. The spelling comprehenssion has an extra s.",
        },
      ),
      buildWordSumQuestion(
        ["discuss", "ion"],
        "discussion",
        ["discusion", "discustion", "discusssion"],
        {
          whyRight:
            "Discuss ends in ss. We keep both letters and add ion, so the ending is spelt ssion.",
          whyNot:
            "The spelling discusion has lost one s. The spelling discustion has a t in place of one s, but the root has no t. The spelling discusssion has three letter ss in a row.",
        },
      ),
      buildWordSumQuestion(
        ["express", "ion"],
        "expression",
        ["expresion", "expretion", "expressian"],
        {
          whyRight:
            "Express ends in ss. We keep both letters and add ion, so the ending is spelt ssion.",
          whyNot:
            "The spelling expresion has lost one s. The spelling expretion replaces the ss with a t. The spelling expressian ends in ian, which is mostly for people's jobs, like musician.",
        },
      ),
      buildWordSumQuestion(
        ["music", "ian"],
        "musician",
        ["musicion", "musition", "musicain"],
        {
          whyRight:
            "Music ends in c, so we add ian and the ending is spelt cian. This ending often names a person, and a musician plays music.",
          whyNot:
            "The spelling musicion ends in ion instead of ian. The spelling musition has lost the c of music. The spelling musicain has the a and i the wrong way round.",
        },
      ),
      buildWordSumQuestion(
        ["magic", "ian"],
        "magician",
        ["magicion", "magition", "magishan"],
        {
          whyRight:
            "Magic ends in c, so we add ian and the ending is spelt cian. This ending often names a person, and a magician does magic.",
          whyNot:
            "The spelling magicion ends in ion instead of ian. The spelling magition has lost the c of magic. The spelling magishan is written just as it sounds.",
        },
      ),
      buildWordSumQuestion(
        ["electric", "ian"],
        "electrician",
        ["electricion", "electrition", "electricain"],
        {
          whyRight:
            "Electric ends in c, so we add ian and the ending is spelt cian. An electrician is a person who works with electrical wires.",
          whyNot:
            "The spelling electricion ends in ion instead of ian. The spelling electrition has lost the final c of electric. The spelling electricain has the a and i the wrong way round.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.suffixes-able-ible-cious-cial",
    ask: "Add the ending. Which spelling is right?",
    hint: "Keep the e after a soft c or g, as in noticeable and changeable.",
    questions: [
      buildWordSumQuestion(
        ["adore", "able"],
        "adorable",
        ["adoreable", "adorible", "adorabel"],
        {
          whyRight:
            "Adore ends in e and the suffix able starts with a vowel, so the e is dropped. The letter r doesn't need the e to keep its sound.",
          whyNot:
            "The spelling adoreable keeps an e that has no job to do. The spelling adorible uses ible, but this word takes able. The spelling adorabel has the last two letters the wrong way round.",
        },
      ),
      buildWordSumQuestion(
        ["rely", "able"],
        "reliable",
        ["relyable", "relible", "reliabel"],
        {
          whyRight:
            "Rely ends in a consonant and then y, so the y changes to i before able. A reliable friend is one you can rely on.",
          whyNot:
            "The spelling relyable keeps the y. The spelling relible has lost the a from able. The spelling reliabel has the last two letters the wrong way round.",
        },
      ),
      buildWordSumQuestion(
        ["change", "able"],
        "changeable",
        ["changable", "changible", "changeible"],
        {
          whyRight:
            "The e in change keeps the g soft, as in gem. We keep the e before able, because a g followed by a would look hard, as in gap.",
          whyNot:
            "The spelling changable drops the e, so the g loses its soft sound. The spelling changible swaps able for ible. The spelling changeible keeps the e, but still has the wrong suffix.",
        },
      ),
      buildWordSumQuestion(
        ["notice", "able"],
        "noticeable",
        ["noticable", "noticible", "noticeible"],
        {
          whyRight:
            "The e in notice keeps the c soft, so it sounds like s. We keep the e before able, because a c followed by a would sound like k.",
          whyNot:
            "The spelling noticable drops the e, so the c would look hard, as in cable. The spelling noticible swaps able for ible. The spelling noticeible keeps the e, but still has the wrong suffix.",
        },
      ),
      buildWordSumQuestion(
        ["depend", "able"],
        "dependable",
        ["dependible", "dependeble", "dependabel"],
        {
          whyRight:
            "Depend is a complete word, and able is often the suffix for a root that can stand alone. Nothing changes, so we simply join them.",
          whyNot:
            "The spelling dependible uses ible, which sounds similar but is less common after a complete root word. The spelling dependeble has e in place of a. The spelling dependabel muddles the last two letters.",
        },
      ),
      buildWordSumQuestion(
        ["comfort", "able"],
        "comfortable",
        ["comfortible", "comfterble", "comfortabel"],
        {
          whyRight:
            "Comfort is a complete word, so we add able with no change. We often say it quickly, but the ort of comfort is still written.",
          whyNot:
            "The spelling comfortible uses ible instead of able. The spelling comfterble is written the way many people say it. The spelling comfortabel has the last two letters the wrong way round.",
        },
      ),
      buildWordSumQuestion(
        ["sense", "ible"],
        "sensible",
        ["senseible", "sensable", "sensibel"],
        {
          whyRight:
            "Sense ends in e and the suffix ible starts with a vowel, so the e is dropped. Then sens and ible join to make sensible.",
          whyNot:
            "The spelling senseible keeps the e. The spelling sensable uses able, but this word takes ible. The spelling sensibel has the last two letters the wrong way round.",
        },
      ),
      buildWordSumQuestion(
        ["reverse", "ible"],
        "reversible",
        ["reverseible", "reversable", "reversibel"],
        {
          whyRight:
            "Reverse ends in e and the suffix ible starts with a vowel, so the e is dropped. A reversible coat can be worn inside out.",
          whyNot:
            "The spelling reverseible keeps the e. The spelling reversable uses able, but this word takes ible. The spelling reversibel has the last two letters the wrong way round.",
        },
      ),
      buildWordSumQuestion(
        ["consider", "ably"],
        "considerably",
        ["considerbly", "considerebly", "consideribly"],
        {
          whyRight:
            "Consider is a complete word, so ably is added with no change. The adjective is considerable, and le becomes ly to make the adverb.",
          whyNot:
            "The spelling considerbly has lost the a, which is easy to miss when speaking. The spelling considerebly has an e in its place. The spelling consideribly uses ibly, but the adjective is considerable.",
        },
      ),
      buildWordSumQuestion(
        ["reason", "ably"],
        "reasonably",
        ["reasonibly", "reasonbly", "reasonabley"],
        {
          whyRight:
            "Reason is a complete word, so ably is added with no change. The adjective is reasonable, and le becomes ly to make the adverb.",
          whyNot:
            "The spelling reasonibly uses ibly, but the adjective ends in able. The spelling reasonbly has lost the a. The spelling reasonabley has an e left over from reasonable.",
        },
      ),
      buildWordSumQuestion(
        ["grace", "ious"],
        "gracious",
        ["graceous", "grasious", "gracous"],
        {
          whyRight:
            "Grace ends in ce. We drop the e and add ious, so the c and i together make the sh sound.",
          whyNot:
            "The spelling graceous has an e instead of the i. The spelling grasious swaps the c of grace for an s. The spelling gracous has lost the i, so the c would sound like k.",
        },
      ),
      buildWordSumQuestion(
        ["space", "ious"],
        "spacious",
        ["spaceous", "spatious", "spacous"],
        {
          whyRight:
            "Space ends in ce. We drop the e and add ious, so the ending is spelt cious. A spacious room has lots of space.",
          whyNot:
            "The spelling spaceous has an e instead of the i. The spelling spatious uses t, but the root space has a c. The spelling spacous has lost the i, so the c would sound like k.",
        },
      ),
      buildWordSumQuestion(
        ["ambition", "ous"],
        "ambitious",
        ["ambicious", "ambitionous", "ambitous"],
        {
          whyRight:
            "Ambition ends in tion. The on is removed and ous is added, so the t stays and the ending is spelt tious.",
          whyNot:
            "The spelling ambicious uses c, but the root ambition has a t. The spelling ambitionous keeps the whole root word. The spelling ambitous has lost the i that helps to make the sh sound.",
        },
      ),
      buildWordSumQuestion(
        ["caution", "ous"],
        "cautious",
        ["caucious", "cautionous", "cautous"],
        {
          whyRight:
            "Caution ends in tion. The on is removed and ous is added, so the t stays and the ending is spelt tious.",
          whyNot:
            "The spelling caucious uses c, but the root caution has a t. The spelling cautionous keeps the whole root word. The spelling cautous has lost the i that helps to make the sh sound.",
        },
      ),
      buildWordSumQuestion(
        ["office", "ial"],
        "official",
        ["offical", "officeal", "offitial"],
        {
          whyRight:
            "Office ends in ce. The e is dropped and ial is added, so the c stays. The ending cial is common after a vowel.",
          whyNot:
            "The spelling offical has lost the second i. The spelling officeal has an e in its place. The spelling offitial uses t, but the root office has a c.",
        },
      ),
      buildWordSumQuestion(
        ["face", "ial"],
        "facial",
        ["faceial", "fatial", "facal"],
        {
          whyRight:
            "Face ends in ce. The e is dropped and ial is added, so the c stays. The ending cial is common after a vowel, like the a here.",
          whyNot:
            "The spelling faceial keeps the e. The spelling fatial uses t, but the root face has a c. The spelling facal has lost the i, so the c would sound like k.",
        },
      ),
      buildWordSumQuestion(
        ["part", "ial"],
        "partial",
        ["parcial", "partail", "partiel"],
        {
          whyRight:
            "Part ends in t, so we add ial and the ending is spelt tial. The ending tial is common after a consonant, like the r here.",
          whyNot:
            "The spelling parcial uses c, but the root part ends in t. The spelling partail has the a and i the wrong way round. The spelling partiel has an e where the a should be.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.suffixes-fer-ant-ance-ent-ence",
    ask: "Add the ending. Which spelling is right?",
    hint: "Double the r when fer is still stressed, as in preferred, but not in preference.",
    questions: [
      buildWordSumQuestion(
        ["refer", "ing"],
        "referring",
        ["refering", "reffering", "referrring"],
        {
          whyRight:
            "In referring, the stress stays on fer: reFERring. When fer is stressed and the suffix starts with a vowel, the r is doubled.",
          whyNot:
            "The spelling refering has a single r, which would suit an unstressed fer, as in reference. The spelling reffering doubles the f rather than the r. The spelling referrring has one r too many.",
        },
      ),
      buildWordSumQuestion(
        ["prefer", "ed"],
        "preferred",
        ["prefered", "preferd", "preferrd"],
        {
          whyRight:
            "In preferred, the stress falls on fer: preFERRED. A stressed fer doubles its r before a suffix beginning with a vowel.",
          whyNot:
            "The spelling prefered has a single r, which suits an unstressed fer, as in preference. The spelling preferd has a single r and no e. The spelling preferrd doubles the r but leaves the e out of ed.",
        },
      ),
      buildWordSumQuestion(
        ["transfer", "ing"],
        "transferring",
        ["transfering", "transferrring", "transferreing"],
        {
          whyRight:
            "In transferring, the stress is on fer: transFERring. That stressed fer doubles its r before the vowel suffix ing.",
          whyNot:
            "The spelling transfering has a single r, although fer is stressed. The spelling transferrring has one r too many. The spelling transferreing has an e that belongs to neither part.",
        },
      ),
      buildWordSumQuestion(
        ["refer", "al"],
        "referral",
        ["referal", "refferal", "referrel"],
        {
          whyRight:
            "In referral, fer is still stressed: reFERral. The suffix al begins with a vowel, so the r is doubled.",
          whyNot:
            "The spelling referal has a single r, although fer is stressed. The spelling refferal doubles the f, but it is the final letter of the root that doubles. The spelling referrel ends in el instead of al.",
        },
      ),
      buildWordSumQuestion(
        ["prefer", "ence"],
        "preference",
        ["preferrence", "preferance", "prefference"],
        {
          whyRight:
            "Adding ence moves the stress to the start: PREFerence. Because fer is no longer stressed, the r stays single.",
          whyNot:
            "The spelling preferrence doubles the r, which only happens when fer is stressed, as in preferred. The spelling preferance ends in ance, but the suffix is ence. The spelling prefference has an extra f.",
        },
      ),
      buildWordSumQuestion(
        ["refer", "ence"],
        "reference",
        ["referrence", "referance", "refrence"],
        {
          whyRight:
            "Adding ence moves the stress to the start: REFerence. Because fer is no longer stressed, the r stays single.",
          whyNot:
            "The spelling referrence doubles the r, which only happens when fer is stressed, as in referring. The spelling referance ends in ance instead of ence. The spelling refrence leaves out an e that is often lost in speech.",
        },
      ),
      buildWordSumQuestion(
        ["infer", "ence"],
        "inference",
        ["inferrence", "inferance", "infference"],
        {
          whyRight:
            "Adding ence moves the stress to the start: INference. Because fer is no longer stressed, the r stays single.",
          whyNot:
            "The spelling inferrence doubles the r, which only happens when fer is stressed, as in inferring. The spelling inferance ends in ance instead of ence. The spelling infference has an extra f.",
        },
      ),
      buildWordSumQuestion(
        ["confer", "ence"],
        "conference",
        ["conferrence", "conferance", "confrence"],
        {
          whyRight:
            "Adding ence moves the stress to the start: CONference. Because fer is no longer stressed, the r stays single.",
          whyNot:
            "The spelling conferrence doubles the r, which only happens when fer is stressed, as in conferring. The spelling conferance ends in ance instead of ence. The spelling confrence leaves out an e that is often lost in speech.",
        },
      ),
      buildWordSumQuestion(
        ["observe", "ant"],
        "observant",
        ["observent", "observeant", "observint"],
        {
          whyRight:
            "Observe drops its final e before the vowel suffix ant. The related noun observation has a clear a sound, which is a clue to choose ant.",
          whyNot:
            "The spelling observent uses ent, but the a in observation points to ant. The spelling observeant keeps the final e. The spelling observint has an ending that English doesn't use for this kind of adjective.",
        },
      ),
      buildWordSumQuestion(
        ["hesitate", "ant"],
        "hesitant",
        ["hesitent", "hesitateant", "hesitint"],
        {
          whyRight:
            "The ate at the end of hesitate is removed before ant is added. The related noun hesitation has a clear a sound, which points to ant.",
          whyNot:
            "The spelling hesitent uses ent, but the a in hesitation points to ant. The spelling hesitateant keeps the ate as well. The spelling hesitint spells the unstressed vowel with an i.",
        },
      ),
      buildWordSumQuestion(
        ["tolerate", "ant"],
        "tolerant",
        ["tolerent", "tolarant", "tolerateant"],
        {
          whyRight:
            "The ate at the end of tolerate is removed before ant is added. The related noun toleration has a clear a sound, which points to ant.",
          whyNot:
            "The spelling tolerent uses ent, but the a in toleration points to ant. The spelling tolarant changes the er of tolerate to ar. The spelling tolerateant keeps the ate as well.",
        },
      ),
      buildWordSumQuestion(
        ["expect", "ant"],
        "expectant",
        ["expectent", "expectint", "expecktant"],
        {
          whyRight:
            "Expect ends in a consonant, so ant is added with no change. The related noun expectation has a clear a sound, which points to ant.",
          whyNot:
            "The spelling expectent uses ent, but the a in expectation points to ant. The spelling expectint spells the unstressed vowel with an i. The spelling expecktant adds a k that isn't in the root.",
        },
      ),
      buildWordSumQuestion(
        ["assist", "ance"],
        "assistance",
        ["assistence", "asistance", "assistanse"],
        {
          whyRight:
            "Assist is complete, so ance is added with no change. The related noun assistant is spelt with ant, so its partner ends in ance.",
          whyNot:
            "The spelling assistence uses ence, but assistant shows that the vowel is a. The spelling asistance has lost an s from the root. The spelling assistanse ends in se instead of ce.",
        },
      ),
      buildWordSumQuestion(
        ["innocent", "ence"],
        "innocence",
        ["innocense", "innocance", "inocence"],
        {
          whyRight:
            "Adjectives ending in ent form nouns ending in ence. The nt of innocent is replaced by nce, so the vowel e stays the same.",
          whyNot:
            "The spelling innocense ends in se instead of ce. The spelling innocance changes the vowel to a, although innocent has an e. The spelling inocence has lost one n from the root.",
        },
      ),
      buildWordSumQuestion(
        ["obedient", "ence"],
        "obedience",
        ["obediance", "obedeince", "obediense"],
        {
          whyRight:
            "Adjectives ending in ent form nouns ending in ence. Obedient has ent, so the noun is obedience, with the same vowel e.",
          whyNot:
            "The spelling obediance changes the vowel to a, although obedient has an e. The spelling obedeince has the i and e the wrong way round. The spelling obediense ends in se instead of ce.",
        },
      ),
      buildWordSumQuestion(
        ["confident", "ence"],
        "confidence",
        ["confidance", "confidense", "confedence"],
        {
          whyRight:
            "Adjectives ending in ent form nouns ending in ence. Confident has ent, so the noun is confidence, with the same vowel e.",
          whyNot:
            "The spelling confidance changes the vowel to a, although confident ends in ent. The spelling confidense ends in se instead of ce. The spelling confedence changes the i in the middle to an e.",
        },
      ),
      buildWordSumQuestion(
        ["decent", "ency"],
        "decency",
        ["decensy", "decancy", "decentcy"],
        {
          whyRight:
            "Decent ends in ent, so its noun ends in ency. The final t gives way to cy, and the c is soft because it comes before y.",
          whyNot:
            "The spelling decensy uses s for the soft c sound. The spelling decancy changes the vowel to a, although decent has an e. The spelling decentcy keeps the t, which should be replaced.",
        },
      ),
      buildWordSumQuestion(
        ["frequent", "ency"],
        "frequency",
        ["frequancy", "frequensy", "frequentcy"],
        {
          whyRight:
            "Frequent ends in ent, so its noun ends in ency. The final t gives way to cy, and the c is soft because it comes before y.",
          whyNot:
            "The spelling frequancy changes the vowel to a, although frequent has an e. The spelling frequensy uses s for the soft c sound. The spelling frequentcy keeps the t, which should be replaced.",
        },
      ),
    ],
  },
};
