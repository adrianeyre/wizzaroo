import type { AnswerExplanation } from "./answer-explanations.js";
import {
  buildNumberDistractors,
  defineComputingGame,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type CodeBlock,
  type ComputingDifficulty,
  type ComputingQuestion,
} from "./computing-scenes.js";

const questionsPerBatch = 6;

const buildBatch = (
  buildQuestion: () => ComputingQuestion | undefined,
): ComputingQuestion[] => {
  const batch: ComputingQuestion[] = [];
  let attemptsLeft = questionsPerBatch * 40;
  while (batch.length < questionsPerBatch && attemptsLeft > 0) {
    attemptsLeft--;
    const question = buildQuestion();
    if (question !== undefined) {
      batch.push(question);
    }
  }
  return batch;
};

const wordList = new Intl.ListFormat("en-GB", { type: "conjunction" });

const joinWords = (words: readonly string[]): string => wordList.format(words);

const buildNumberChoices = (
  answer: number,
  tempting: readonly number[],
  random: () => number,
): string[] => {
  const temptingChoices = tempting
    .filter((value) => value >= 0 && value !== answer)
    .map(String);
  const nearChoices = shuffleValues(buildNumberDistractors(answer), random);
  const uniqueChoices = [...new Set([...temptingChoices, ...nearChoices])];
  return uniqueChoices.slice(0, 5);
};

const searchSkills = defineComputingGame({
  gameType: "search-skills",
  title: "Search Skills",
  skillId: "computing.effective-searching",
  instruction: "Choose the best search or the most helpful result.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "You want to know how bees make honey. Which search is best?",
        scene: {
          kind: "search-engine",
          query: "What should I type?",
          results: [
            { title: "Search tips", address: "www.search-help.example" },
          ],
        },
        answer: "how bees make honey",
        distractors: ["bees", "I like bees a lot", "honey on toast", "make"],
        hint: "Pick the words that match exactly what you want to find out.",
        whyRight:
          "These keywords name the subject, bees and honey, and what you want to know about them. The search engine can match them with pages that explain the process.",
        whyNot:
          "The words bees and make on their own are far too wide. I like bees a lot gives an opinion instead of asking for information, and honey on toast is about food, so it would probably bring up recipes.",
      },
      {
        ask: "Which of these results is an advert?",
        scene: {
          kind: "search-engine",
          query: "roman soldiers facts",
          results: [
            {
              title: "Roman Soldiers for Kids",
              address: "www.history-hub.example",
            },
            {
              title: "Buy Toy Swords Now!",
              address: "www.toy-shop.example",
              isAdvert: true,
            },
            {
              title: "Life in the Roman Army",
              address: "www.museum-trail.example",
            },
          ],
        },
        answer: "Buy Toy Swords Now!",
        distractors: [
          "Roman Soldiers for Kids",
          "Life in the Roman Army",
          "None of them",
        ],
        hint: "Adverts are paid for. Look for a small label on the card.",
        whyRight:
          "This card carries an Ad label, which means that somebody paid for it to appear. It is trying to sell toy swords instead of giving facts about Roman soldiers.",
        whyNot:
          "Roman Soldiers for Kids and Life in the Roman Army have no Ad label and match the search for facts. None of them cannot be right, because one of the three results is labelled.",
      },
      {
        ask: "You want pages with the exact words Great Fire of London. What do you type?",
        scene: {
          kind: "search-engine",
          query: "Great Fire of London",
          results: [
            {
              title: "The Great Fire, 1666",
              address: "www.london-past.example",
            },
          ],
        },
        answer: '"Great Fire of London"',
        distractors: [
          "Great Fire London",
          "fire",
          "London fire great of",
          "great?fire?london",
        ],
        hint: "Some marks around words tell the search engine to keep them together.",
        whyRight:
          "Quotation marks tell a search engine to look for that exact phrase, with the words together and in that order. Pages that only mention some of the words are left out.",
        whyNot:
          "Without quotation marks, Great Fire London and London fire great of can match pages with the words scattered about. The word fire alone is far too wide, and question marks do not keep words together.",
      },
      {
        ask: "Which result answers the question: how tall is Ben Nevis?",
        scene: {
          kind: "search-engine",
          query: "how tall is ben nevis",
          results: [
            {
              title: "Ben Nevis Car Park Times",
              address: "www.park-info.example",
            },
            {
              title: "Ben Nevis is 1,345 m high",
              address: "www.uk-peaks.example",
            },
            {
              title: "Walking Boots Sale",
              address: "www.boot-shop.example",
              isAdvert: true,
            },
          ],
        },
        answer: "Ben Nevis is 1,345 m high",
        distractors: [
          "Ben Nevis Car Park Times",
          "Walking Boots Sale",
          "None of them",
        ],
        hint: "Read each title. Which one tells you a height?",
        whyRight:
          "This title gives a height, 1,345 metres, which is exactly what the question asked for. Ben Nevis is the highest mountain in the UK.",
        whyNot:
          "Car Park Times tells you about parking, and the Walking Boots Sale is an advert that wants to sell you something. One result does give the height, so None of them is not right.",
      },
      {
        ask: "Search: please tell me about Mars. Which words can you remove?",
        scene: {
          kind: "search-engine",
          query: "please tell me about Mars",
          results: [
            {
              title: "Mars: The Red Planet",
              address: "www.space-facts.example",
            },
          ],
        },
        answer: "please tell me about",
        distractors: [
          "Mars",
          "about Mars",
          "tell me about Mars",
          "all of them",
        ],
        hint: "Keep the words that carry the meaning. Polite words are not needed.",
        whyRight:
          "Search engines match the words that carry meaning. Mars is the only word that names your topic, so the polite words around it can go without changing the results much.",
        whyNot:
          "Mars has to stay, because it tells the search engine what to look for. Removing about Mars, tell me about Mars or all of the words would take the topic away and leave nothing useful to search for.",
      },
      {
        ask: "How can you tell that a search result is an advert?",
        scene: {
          kind: "search-engine",
          query: "rainforest animals",
          results: [
            {
              title: "Cheap Jungle Holidays",
              address: "www.trip-deals.example",
              isAdvert: true,
            },
            {
              title: "Rainforest Animal Guide",
              address: "www.wild-world.example",
            },
          ],
        },
        answer: "It is labelled Ad or Sponsored",
        distractors: [
          "It is always the last result",
          "It has the longest title",
          "It is always true",
        ],
        whyRight:
          "Search engines have to mark results that companies have paid for. The label Ad or Sponsored lets you tell them apart from the ordinary results.",
        whyNot:
          "Adverts often appear at the top, not always last, and their titles can be any length. Paying for a place does not prove that a page is true, so an advert may well exaggerate.",
      },
      {
        ask: "You want to know how fast the big cat called a jaguar runs. Which result?",
        scene: {
          kind: "search-engine",
          query: "jaguar speed",
          results: [
            {
              title: "Jaguar Cars For Sale",
              address: "www.car-deals.example",
              isAdvert: true,
            },
            {
              title: "How Fast Can a Jaguar Run?",
              address: "www.wild-cats.example",
            },
            {
              title: "Jaguar Car Top Speeds",
              address: "www.motor-news.example",
            },
          ],
        },
        answer: "How Fast Can a Jaguar Run?",
        distractors: [
          "Jaguar Cars For Sale",
          "Jaguar Car Top Speeds",
          "None of them",
        ],
        hint: "Some words mean more than one thing. Which result is about the animal?",
        whyRight:
          "The word jaguar can mean an animal or a make of car. This title asks how fast one can run, and only the animal runs, so it matches what you want to know.",
        whyNot:
          "Jaguar Cars For Sale is an advert for cars, and Jaguar Car Top Speeds gives speeds for the wrong kind of jaguar. One result is about the big cat, so None of them is not right.",
      },
      {
        ask: "Is the top search result always the best answer?",
        scene: {
          kind: "search-engine",
          query: "volcano facts",
          results: [
            {
              title: "Volcano Facts for Kids",
              address: "www.earth-zone.example",
            },
            {
              title: "Volcano Model Kits",
              address: "www.craft-box.example",
              isAdvert: true,
            },
          ],
        },
        answer: "No, check it answers you",
        distractors: [
          "Yes, it is always right",
          "Yes, a teacher checks it",
          "Yes, if it has a picture",
        ],
        hint: "Search engines put results in order, but you still need to read and check.",
        whyRight:
          "A search engine ranks pages with an algorithm, which can only estimate what you need. You still have to read the page and judge whether it answers your question and can be trusted.",
        whyNot:
          "A page can rank highly and still contain mistakes. Teachers do not check search results before you see them, and a picture may be attractive but it does not prove that the facts are correct.",
      },
      {
        ask: "What does a search engine's web crawler do?",
        scene: {
          kind: "search-engine",
          query: "how do search engines work",
          results: [
            {
              title: "Crawlers and Indexes",
              address: "www.how-it-works.example",
            },
          ],
        },
        answer: "Finds and lists web pages",
        distractors: [
          "Writes new web pages",
          "Deletes old websites",
          "Fixes broken computers",
        ],
        hint: "Before it can show results, a search engine has to know which pages exist.",
        whyRight:
          "A web crawler is a program that follows links from page to page. It records what it finds in an index, and the search engine looks in that index when you search.",
        whyNot:
          "People and organisations write web pages, and their owners decide when to delete them. A crawler only reads and records pages, so it does not repair computers either.",
      },
      {
        ask: "Searching dogs gives millions of results. What will help most?",
        scene: {
          kind: "search-engine",
          query: "dogs",
          results: [
            { title: "Dogs: All About Dogs", address: "www.pet-world.example" },
            {
              title: "Dog Beds Half Price",
              address: "www.pet-store.example",
              isAdvert: true,
            },
          ],
        },
        answer: "Add more exact keywords",
        distractors: [
          "Type it in capitals",
          "Search dogs again",
          "Use fewer words",
        ],
        hint: "Think about what you really want to know about dogs.",
        whyRight:
          "Exact keywords narrow a search. Something like how to train a sheepdog matches far fewer pages than dogs, and those pages are much closer to what you want.",
        whyNot:
          "Search engines usually ignore capital letters, so they would not change much. Searching dogs again gives the same huge list, and using fewer words makes a search wider when you need it narrower.",
      },
      {
        ask: "Which keywords are best to find out what hedgehogs eat?",
        scene: {
          kind: "search-engine",
          query: "What should I type?",
          results: [
            { title: "Search tips", address: "www.search-help.example" },
          ],
        },
        answer: "what hedgehogs eat",
        distractors: ["animals", "hedgehog", "garden", "eat"],
        hint: "One word alone is too wide. Include the animal and the question.",
        whyRight:
          "This search has both the animal and what you want to know about it. Together, those words point the search engine towards pages about a hedgehog's diet.",
        whyNot:
          "Animals, garden and eat are each too general and do not mention hedgehogs. The word hedgehog gives the right creature, but its results could be about homes, sleep or anything else.",
      },
      {
        ask: "Two sites disagree about a fact. What should you do?",
        scene: {
          kind: "search-engine",
          query: "how long do owls live",
          results: [
            {
              title: "Owls live 5 to 10 years",
              address: "www.bird-trust.example",
            },
            { title: "Owls live 200 years!", address: "www.wow-facts.example" },
          ],
        },
        answer: "Check more trusted sites",
        distractors: [
          "Pick the funniest one",
          "Believe the first one",
          "Give up searching",
        ],
        hint: "When answers do not match, look for more places to compare.",
        whyRight:
          "If trusted sites agree with each other, their answer is more likely to be right. Comparing several sources is a reliable way to settle a disagreement.",
        whyNot:
          "Being funny has nothing to do with being correct. The first result is chosen by an algorithm, not proved true, and giving up would leave you without an answer when more sources are easy to find.",
      },
    ],
  },
});

const webBuilder = defineComputingGame({
  gameType: "web-builder",
  title: "Web Builder",
  skillId: "computing.webpage-creation",
  instruction: "Choose the right part for the webpage.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which part takes you to another page when you click it?",
        scene: {
          kind: "tablet-screen",
          title: "My Pets Site",
          screen: {
            app: "browser",
            lines: [
              "www.my-pets.example",
              "Home | Cats | Dogs",
              "Click Cats to read more",
            ],
          },
        },
        answer: "A hyperlink",
        distractors: [
          "A heading",
          "A full stop",
          "The page colour",
          "A picture frame",
        ],
        hint: "It is usually underlined or a different colour.",
        whyRight:
          "A hyperlink holds the address of another page. When you click it, the browser follows that address and opens the page, which is how a website's pages are joined together.",
        whyNot:
          "A heading is title text that names a section, and a full stop just ends a sentence. The page colour and a picture frame change how the page looks, but they do not take you anywhere.",
      },
      {
        ask: "What do we call the big title text at the top of a section?",
        scene: {
          kind: "tablet-screen",
          title: "Owls of Britain",
          screen: {
            app: "browser",
            lines: [
              "www.owl-club.example",
              "BARN OWLS",
              "Barn owls hunt at night.",
            ],
          },
        },
        answer: "A heading",
        distractors: ["A hyperlink", "A password", "A web address", "A pop-up"],
        whyRight:
          "A heading tells readers what the next part of the page is about. Making it larger helps people to scan the page and find the section they need.",
        whyNot:
          "A hyperlink takes you to another page, and a web address tells the browser where a page is. A password protects an account, and a pop-up is a window that opens on top of the page.",
      },
      {
        ask: "What is the row of links Home, About and Contact for?",
        scene: {
          kind: "tablet-screen",
          title: "Class 6 Site",
          screen: {
            app: "browser",
            lines: [
              "www.class-six.example",
              "Home | About | Contact",
              "Welcome to Class 6!",
            ],
          },
        },
        answer: "Moving between pages",
        distractors: [
          "Printing the page",
          "Making text bold",
          "Saving a photo",
        ],
        hint: "This bar is called navigation. Think about what navigating means.",
        whyRight:
          "A row of links like this is called a navigation bar. Navigating means finding your way, and each link takes the visitor to a different page of the site.",
        whyNot:
          "Printing and saving a photo are actions you choose from the browser's menus. Making text bold is formatting, which changes how words look but does not help visitors to move around.",
      },
      {
        ask: "You found a great photo on another website. What should you do first?",
        scene: {
          kind: "tablet-screen",
          title: "Add an image",
          screen: {
            app: "browser",
            lines: ["Photo by Sam Lee", "All rights reserved"],
          },
        },
        answer: "Check you have permission",
        distractors: [
          "Just copy it",
          "Crop off the name",
          "Make it bigger",
          "Rename the file",
        ],
        hint: "Someone made that photo. Can you use it?",
        whyRight:
          "All rights reserved means that Sam Lee controls how the photo is used. You need permission from the owner, or a licence that allows it, before you put it on your page.",
        whyNot:
          "Copying it straight away ignores the owner's rights. Cropping off the name, making it bigger or renaming the file does not change who made it, and removing the name hides the real creator.",
      },
      {
        ask: "Which image is safe to use on your webpage?",
        scene: {
          kind: "tablet-screen",
          title: "Add an image",
          screen: {
            app: "browser",
            lines: ["Choose a picture", "for your page"],
          },
        },
        answer: "A photo you took yourself",
        distractors: [
          "Any photo you find",
          "A famous film poster",
          "A logo from a shop",
          "A stranger's holiday photo",
        ],
        whyRight:
          "The person who takes a photo normally owns the copyright in it. If you took it yourself, you can decide to use it, as long as anybody in it is happy too.",
        whyNot:
          "Finding a photo online does not make it free to use. Film posters and shop logos belong to companies, and a stranger's holiday photo belongs to the person who took it, so you would need permission.",
      },
      {
        ask: "Why should you preview your page on a phone and a laptop?",
        scene: {
          kind: "tablet-screen",
          title: "Preview",
          screen: {
            app: "browser",
            lines: ["Preview: phone", "Preview: laptop"],
          },
        },
        answer: "To check it looks right",
        distractors: [
          "To make it load slower",
          "To delete it",
          "To change the address",
        ],
        hint: "Screens come in different sizes.",
        whyRight:
          "A phone screen is small and tall, but a laptop screen is wide. Previewing on both shows whether the text is readable and the pictures fit for every visitor.",
        whyNot:
          "A preview only shows you the page. It does not slow the page down, delete it or change its address, so it is a safe way to spot problems before you share your work.",
      },
      {
        ask: "What is another name for a web address?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: { app: "browser", lines: ["www.space-club.example"] },
        },
        answer: "A URL",
        distractors: ["A heading", "A pixel", "A sprite", "A cell"],
        whyRight:
          "URL stands for uniform resource locator. It is the unique address that tells a browser where to find a particular page.",
        whyNot:
          "A heading is a title on a page, and a pixel is one tiny dot of a digital picture. A sprite is a character or object in a program, and a cell is one box in a spreadsheet.",
      },
      {
        ask: "Which program do you use to look at webpages?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.river-facts.example", "Rivers of the UK"],
          },
        },
        answer: "A web browser",
        distractors: [
          "A spreadsheet",
          "A paint program",
          "A calculator",
          "A music editor",
        ],
        whyRight:
          "A web browser requests a page from a server, reads its code and displays it for you. It also lets you follow links and move back and forward between pages.",
        whyNot:
          "A spreadsheet organises data and does calculations, and a paint program makes pictures. A calculator works out sums, and a music editor changes sound, so none of these is made for viewing websites.",
      },
      {
        ask: "What does embedding a video on your page mean?",
        scene: {
          kind: "tablet-screen",
          title: "Our Trip",
          screen: {
            app: "browser",
            lines: ["Our trip to the farm", "[ video plays here ]"],
          },
        },
        answer: "It plays inside the page",
        distractors: [
          "It is deleted",
          "It is printed out",
          "It is sent by email",
        ],
        whyRight:
          "To embed something is to set it inside something else. The video may be stored on another site, but visitors can watch it without leaving your page.",
        whyNot:
          "Embedding adds a video, so it is not deleted. A moving video cannot be printed out, and nothing is sent by email, because the page simply shows a player.",
      },
      {
        ask: "Your Dogs link opens the Cats page. What should you fix?",
        scene: {
          kind: "tablet-screen",
          title: "My Pets Site",
          screen: {
            app: "browser",
            lines: ["Home | Cats | Dogs", "Clicked: Dogs", "Opened: Cats page"],
          },
        },
        answer: "The link's web address",
        distractors: ["The page colour", "The heading size", "The picture"],
        hint: "A link goes wherever its address tells it to go.",
        whyRight:
          "Every link has two parts: the words you see and the address it opens. The words say Dogs but the address leads to the Cats page, so the address needs correcting.",
        whyNot:
          "The colour, the heading size and the picture only affect how the page looks. Changing any of them would leave the link pointing at the wrong page.",
      },
      {
        ask: "What does copyright mean?",
        scene: {
          kind: "tablet-screen",
          title: "Image info",
          screen: {
            app: "browser",
            lines: ["© 2026 Priya Shah", "Ask before using"],
          },
        },
        answer: "The creator owns the work",
        distractors: [
          "Anyone can copy it",
          "It is free to sell",
          "It is a type of link",
        ],
        whyRight:
          "Copyright is a legal right that belongs to the person who made something, such as a photo, song or story. It lets them decide who may copy or use it.",
        whyNot:
          "Copyright stops people from copying or selling a work without permission, so the first two ideas are the opposite of what it means. It is a law about ownership, not a kind of link.",
      },
      {
        ask: "Which is the best title for a page about British owls?",
        scene: {
          kind: "tablet-screen",
          title: "New page",
          screen: {
            app: "browser",
            lines: ["Page title: ?", "Topic: British owls"],
          },
        },
        answer: "Owls of Britain",
        distractors: ["Page 1", "Untitled", "asdfgh", "My stuff"],
        hint: "A good title tells visitors what the page is about.",
        whyRight:
          "This title names the topic in a few clear words. Visitors know what to expect, and search engines can work out what the page is about.",
        whyNot:
          "Page 1 and Untitled could belong to any page at all. The letters asdfgh have no meaning, and My stuff does not mention owls, so none of these would help a visitor.",
      },
    ],
  },
});

interface VaultChange {
  name: string;
  kind: "add" | "subtract" | "set";
  amount: number;
  text: string;
}

type VaultLine =
  | { kind: "change"; change: VaultChange }
  | { kind: "repeat"; times: number; body: VaultChange[] };

const vaultNamePairs = [
  ["score", "lives"],
  ["coins", "gems"],
  ["points", "time"],
  ["lives", "coins"],
] as const;

const buildVaultChange = (
  name: string,
  kind: VaultChange["kind"],
  amount: number,
  random: () => number,
): VaultChange => {
  if (kind === "set") {
    return { name, kind, amount, text: `${name} = ${String(amount)}` };
  }
  if (kind === "subtract") {
    return {
      name,
      kind,
      amount,
      text: `${name} = ${name} - ${String(amount)}`,
    };
  }
  const text =
    random() < 0.5
      ? `change ${name} by ${String(amount)}`
      : `${name} = ${name} + ${String(amount)}`;
  return { name, kind, amount, text };
};

const pickVaultChange = (name: string, random: () => number): VaultChange => {
  const kind = random() < 0.6 ? "add" : "subtract";
  return buildVaultChange(name, kind, pickWholeNumber(1, 5, random), random);
};

const applyVaultChange = (
  values: ReadonlyMap<string, number>,
  { name, kind, amount }: VaultChange,
): Map<string, number> => {
  const before = values.get(name) ?? 0;
  const after =
    kind === "set"
      ? amount
      : kind === "add"
        ? before + amount
        : before - amount;
  return new Map(values).set(name, after);
};

const listVaultSteps = (lines: readonly VaultLine[]): VaultChange[] =>
  lines.flatMap((line) =>
    line.kind === "change"
      ? [line.change]
      : Array.from({ length: line.times }, () => line.body).flat(),
  );

const listVaultCode = (lines: readonly VaultLine[]): VaultChange[][] =>
  lines.map((line) => (line.kind === "change" ? [line.change] : line.body));

const describeVaultLines = (lines: readonly VaultLine[]): string[] =>
  lines.flatMap((line) =>
    line.kind === "change"
      ? [line.change.text]
      : [
          `repeat ${String(line.times)} times`,
          ...line.body.map(({ text }) => `  ${text}`),
        ],
  );

const buildVaultLines = (
  difficulty: ComputingDifficulty,
  names: readonly string[],
  random: () => number,
): VaultLine[] => {
  const [first, second] = names;
  if (difficulty === 1) {
    return [
      { kind: "change", change: pickVaultChange(first, random) },
      { kind: "change", change: pickVaultChange(first, random) },
    ];
  }
  if (difficulty === 2) {
    if (random() < 0.5) {
      return [
        { kind: "change", change: pickVaultChange(first, random) },
        {
          kind: "repeat",
          times: pickWholeNumber(2, 3, random),
          body: [
            buildVaultChange(
              first,
              "add",
              pickWholeNumber(2, 5, random),
              random,
            ),
          ],
        },
      ];
    }
    return [
      { kind: "change", change: pickVaultChange(first, random) },
      { kind: "change", change: pickVaultChange(second, random) },
      { kind: "change", change: pickVaultChange(first, random) },
      { kind: "change", change: pickVaultChange(first, random) },
    ];
  }
  const opening = buildVaultChange(
    pickOne(names, random),
    "set",
    pickWholeNumber(0, 10, random),
    random,
  );
  return [
    { kind: "change", change: opening },
    {
      kind: "repeat",
      times: pickWholeNumber(3, 4, random),
      body: [
        buildVaultChange(first, "add", pickWholeNumber(2, 5, random), random),
        pickVaultChange(second, random),
      ],
    },
    { kind: "change", change: pickVaultChange(pickOne(names, random), random) },
  ];
};

const vaultLineNames = [
  "Line 1",
  "Line 2",
  "Line 3",
  "Line 4",
  "Line 5",
  "Line 6",
];

const describeVaultSteps = (
  startValue: number,
  steps: readonly VaultChange[],
): string => {
  const described: string[] = [];
  let value = startValue;
  for (const { kind, amount } of steps) {
    if (kind === "set") {
      described.push(`it is set to ${String(amount)}`);
      value = amount;
    } else {
      const after = kind === "add" ? value + amount : value - amount;
      described.push(
        `${String(value)} ${kind === "add" ? "+" : "-"} ${String(amount)} = ${String(after)}`,
      );
      value = after;
    }
  }
  return described.join(", then ");
};

const explainVaultValue = (
  target: string,
  startValue: number,
  answer: number,
  steps: readonly VaultChange[],
  runOnce: number | undefined,
  other: { name: string; end: number } | undefined,
): AnswerExplanation => {
  const slips = [
    startValue === answer
      ? ""
      : `${String(startValue)} is what ${target} held before the code ran. `,
    runOnce === undefined || runOnce === answer || runOnce === startValue
      ? ""
      : `You get ${String(runOnce)} if you run the lines inside the loop only once. `,
    other === undefined ||
    other.end === answer ||
    other.end === startValue ||
    other.end === runOnce
      ? ""
      : `${String(other.end)} is what ${other.name} ends up as, which is a different variable. `,
  ].join("");
  return {
    whyRight: `The crate for ${target} starts with ${String(startValue)}. Take only the lines that change it, in order: ${describeVaultSteps(startValue, steps)}. Each new value replaces the old one, so ${target} ends as ${String(answer)}.`,
    whyNot: `${slips}Other numbers come from missing a line or from slipping when adding or subtracting.`,
  };
};

const explainVaultLine = (
  target: string,
  code: readonly string[],
  answerIndex: number,
): AnswerExplanation => {
  const repeatIndex = code.findIndex((text) => text.startsWith("repeat "));
  const otherLines = code.flatMap((_, index) =>
    index === answerIndex || index === repeatIndex
      ? []
      : [vaultLineNames[index]],
  );
  const repeatReason =
    repeatIndex === -1
      ? ""
      : ` ${vaultLineNames[repeatIndex]} only says how many times to run the lines inside the loop.`;
  return {
    whyRight: `${vaultLineNames[answerIndex]} says "${code[answerIndex].trim()}". A line changes a variable when it gives that variable a new value, and this is the only one that does so for ${target}.`,
    whyNot: `${joinWords(otherLines)} ${otherLines.length === 1 ? "changes" : "change"} a different variable, so ${target} keeps its value there.${repeatReason}`,
  };
};

const buildVariableVaultQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const names = shuffleValues(pickOne(vaultNamePairs, random), random);
  const crateNames = difficulty === 1 ? names.slice(0, 1) : names;
  const lines = buildVaultLines(difficulty, names, random);
  const startValues = new Map<string, number>(
    crateNames.map((name) => [name, pickWholeNumber(0, 10, random)]),
  );
  const steps = listVaultSteps(lines);
  const history = steps.reduce<Map<string, number>[]>(
    (states, step) => [
      ...states,
      applyVaultChange(states.at(-1) ?? startValues, step),
    ],
    [startValues],
  );
  const isSensible = history.every((state) =>
    [...state.values()].every((value) => value >= 0 && value <= 99),
  );
  if (!isSensible) {
    return undefined;
  }
  const endValues = history.at(-1) ?? startValues;
  const target = pickOne(
    crateNames.filter((name) => steps.some((step) => step.name === name)),
    random,
  );
  const code = describeVaultLines(lines);
  const scene = {
    kind: "variable-crates" as const,
    crates: crateNames.map((name) => ({
      name,
      value: String(startValues.get(name) ?? 0),
    })),
    code,
  };
  const linesChangingTarget = code.flatMap((text, index) =>
    text.trim().startsWith(`change ${target} `) ||
    text.trim().startsWith(`${target} =`)
      ? [index]
      : [],
  );
  const canAskWhichLine =
    crateNames.length > 1 &&
    linesChangingTarget.length === 1 &&
    code.length >= 4;
  if (canAskWhichLine && random() < 0.35) {
    const answerIndex = linesChangingTarget[0];
    const lineNames = vaultLineNames.slice(0, code.length);
    return {
      ask: `Which line of code changes ${target}?`,
      scene,
      answer: lineNames[answerIndex],
      distractors: lineNames.filter((_, index) => index !== answerIndex),
      hint: `Look for the line that has ${target} in it.`,
      ...explainVaultLine(target, code, answerIndex),
    };
  }
  const answer = endValues.get(target) ?? 0;
  const runOnce = listVaultCode(lines)
    .flat()
    .reduce((state, step) => applyVaultChange(state, step), startValues)
    .get(target);
  const otherName = crateNames.find((name) => name !== target);
  const otherEnd =
    otherName === undefined ? undefined : endValues.get(otherName);
  const startValue = startValues.get(target) ?? 0;
  const tempting = [runOnce, otherEnd, startValue].filter(
    (value) => value !== undefined,
  );
  return {
    ask: `The crates show the start values. What is ${target} after the code runs?`,
    scene,
    answer: String(answer),
    distractors: buildNumberChoices(answer, tempting, random),
    hint: "Work down one line at a time and update the crate as you go.",
    ...explainVaultValue(
      target,
      startValue,
      answer,
      steps.filter(({ name }) => name === target),
      runOnce,
      otherName === undefined || otherEnd === undefined
        ? undefined
        : { name: otherName, end: otherEnd },
    ),
  };
};

const variableVault = defineComputingGame({
  gameType: "variable-vault",
  title: "Variable Vault",
  skillId: "computing.variables-in-games",
  instruction: "Run the code in your head. What changes?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildVariableVaultQuestion(difficulty, random)),
  },
});

const sheetThemes = [
  {
    label: "Fruit",
    items: ["Apple", "Pear", "Plum"],
    first: "Price",
    second: "Qty",
  },
  {
    label: "Snack",
    items: ["Crisps", "Juice", "Banana"],
    first: "Cost",
    second: "Sold",
  },
  {
    label: "Team",
    items: ["Red", "Blue", "Green"],
    first: "Wins",
    second: "Goals",
  },
  {
    label: "Pet",
    items: ["Cats", "Dogs", "Fish"],
    first: "Year 5",
    second: "Year 6",
  },
] as const;

const sheetColumnLetters = ["B", "C"] as const;
const sheetRowNumbers = [2, 3, 4] as const;

const buildSpreadsheetSumsQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const theme = pickOne(sheetThemes, random);
  const largest = difficulty === 1 ? 9 : 12;
  const firstValues = sheetRowNumbers.map(() =>
    pickWholeNumber(1, largest, random),
  );
  const secondValues = sheetRowNumbers.map(() =>
    pickWholeNumber(1, largest, random),
  );
  const valuesByColumn = { B: firstValues, C: secondValues };
  const headingsByColumn = { B: theme.first, C: theme.second };
  const rows = [
    ["", "A", "B", "C"],
    ["1", theme.label, theme.first, theme.second],
    ...sheetRowNumbers.map((rowNumber, index) => [
      String(rowNumber),
      theme.items[index],
      String(firstValues[index]),
      String(secondValues[index]),
    ]),
  ];
  const scene = {
    kind: "tablet-screen" as const,
    title: `${theme.label} sheet`,
    screen: { app: "spreadsheet" as const, rows },
  };
  const allValues = [...firstValues, ...secondValues];
  const column = pickOne(sheetColumnLetters, random);
  const columnValues = valuesByColumn[column];
  const rowIndex = pickWholeNumber(0, 2, random);
  const rowNumber = sheetRowNumbers[rowIndex];
  const kindOfAsk = pickWholeNumber(0, difficulty === 1 ? 1 : 3, random);
  const otherColumn = column === "B" ? "C" : "B";
  const explainCellValue = (): AnswerExplanation => ({
    whyRight: `${column} is the column and ${String(rowNumber)} is the row. Go down column ${column}, headed ${headingsByColumn[column]}, until you reach row ${String(rowNumber)}, which is the ${theme.items[rowIndex]} row. The cell where they cross holds ${String(columnValues[rowIndex])}.`,
    whyNot: `The other numbers are not in the cell where ${column} and ${String(rowNumber)} meet. Slipping into column ${otherColumn} gives ${otherColumn}${String(rowNumber)}, and slipping up or down a line gives the wrong row, so follow both the letter and the number.`,
  });
  if (difficulty === 1 && kindOfAsk === 0) {
    const answer = columnValues[rowIndex];
    return {
      ask: `What number is in cell ${column}${String(rowNumber)}?`,
      scene,
      answer: String(answer),
      distractors: buildNumberChoices(answer, allValues, random),
      hint: "Find the column letter along the top, then the row number down the side.",
      ...explainCellValue(),
    };
  }
  if (difficulty === 1) {
    const item = theme.items[rowIndex];
    const answer = `A${String(rowNumber)}`;
    const nearbyCells = [
      ...sheetRowNumbers.map((number) => `A${String(number)}`),
      `B${String(rowNumber)}`,
      `C${String(rowNumber)}`,
      `A1`,
    ].filter((cell) => cell !== answer);
    return {
      ask: `Which cell holds the word ${item}?`,
      scene,
      answer,
      distractors: nearbyCells,
      hint: "A cell's name is its column letter then its row number.",
      whyRight: `The word ${item} is in column A and in row ${String(rowNumber)}. A cell is named by its column letter first and then its row number, so this one is A${String(rowNumber)}.`,
      whyNot: `The other A cells are in different rows, so they hold other words, and A1 holds the heading ${theme.label}. Cells whose names start with B or C are in the number columns, so they do not contain any item names.`,
    };
  }
  if (kindOfAsk === 0) {
    const otherIndex = pickOne(
      [0, 1, 2].filter((index) => index !== rowIndex),
      random,
    );
    const firstAmount = columnValues[rowIndex];
    const secondAmount = columnValues[otherIndex];
    const answer = firstAmount + secondAmount;
    const formula = `=${column}${String(rowNumber)}+${column}${String(sheetRowNumbers[otherIndex])}`;
    return {
      ask: `What does the formula ${formula} work out as?`,
      scene,
      answer: String(answer),
      distractors: buildNumberChoices(answer, [], random),
      hint: "Find the two cells, then add their numbers together.",
      whyRight: `The formula uses the values stored in the cells, not their names. ${column}${String(rowNumber)} holds ${String(firstAmount)} and ${column}${String(sheetRowNumbers[otherIndex])} holds ${String(secondAmount)}, so it works out ${String(firstAmount)} + ${String(secondAmount)} = ${String(answer)}.`,
      whyNot: `Other totals come from reading a cell in the wrong row or in column ${otherColumn}, or from a slip in the adding. The numbers in cell names, such as the ${String(rowNumber)} in ${column}${String(rowNumber)}, only show the row and are not part of the sum.`,
    };
  }
  if (kindOfAsk === 1) {
    const answer = columnValues.reduce((total, value) => total + value, 0);
    return {
      ask: `What does the formula =SUM(${column}2:${column}4) give?`,
      scene,
      answer: String(answer),
      distractors: buildNumberChoices(answer, [], random),
      hint: `SUM adds up every cell from ${column}2 down to ${column}4.`,
      whyRight: `The colon means every cell from ${column}2 to ${column}4, so ${column}3 is included too. SUM adds them all: ${columnValues.map(String).join(" + ")} = ${String(answer)}.`,
      whyNot: `Adding only ${column}2 and ${column}4 gives ${String(columnValues[0] + columnValues[2])}, because it misses the cell in between. Other totals come from using column ${otherColumn} by mistake or from a slip in the adding.`,
    };
  }
  if (kindOfAsk === 2 && difficulty === 3) {
    const answer = firstValues[rowIndex] * secondValues[rowIndex];
    const added = firstValues[rowIndex] + secondValues[rowIndex];
    return {
      ask: `What does the formula =B${String(rowNumber)}*C${String(rowNumber)} give?`,
      scene,
      answer: String(answer),
      distractors: buildNumberChoices(answer, [added], random),
      hint: "In a spreadsheet the star symbol means multiply.",
      whyRight: `The star symbol means multiply. B${String(rowNumber)} holds ${String(firstValues[rowIndex])} and C${String(rowNumber)} holds ${String(secondValues[rowIndex])}, so the formula works out ${String(firstValues[rowIndex])} × ${String(secondValues[rowIndex])} = ${String(answer)}.`,
      whyNot: `${added === answer ? "Adding happens to give the same number here, but a plus sign would be needed for that." : `Adding the two cells gives ${String(added)}, but that would need a plus sign instead of a star.`} Other numbers come from reading a cell in the wrong row or from a slip in the times table.`,
    };
  }
  if (kindOfAsk === 2) {
    const answer = columnValues[rowIndex];
    return {
      ask: `What number is in cell ${column}${String(rowNumber)}?`,
      scene,
      answer: String(answer),
      distractors: buildNumberChoices(answer, allValues, random),
      hint: "Find the column letter along the top, then the row number down the side.",
      ...explainCellValue(),
    };
  }
  const answer = `=SUM(${column}2:${column}4)`;
  return {
    ask: `Which formula adds up all the ${headingsByColumn[column]} numbers?`,
    scene,
    answer,
    distractors: [
      `=SUM(${otherColumn}2:${otherColumn}4)`,
      `=SUM(${column}2:${column}3)`,
      `=${column}2+${column}3`,
      "=SUM(A2:A4)",
    ],
    hint: "Find the column with that heading, then include every number in it.",
    whyRight: `The heading ${headingsByColumn[column]} is at the top of column ${column}, and its numbers are in rows 2, 3 and 4. SUM with ${column}2:${column}4 adds every cell from the first to the last.`,
    whyNot: `Using ${otherColumn}2:${otherColumn}4 adds the ${headingsByColumn[otherColumn]} numbers instead, and A2:A4 holds words, which cannot be added up. Both ${column}2:${column}3 and ${column}2+${column}3 stop too early, so they leave out the number in ${column}4.`,
  };
};

const spreadsheetSums = defineComputingGame({
  gameType: "spreadsheet-sums",
  title: "Spreadsheet Sums",
  skillId: "computing.spreadsheets",
  instruction: "Use the cells and formulas to find the answer.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildSpreadsheetSumsQuestion(difficulty, random)),
  },
});

const modelMaker = defineComputingGame({
  gameType: "model-maker",
  title: "Model Maker",
  skillId: "computing.3d-modelling",
  instruction: "How is the 3D model built?",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which 3D shape makes the roof of this house?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cube", colour: "red", position: [0, 0, 0] },
            { shape: "pyramid", colour: "blue", position: [0, 1, 0] },
          ],
        },
        answer: "Pyramid",
        distractors: ["Cube", "Sphere", "Cylinder", "Cone"],
        hint: "It has a square bottom and triangle sides that meet at a point.",
        whyRight:
          "A pyramid has a base and triangular faces that slope up to meet at a point. Its square base fits neatly on top of the cube, which makes a good roof.",
        whyNot:
          "The cube is the main part of the house, underneath the roof. A sphere is round like a ball, a cylinder has two flat circular ends, and a cone has a point but its base is a circle.",
      },
      {
        ask: "How many cubes make this tower?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cube", colour: "yellow", position: [0, 0, 0] },
            { shape: "cube", colour: "green", position: [0, 1, 0] },
            { shape: "cube", colour: "purple", position: [0, 2, 0] },
          ],
        },
        answer: "3",
        distractors: ["1", "2", "4", "5"],
        whyRight:
          "The tower has one yellow, one green and one purple cube stacked up, and 1 + 1 + 1 = 3. Each colour is a separate shape in the model.",
        whyNot:
          "Answering 1 treats the whole tower as a single shape, and 2 misses one of the colours. There are only three colours, one for each cube, so 4 and 5 count too many.",
      },
      {
        ask: "How many cubes make this wall?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cube", colour: "orange", position: [-1, 0, 0] },
            { shape: "cube", colour: "orange", position: [0, 0, 0] },
            { shape: "cube", colour: "orange", position: [1, 0, 0] },
            { shape: "cube", colour: "red", position: [-1, 1, 0] },
            { shape: "cube", colour: "red", position: [0, 1, 0] },
            { shape: "cube", colour: "red", position: [1, 1, 0] },
          ],
        },
        answer: "6",
        distractors: ["3", "4", "5", "8"],
        hint: "Count the bottom row, then the top row.",
        whyRight:
          "There are 3 orange cubes in the bottom row and 3 red cubes in the top row. Two rows of three make 2 × 3 = 6.",
        whyNot:
          "Only one row gives 3, and answers of 4 or 5 miss some of the cubes. Answering 8 would need two rows of four, but each row here has three.",
      },
      {
        ask: "Which shapes make this rocket?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cylinder", colour: "blue", position: [0, 0, 0] },
            { shape: "cylinder", colour: "blue", position: [0, 1, 0] },
            { shape: "cone", colour: "red", position: [0, 2, 0] },
          ],
        },
        answer: "Cylinders and a cone",
        distractors: [
          "Cubes and a pyramid",
          "Spheres and a cone",
          "Cuboids and a prism",
        ],
        whyRight:
          "The tall blue body is made of cylinders, which have flat circular ends and a curved side. The red nose is a cone, because it narrows from a circle to a point.",
        whyNot:
          "Cubes, cuboids, prisms and pyramids all have flat faces and straight edges, but the rocket's body is curved. Spheres are round all over, so they would not stack into a straight tube.",
      },
      {
        ask: "What 3D shape is the snowman's body made from?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "sphere", colour: "blue", position: [0, 0, 0] },
            {
              shape: "sphere",
              colour: "blue",
              position: [0, 1, 0],
              size: [0.7, 0.7, 0.7],
            },
          ],
        },
        answer: "Sphere",
        distractors: ["Cube", "Cone", "Cylinder", "Pyramid"],
        whyRight:
          "Both parts of the body are round like a ball. A sphere has one curved surface, with no edges and no corners.",
        whyNot:
          "A cube has six flat square faces, and a pyramid has flat sides that meet at a point. A cone and a cylinder are partly curved, but each has at least one flat circular face.",
      },
      {
        ask: "What 3D shape is this tent?",
        scene: {
          kind: "model-workbench",
          parts: [
            {
              shape: "prism",
              colour: "green",
              position: [0, 0, 0],
              size: [2, 1, 1],
            },
          ],
        },
        answer: "Triangular prism",
        distractors: ["Pyramid", "Cube", "Cylinder", "Sphere"],
        hint: "Its ends are triangles and its sides are rectangles.",
        whyRight:
          "A prism keeps the same shape all the way through. This tent has a triangle at each end and rectangles joining them, so it is a triangular prism.",
        whyNot:
          "A pyramid also has triangles, but they meet at a single point instead of running along the tent. A cube has only square faces, and cylinders and spheres have curved surfaces.",
      },
      {
        ask: "How many cylinders are used as the table legs?",
        scene: {
          kind: "model-workbench",
          parts: [
            {
              shape: "cuboid",
              colour: "orange",
              position: [0, 1, 0],
              size: [3, 0.3, 2],
            },
            {
              shape: "cylinder",
              colour: "yellow",
              position: [-1, 0, -0.7],
              size: [0.3, 1, 0.3],
            },
            {
              shape: "cylinder",
              colour: "yellow",
              position: [1, 0, -0.7],
              size: [0.3, 1, 0.3],
            },
            {
              shape: "cylinder",
              colour: "yellow",
              position: [-1, 0, 0.7],
              size: [0.3, 1, 0.3],
            },
            {
              shape: "cylinder",
              colour: "yellow",
              position: [1, 0, 0.7],
              size: [0.3, 1, 0.3],
            },
          ],
        },
        answer: "4",
        distractors: ["2", "3", "5", "6"],
        whyRight:
          "There is one yellow cylinder at each corner of the table top. A rectangle has four corners, so there are four legs.",
        whyNot:
          "Answering 2 counts only one side of the table, and 3 misses a leg, perhaps one hidden at the back. Answering 5 may count the table top as well, but that is a cuboid, and 6 is more than there are.",
      },
      {
        ask: "Which 3D shape is the flat table top?",
        scene: {
          kind: "model-workbench",
          parts: [
            {
              shape: "cuboid",
              colour: "orange",
              position: [0, 1, 0],
              size: [3, 0.3, 2],
            },
            {
              shape: "cylinder",
              colour: "yellow",
              position: [-1, 0, 0],
              size: [0.3, 1, 0.3],
            },
            {
              shape: "cylinder",
              colour: "yellow",
              position: [1, 0, 0],
              size: [0.3, 1, 0.3],
            },
          ],
        },
        answer: "Cuboid",
        distractors: ["Sphere", "Cone", "Pyramid", "Cylinder"],
        whyRight:
          "A cuboid is a box shape with six rectangular faces. This one has been made wide and thin, but squashing a box flat still leaves a cuboid.",
        whyNot:
          "A sphere and a cone have curved surfaces, and a pyramid comes to a point, so none makes a flat, rectangular top. The cylinders in this model are the legs.",
      },
      {
        ask: "You want this block taller without adding shapes. Which tool helps?",
        scene: {
          kind: "model-workbench",
          parts: [{ shape: "cuboid", colour: "purple", position: [0, 0, 0] }],
        },
        answer: "Resize it",
        distractors: ["Delete it", "Change its colour", "Copy it"],
        hint: "You want to change how big it is.",
        whyRight:
          "Resizing changes a shape's measurements. If you stretch the cuboid upwards, its height grows and there is still just one shape in the model.",
        whyNot:
          "Deleting would remove the block, and changing the colour would leave it the same height. Copying makes a second block, but you wanted to do it without adding any shapes.",
      },
      {
        ask: "How can you see the back of your model?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cube", colour: "red", position: [0, 0, 0] },
            { shape: "cone", colour: "yellow", position: [0, 1, 0] },
          ],
        },
        answer: "Rotate the view",
        distractors: [
          "Delete the front",
          "Make it smaller",
          "Change the colour",
        ],
        whyRight:
          "Rotating the view is like walking round the model. You see it from another side, and the model itself does not change at all.",
        whyNot:
          "Deleting the front would spoil the model just to see behind it. Making it smaller or changing its colour alters the shape or the look, but you would still be facing the front.",
      },
      {
        ask: "You want the roof and house to move together. What should you do?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cube", colour: "green", position: [0, 0, 0] },
            { shape: "pyramid", colour: "red", position: [0, 1, 0] },
          ],
        },
        answer: "Group them",
        distractors: ["Delete the roof", "Colour them the same", "Undo"],
        hint: "Joining shapes so they act as one object has a special name.",
        whyRight:
          "Grouping joins separate shapes so that the program treats them as one object. When you drag the group, the roof stays in place on the house.",
        whyNot:
          "Deleting the roof leaves nothing to move with the house. Shapes with the same colour are still separate, and Undo only takes back the last thing you did.",
      },
      {
        ask: "The roof is floating above the house. How do you fix it?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cube", colour: "blue", position: [0, 0, 0] },
            { shape: "pyramid", colour: "red", position: [0, 2, 0] },
          ],
        },
        answer: "Move it down onto the house",
        distractors: [
          "Make it bigger",
          "Move it up higher",
          "Change it to a sphere",
        ],
        whyRight:
          "There is a gap between the pyramid and the cube. Lowering the roof along the up and down direction closes that gap, so that it rests on the house.",
        whyNot:
          "Making the roof bigger changes its size when it is the position that is wrong. Moving it higher makes the gap larger, and a sphere in the same place would still be floating.",
      },
      {
        ask: "How many cones are on top of this castle?",
        scene: {
          kind: "model-workbench",
          parts: [
            { shape: "cylinder", colour: "purple", position: [-1, 0, 0] },
            { shape: "cone", colour: "red", position: [-1, 1, 0] },
            { shape: "cube", colour: "yellow", position: [0, 0, 0] },
            { shape: "cylinder", colour: "purple", position: [1, 0, 0] },
            { shape: "cone", colour: "red", position: [1, 1, 0] },
          ],
        },
        answer: "2",
        distractors: ["1", "3", "4", "5"],
        whyRight:
          "The castle has a purple tower on each side, and each tower has one red cone on top. That makes 2 cones altogether.",
        whyNot:
          "Counting only one tower gives 1. Answers of 3, 4 or 5 count other parts too, because the two towers are cylinders and the middle of the castle is a cube.",
      },
      {
        ask: "A 3D shape has width, height and what else?",
        scene: {
          kind: "model-workbench",
          parts: [
            {
              shape: "cuboid",
              colour: "green",
              position: [0, 0, 0],
              size: [2, 1, 1],
            },
          ],
        },
        answer: "Depth",
        distractors: ["Colour", "Speed", "Sound", "Weight"],
        hint: "It is how far the shape goes from front to back.",
        whyRight:
          "The three dimensions are width, height and depth. Depth is how far a shape goes from front to back, and it is what makes a shape solid instead of flat.",
        whyNot:
          "Colour describes how a shape looks and weight describes how heavy it is, but neither is a dimension. Speed is about movement and sound is about what you hear, so they do not measure a shape's size.",
      },
    ],
  },
});

const buildStepBlocks = (stepSize: number, hasReset: boolean): CodeBlock[] => [
  { text: "On start", category: "event" },
  { text: "Set steps to 0", category: "variables", depth: 1 },
  { text: "On shake", category: "event" },
  {
    text: `Change steps by ${String(stepSize)}`,
    category: "variables",
    depth: 1,
  },
  { text: "Show steps", category: "looks", depth: 1 },
  ...(hasReset
    ? [
        { text: "On button A", category: "event" as const },
        { text: "Set steps to 0", category: "variables" as const, depth: 1 },
      ]
    : []),
];

const stepSizes: Record<ComputingDifficulty, readonly number[]> = {
  1: [1],
  2: [1, 2],
  3: [2, 3],
};

const describeShakes = (count: number): string =>
  count === 1 ? "shake once" : `shake ${String(count)} times`;

const buildStepCounterQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const stepSize = pickOne(stepSizes[difficulty], random);
  const isWorkingBackwards = random() < 0.3;
  if (isWorkingBackwards) {
    const shakes = pickWholeNumber(3, difficulty === 1 ? 9 : 8, random);
    const shown = shakes * stepSize;
    return {
      ask: `From the start you only shake the board. It shows ${String(shown)}. How many shakes?`,
      scene: {
        kind: "code-stack",
        blocks: buildStepBlocks(stepSize, false),
        gadget: { kind: "led-board", shows: String(shown) },
      },
      answer: String(shakes),
      distractors: buildNumberChoices(shakes, [shown], random).filter(
        (choice) => choice !== "0",
      ),
      hint: `Each shake changes steps by ${String(stepSize)}.`,
      whyRight: `The variable steps starts at 0 and goes up by ${String(stepSize)} with each shake. To work backwards, divide the total by the change: ${String(shown)} ÷ ${String(stepSize)} = ${String(shakes)}.`,
      whyNot: `${shown === shakes ? "Each shake adds exactly 1, so the number of shakes has to match the number on the board." : `${String(shown)} is the number of steps on the board, not the number of shakes, because each shake adds ${String(stepSize)}.`} Fewer than ${String(shakes)} shakes would show a smaller number, and more than ${String(shakes)} would show a bigger one.`,
    };
  }
  const phaseCount = difficulty;
  const phases = Array.from({ length: phaseCount }, () =>
    pickWholeNumber(2, difficulty === 1 ? 9 : 6, random),
  );
  const lastPhase = phases.at(-1) ?? 0;
  const answer = lastPhase * stepSize;
  const totalShakes = phases.reduce((total, count) => total + count, 0);
  const withoutReset = totalShakes * stepSize;
  const describedPhases = phases.map(describeShakes).join(", press A, ");
  const plan = `${describedPhases.charAt(0).toUpperCase()}${describedPhases.slice(1)}`;
  const everyShakeReason =
    stepSize === 1
      ? "each shake adds 1"
      : `each shake adds ${String(stepSize)}, not 1`;
  const shakeSum = `${String(lastPhase)} × ${String(stepSize)} = ${String(answer)}`;
  const forgottenStepSize =
    stepSize === 1
      ? ""
      : ` Counting the ${String(lastPhase)} shakes without multiplying forgets that ${everyShakeReason}.`;
  return {
    ask: `${plan}. What does the board show?`,
    scene: {
      kind: "code-stack",
      blocks: buildStepBlocks(stepSize, difficulty > 1),
      gadget: { kind: "led-board", shows: "?" },
    },
    answer: String(answer),
    distractors: buildNumberChoices(answer, [withoutReset, lastPhase], random),
    hint:
      difficulty === 1
        ? "Each shake runs the On shake blocks once."
        : "Pressing A sets steps back to 0. Count only what happens after that.",
    whyRight:
      phaseCount === 1
        ? `The variable steps is set to 0 at the start. Each shake runs the On shake blocks once and adds ${String(stepSize)}, so ${String(lastPhase)} shakes give ${shakeSum}.`
        : `Pressing button A sets steps back to 0, so only the shakes after the last press count. There are ${String(lastPhase)} of them and each one adds ${String(stepSize)}, so the board shows ${shakeSum}.`,
    whyNot:
      phaseCount === 1
        ? `Every shake counts once and nothing else changes steps. A smaller number misses a shake, and a bigger number counts one twice or starts from 1 instead of 0.`
        : `Adding up all the shakes gives ${String(withoutReset)}, but that ignores the reset when A is pressed.${forgottenStepSize} Other numbers come from miscounting the last set of shakes.`,
  };
};

const stepCounter = defineComputingGame({
  gameType: "step-counter",
  title: "Step Counter",
  skillId: "computing.sensing-movement",
  instruction: "Read the code. What will the board show?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildStepCounterQuestion(difficulty, random),
      ),
  },
});

const gameDesigner = defineComputingGame({
  gameType: "game-designer",
  title: "Game Designer",
  skillId: "computing.design-a-game",
  instruction: "Plan your game and choose the right card.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Designing a game: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: [
            "Plan the idea",
            "Draw the sprites",
            "Write the code",
            "Test the game",
          ],
          missingIndex: 2,
        },
        answer: "Write the code",
        distractors: ["Sell the game", "Delete the sprites", "Switch it off"],
        hint: "The sprites are drawn, but they cannot move yet.",
        whyRight:
          "The sprites have been drawn, but code is what makes them move and react. It has to be written before the test, because without it there is nothing to test.",
        whyNot:
          "Selling the game would only make sense once it works. Deleting the sprites throws away the step before, and switching it off would stop the project instead of moving it on.",
      },
      {
        ask: "In a maze game, which part needs a variable?",
        scene: {
          kind: "story-cards",
          cards: ["Maze walls", "Player sprite", "Score", "Background"],
        },
        answer: "Score",
        distractors: ["Maze walls", "Player sprite", "Background"],
        hint: "A variable stores a value that changes while you play.",
        whyRight:
          "A variable stores a value that can change while a program runs. The score goes up as you play, so the game needs somewhere to keep the latest number.",
        whyNot:
          "The maze walls and the background stay the same throughout the game. The player sprite is a picture on the screen, and the picture itself is not a value being counted.",
      },
      {
        ask: "In a catch game, which card is an input?",
        scene: {
          kind: "story-cards",
          cards: ["Arrow keys", "Falling apples", "Score display", "Music"],
        },
        answer: "Arrow keys",
        distractors: ["Falling apples", "Score display", "Music"],
        hint: "An input is how the player tells the game what to do.",
        whyRight:
          "An input is information that goes into the program. Pressing the arrow keys tells the game which way to move the player.",
        whyNot:
          "Falling apples and the score display are shown on the screen, and music is played through the speakers. All of these come out of the game to you, so they are outputs.",
      },
      {
        ask: "Splitting a game into smaller parts like this is called what?",
        scene: {
          kind: "story-cards",
          cards: ["Space game", "Rocket", "Asteroids", "Score"],
          highlightIndex: 0,
        },
        answer: "Decomposition",
        distractors: ["Debugging", "Repetition", "Downloading"],
        whyRight:
          "Decomposition means breaking a big problem into smaller ones. The space game becomes the rocket, the asteroids and the score, and each part is easier to build and test.",
        whyNot:
          "Debugging is finding and fixing mistakes in code, and repetition is running the same steps more than once. Downloading is copying a file from the internet to your device.",
      },
      {
        ask: "Which card is a rule of the game?",
        scene: {
          kind: "story-cards",
          cards: [
            "Green background",
            "Touch lava: lose life",
            "Cat sprite",
            "Jump sound",
          ],
        },
        answer: "Touch lava: lose life",
        distractors: ["Green background", "Cat sprite", "Jump sound"],
        hint: "A rule says what happens when something occurs.",
        whyRight:
          "A rule says what happens when something takes place. Here, touching the lava is the event and losing a life is the result.",
        whyNot:
          "The green background, cat sprite and jump sound are things you see or hear. They make the game look and sound good, but they do not say what will happen when you play.",
      },
      {
        ask: "Which variable should count how many tries a player has left?",
        scene: {
          kind: "story-cards",
          cards: ["score", "lives", "speed", "timer"],
        },
        answer: "lives",
        distractors: ["score", "speed", "timer"],
        whyRight:
          "Each life is one more try. The variable called lives goes down when the player makes a mistake, and the game can end when it reaches 0.",
        whyNot:
          "The score counts points, and speed stores how fast something moves. A timer keeps track of time, so none of these tells you how many tries are left.",
      },
      {
        ask: "What is a sprite in a computer game?",
        scene: {
          kind: "story-cards",
          cards: ["Hero", "Dragon", "Coin"],
        },
        answer: "A character or object",
        distractors: ["A type of drink", "The game's price", "A broken block"],
        hint: "All three cards are examples of sprites.",
        whyRight:
          "A sprite is a picture that a program can control. Heroes, dragons and coins are all sprites, because the code can move them, hide them or change how they look.",
        whyNot:
          "Sprite is also the name of a drink, but the word means something different in computing. It has nothing to do with the cost of a game, and it is not a block that has broken.",
      },
      {
        ask: "In a racing game, which card needs a variable that changes?",
        scene: {
          kind: "story-cards",
          cards: ["Track picture", "Car speed", "Game title", "Finish line"],
        },
        answer: "Car speed",
        distractors: ["Track picture", "Game title", "Finish line"],
        whyRight:
          "During a race the car speeds up and slows down. A variable can store its speed at each moment, and the code can update it as the player drives.",
        whyNot:
          "The track picture, the game title and the finish line stay the same throughout the race. Nothing about them has to be updated, so they do not need a variable that changes.",
      },
      {
        ask: "Testers say your game is too hard. What should you do next?",
        scene: {
          kind: "story-cards",
          cards: ["Plan", "Build", "Test", "Improve"],
          highlightIndex: 3,
        },
        answer: "Change it and test again",
        distractors: [
          "Ignore the testers",
          "Delete the game",
          "Make it even harder",
        ],
        hint: "Designers improve their game using feedback.",
        whyRight:
          "Testing shows you how real players find the game. You use their feedback to make it easier, then test again to find out whether your change worked.",
        whyNot:
          "Ignoring the testers wastes helpful feedback. Deleting the game throws away work that only needs improving, and making it harder does the opposite of what they asked for.",
      },
      {
        ask: "In a catch game, which card is an output?",
        scene: {
          kind: "story-cards",
          cards: ["Mouse click", "Key press", "Score on screen", "Tilting"],
        },
        answer: "Score on screen",
        distractors: ["Mouse click", "Key press", "Tilting"],
        hint: "An output is something the game shows or plays to you.",
        whyRight:
          "An output is information that comes out of the program. The score is worked out by the game and then shown to the player on the screen.",
        whyNot:
          "A mouse click, a key press and tilting the device are all things the player does. They send information into the game, so they are inputs.",
      },
      {
        ask: "What should a game designer do before writing any code?",
        scene: {
          kind: "story-cards",
          cards: ["?", "Build", "Test", "Improve"],
          missingIndex: 0,
        },
        answer: "Plan and sketch it",
        distractors: ["Share it online", "Fix the bugs", "Print the score"],
        whyRight:
          "A plan sets out how the game will look and what its rules are. It is much quicker to change a sketch than to rewrite code, so good designers plan first.",
        whyNot:
          "There is nothing to share online until the game has been made. Bugs are mistakes in code, so they cannot be fixed before any is written, and a score cannot be printed before the game exists.",
      },
      {
        ask: "The player touches a coin. What should happen to the score?",
        scene: {
          kind: "story-cards",
          cards: ["Player", "touches coin", "score ?"],
          missingIndex: 2,
        },
        answer: "Score goes up",
        distractors: ["Score goes to 0", "Game ends", "Nothing happens"],
        whyRight:
          "Collecting a coin is usually a reward. The code notices that the two sprites are touching and then adds points to the score variable.",
        whyNot:
          "Setting the score to 0 or ending the game would punish the player for doing well. If nothing happened, there would be no reason to collect coins.",
      },
    ],
  },
});

interface DebugPart {
  block: CodeBlock;
  job: string;
}

interface DebugSlot extends DebugPart {
  wrongTexts: string[];
  need: string;
  whyOthersFail: string;
}

interface DebugPlan {
  goal: string;
  blocks: CodeBlock[];
  jobs: string[];
  slots: { blockIndex: number; slot: DebugSlot }[];
}

const listNearbyNumbers = (value: number, smallest: number): number[] =>
  [value - 2, value - 1, value + 1, value + 2, value + 3].filter(
    (candidate) => candidate >= smallest && candidate !== value,
  );

const buildNumberSlot = (
  category: CodeBlock["category"],
  depth: number,
  value: number,
  smallest: number,
  describe: (amount: number) => string,
  reasons: Pick<DebugSlot, "job" | "need" | "whyOthersFail">,
): DebugSlot => ({
  block: { text: describe(value), category, depth },
  wrongTexts: listNearbyNumbers(value, smallest).map(describe),
  ...reasons,
});

const explainStartSlot = (
  name: string,
  start: number,
): Pick<DebugSlot, "job" | "need" | "whyOthersFail"> => ({
  job: `gives ${name} the right starting number`,
  need: `The goal says that ${name} ${name === "score" ? "starts" : "start"} at ${String(start)}`,
  whyOthersFail: `Any other number here gives ${name} the wrong starting value. Everything after it builds on that value, so the final result would be wrong as well.`,
});

const explainRepeatSlot = (
  times: number,
  amount: number,
): Pick<DebugSlot, "job" | "need" | "whyOthersFail"> => ({
  job: "runs the loop the right number of times",
  need: `The goal says to add ${String(amount)} a total of ${String(times)} times`,
  whyOthersFail: `Fewer than ${String(times)} repeats would add ${String(amount)} too few times, and more than ${String(times)} would add it too many times. Either way, the final score would be wrong.`,
});

const explainAmountSlot = (
  name: string,
  amount: number,
): Pick<DebugSlot, "job" | "need" | "whyOthersFail"> => ({
  job: "adds the right amount",
  need: `The goal says to add ${String(amount)} at this point`,
  whyOthersFail: `The number in the block is the amount that ${name} ${name === "score" ? "goes" : "go"} up by. Any number other than ${String(amount)} adds too much or too little, so the final total would not match the goal.`,
});

const buildDebugPlan = (
  goal: string,
  parts: readonly (DebugPart | DebugSlot)[],
): DebugPlan => ({
  goal,
  blocks: parts.map(({ block }) => block),
  jobs: parts.map(({ job }) => job),
  slots: parts.flatMap((part, blockIndex) =>
    "need" in part ? [{ blockIndex, slot: part }] : [],
  ),
});

const startPart: DebugPart = {
  block: { text: "When game starts", category: "event" },
  job: "sets the program going",
};

const buildShowPart = (name: string): DebugPart => ({
  block: { text: `Show ${name}`, category: "looks" },
  job: "puts the result on the screen",
});

const buildLivesPlan = (random: () => number): DebugPlan => {
  const start = pickWholeNumber(3, 6, random);
  const lost = pickWholeNumber(1, 2, random);
  return buildDebugPlan(
    `Goal: lives start at ${String(start)}, then you lose ${String(lost)}.`,
    [
      startPart,
      buildNumberSlot(
        "variables",
        0,
        start,
        1,
        (amount) => `Set lives to ${String(amount)}`,
        explainStartSlot("lives", start),
      ),
      {
        block: {
          text: `Change lives by -${String(lost)}`,
          category: "variables",
        },
        wrongTexts: [
          `Change lives by ${String(lost)}`,
          `Change lives by -${String(lost + 1)}`,
          `Change lives by -${String(lost + 2)}`,
        ],
        job: "takes away the right number of lives",
        need: `The goal says that you lose ${String(lost)}, and losing lives makes the number go down`,
        whyOthersFail: `Changing lives by ${String(lost)}, with no minus sign, would give the player extra lives. Changing by -${String(lost + 1)} or -${String(lost + 2)} does take lives away, but it takes too many.`,
      },
      buildShowPart("lives"),
    ],
  );
};

const buildCoinsPlan = (random: () => number): DebugPlan => {
  const first = pickWholeNumber(2, 5, random);
  const second = pickWholeNumber(6, 9, random);
  return buildDebugPlan(
    `Goal: coins start at 0, add ${String(first)}, then add ${String(second)}.`,
    [
      startPart,
      buildNumberSlot(
        "variables",
        0,
        0,
        0,
        (amount) => `Set coins to ${String(amount)}`,
        explainStartSlot("coins", 0),
      ),
      buildNumberSlot(
        "variables",
        0,
        first,
        1,
        (amount) => `Change coins by ${String(amount)}`,
        explainAmountSlot("coins", first),
      ),
      buildNumberSlot(
        "variables",
        0,
        second,
        1,
        (amount) => `Change coins by ${String(amount)}`,
        explainAmountSlot("coins", second),
      ),
      buildShowPart("coins"),
    ],
  );
};

const buildRepeatPlan = (random: () => number): DebugPlan => {
  const start = pickWholeNumber(0, 9, random);
  const times = pickWholeNumber(3, 6, random);
  const amount = pickWholeNumber(2, 9, random);
  return buildDebugPlan(
    `Goal: score starts at ${String(start)}, add ${String(amount)} points, ${String(times)} times.`,
    [
      startPart,
      buildNumberSlot(
        "variables",
        0,
        start,
        0,
        (value) => `Set score to ${String(value)}`,
        explainStartSlot("score", start),
      ),
      buildNumberSlot(
        "control",
        0,
        times,
        2,
        (value) => `Repeat ${String(value)} times`,
        explainRepeatSlot(times, amount),
      ),
      buildNumberSlot(
        "variables",
        1,
        amount,
        1,
        (value) => `Change score by ${String(value)}`,
        explainAmountSlot("score", amount),
      ),
      buildShowPart("score"),
    ],
  );
};

const buildWinPlan = (random: () => number): DebugPlan => {
  const times = pickWholeNumber(3, 6, random);
  const amount = pickWholeNumber(2, 5, random);
  const target = pickWholeNumber(8, 20, random);
  return buildDebugPlan(
    `Goal: from 0, add ${String(amount)}, ${String(times)} times. If score > ${String(target)}, say You win!`,
    [
      buildNumberSlot(
        "variables",
        0,
        0,
        0,
        (value) => `Set score to ${String(value)}`,
        explainStartSlot("score", 0),
      ),
      buildNumberSlot(
        "control",
        0,
        times,
        2,
        (value) => `Repeat ${String(value)} times`,
        explainRepeatSlot(times, amount),
      ),
      buildNumberSlot(
        "variables",
        1,
        amount,
        1,
        (value) => `Change score by ${String(value)}`,
        explainAmountSlot("score", amount),
      ),
      {
        block: {
          text: `If score > ${String(target)} then`,
          category: "control",
        },
        wrongTexts: [
          `If score < ${String(target)} then`,
          `If score = ${String(target)} then`,
          `If score > ${String(target + 2)} then`,
        ],
        job: "checks for a winning score",
        need: `The goal says the player wins when the score is greater than ${String(target)}, and the symbol > means greater than`,
        whyOthersFail: `The symbol < means less than, so it would reward low scores. The symbol = is only true for exactly ${String(target)}, and checking for more than ${String(target + 2)} would miss winning scores of ${String(target + 1)} and ${String(target + 2)}.`,
      },
      {
        block: { text: "Say You win!", category: "looks", depth: 1 },
        job: "gives the winning message",
      },
    ],
  );
};

const debugPlanBuilders: Record<
  ComputingDifficulty,
  readonly ((random: () => number) => DebugPlan)[]
> = {
  1: [buildLivesPlan, buildCoinsPlan],
  2: [buildRepeatPlan, buildCoinsPlan],
  3: [buildWinPlan, buildRepeatPlan],
};

const buildDebugDetectiveQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const plan = pickOne(debugPlanBuilders[difficulty], random)(random);
  const { blockIndex: bugIndex, slot } = pickOne(plan.slots, random);
  const { wrongTexts } = slot;
  const bugText = pickOne(wrongTexts, random);
  const correctText = plan.blocks[bugIndex].text;
  const isAskingForFix = random() < 0.5;
  const blocks = plan.blocks.map((block, index) =>
    index === bugIndex
      ? { ...block, text: bugText, isHighlighted: isAskingForFix }
      : block,
  );
  const blockTexts = blocks.map(({ text }) => text);
  if (new Set(blockTexts).size !== blockTexts.length) {
    return undefined;
  }
  const scene = { kind: "code-stack" as const, blocks };
  const whyRight = `${slot.need}, so the program needs "${correctText}". The block there says "${bugText}" instead, which does not match the goal.`;
  if (isAskingForFix) {
    const otherWrong = shuffleValues(
      wrongTexts.filter((text) => text !== bugText),
      random,
    );
    return {
      ask: `${plan.goal} Fix the glowing block.`,
      scene,
      answer: correctText,
      distractors: [bugText, ...otherWrong],
      hint: "Read the goal again and match each number to the code.",
      whyRight,
      whyNot: slot.whyOthersFail,
    };
  }
  return {
    ask: `${plan.goal} Which block is wrong?`,
    scene,
    answer: bugText,
    distractors: blockTexts.filter((text) => text !== bugText),
    hint: "Check each block against the goal, one at a time.",
    whyRight,
    whyNot: `The other blocks all match the goal. ${plan.blocks
      .flatMap(({ text }, index) =>
        index === bugIndex ? [] : [`"${text}" ${plan.jobs[index]}.`],
      )
      .join(" ")}`,
  };
};

const debugDetective = defineComputingGame({
  gameType: "debug-detective",
  title: "Debug Detective",
  skillId: "computing.debug-with-variables",
  instruction: "Find or fix the bug in the program.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildDebugDetectiveQuestion(difficulty, random)),
  },
});

const emailNetwork = {
  kind: "network-map" as const,
  nodes: [
    { id: "amy", device: "laptop" as const, label: "Amy", column: 0, row: 1 },
    {
      id: "home-router",
      device: "router" as const,
      label: "Router",
      column: 1,
      row: 1,
    },
    {
      id: "amy-mail",
      device: "server" as const,
      label: "Amy mail",
      column: 2,
      row: 0,
    },
    {
      id: "ben-mail",
      device: "server" as const,
      label: "Ben mail",
      column: 3,
      row: 0,
    },
    {
      id: "ben-router",
      device: "router" as const,
      label: "Router",
      column: 3,
      row: 2,
    },
    { id: "ben", device: "tablet" as const, label: "Ben", column: 4, row: 1 },
  ],
  links: [
    ["amy", "home-router"],
    ["home-router", "amy-mail"],
    ["amy-mail", "ben-mail"],
    ["ben-mail", "ben-router"],
    ["ben-router", "ben"],
  ] satisfies [string, string][],
};

const videoNetwork = {
  kind: "network-map" as const,
  nodes: [
    { id: "zara", device: "laptop" as const, label: "Zara", column: 0, row: 1 },
    {
      id: "router-one",
      device: "router" as const,
      label: "Router",
      column: 1,
      row: 1,
    },
    {
      id: "router-two",
      device: "router" as const,
      label: "Router",
      column: 2,
      row: 0,
    },
    {
      id: "router-three",
      device: "router" as const,
      label: "Router",
      column: 2,
      row: 2,
    },
    {
      id: "router-four",
      device: "router" as const,
      label: "Router",
      column: 3,
      row: 1,
    },
    { id: "gran", device: "phone" as const, label: "Gran", column: 4, row: 1 },
  ],
  links: [
    ["zara", "router-one"],
    ["router-one", "router-two"],
    ["router-one", "router-three"],
    ["router-two", "router-four"],
    ["router-three", "router-four"],
    ["router-four", "gran"],
  ] satisfies [string, string][],
};

const emailRoute = ["amy", "home-router", "amy-mail", "ben-mail"];

const messageRoute = defineComputingGame({
  gameType: "message-route",
  title: "Message Route",
  skillId: "computing.internet-communication",
  instruction: "How does the message travel?",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Amy emails Ben, but Ben's tablet is switched off. Where does the email wait?",
        scene: { ...emailNetwork, route: emailRoute },
        answer: "On Ben's mail server",
        distractors: [
          "On Amy's laptop",
          "In the router",
          "Inside the cable",
          "It disappears",
        ],
        hint: "A server is a computer that stores things and is always switched on.",
        whyRight:
          "A mail server is switched on all the time, so it can receive messages for Ben at any hour. It stores the email until his tablet connects and asks for it.",
        whyNot:
          "Amy's laptop has already sent the email. Routers and cables pass data along but do not keep it for later, and the email does not disappear, because storing it is the server's job.",
      },
      {
        ask: "Messages are split into small pieces to travel. What are they called?",
        scene: {
          ...videoNetwork,
          route: ["zara", "router-one", "router-two", "router-four", "gran"],
        },
        answer: "Packets",
        distractors: ["Pixels", "Folders", "Sprites", "Cells"],
        whyRight:
          "Data is split into small units called packets. Each one carries part of the message and the address it is going to, so routers know where to send it.",
        whyNot:
          "Pixels are the tiny dots that make up a digital picture, and folders keep files organised. Sprites are characters or objects in a game, and cells are the boxes in a spreadsheet.",
      },
      {
        ask: "When the packets reach Gran's phone, what happens to them?",
        scene: {
          ...videoNetwork,
          route: ["zara", "router-one", "router-three", "router-four", "gran"],
        },
        answer: "They are put back in order",
        distractors: [
          "They are thrown away",
          "They are printed",
          "They are sent back",
        ],
        hint: "The pieces have to be joined up to make the whole message again.",
        whyRight:
          "Packets are numbered, and they may arrive in a different order from the one they were sent in. The phone uses the numbers to rebuild the sound and pictures correctly.",
        whyNot:
          "Throwing the packets away would lose the message. They hold digital data, so they do not come out on paper, and they were meant for Gran's phone, so they are not sent back to Zara.",
      },
      {
        ask: "Can packets from the same message take different routes?",
        scene: {
          ...videoNetwork,
          route: ["zara", "router-one", "router-two", "router-four", "gran"],
        },
        answer: "Yes, they can",
        distractors: ["No, never", "Only for emails", "Only at night"],
        hint: "Look at the map. Is there more than one way to reach Gran?",
        whyRight:
          "Each packet carries its own address, so routers can send it whichever way is best at that moment. Here, packets can go through either the top router or the bottom one and still reach Gran.",
        whyNot:
          "Saying never would mean that one busy or broken link could stop a whole message. It works for all kinds of data, not only emails, and at any time of day, not only at night.",
      },
      {
        ask: "Which device sends packets the right way between networks?",
        scene: { ...videoNetwork, route: ["zara", "router-one"] },
        answer: "A router",
        distractors: ["A printer", "A speaker", "A keyboard", "A mouse"],
        whyRight:
          "A router reads the address on each packet and passes it on to the next part of the journey. Routers join networks together, so they work a bit like sorting offices.",
        whyNot:
          "A printer puts documents on paper, and a speaker plays sound. A keyboard and a mouse are for giving a computer instructions, so none of them directs data between networks.",
      },
      {
        ask: "Zara is on a video call with Gran. What is being sent?",
        scene: {
          ...videoNetwork,
          route: ["zara", "router-one", "router-three", "router-four", "gran"],
        },
        answer: "Sound and video packets",
        distractors: ["Paper letters", "Only one big file", "Nothing at all"],
        whyRight:
          "The camera and microphone turn what they pick up into data. That data is split into packets and sent all the time, so Zara and Gran can see and hear each other live.",
        whyNot:
          "Paper letters travel by post, not over the internet. One big file could not be sent until the call was over, and if nothing were sent, the call would be silent and blank.",
      },
      {
        ask: "Follow the email. Where does it go straight after the router?",
        scene: { ...emailNetwork, route: emailRoute },
        answer: "Amy's mail server",
        distractors: ["Ben's tablet", "Ben's router", "Back to Amy"],
        hint: "Watch the moving packet and see where it stops next.",
        whyRight:
          "The laptop sends the email to the router, and the router passes it to Amy's own mail server. That server then sends it on towards Ben's.",
        whyNot:
          "Ben's router and Ben's tablet come much later in the journey, after Ben's mail server. The email is travelling away from Amy, so it does not go back to her.",
      },
      {
        ask: "Ben switches on his tablet. How does he get Amy's email?",
        scene: { ...emailNetwork, route: ["ben-mail", "ben-router", "ben"] },
        answer: "From his mail server",
        distractors: [
          "Straight from Amy's laptop",
          "From the printer",
          "It is posted",
        ],
        whyRight:
          "The email has been waiting on Ben's mail server. When the tablet connects, it asks the server for new messages, and the server sends them through Ben's router.",
        whyNot:
          "Amy's laptop sent the email earlier and may even be switched off by now. A printer only puts things on paper, and posting is for letters, so neither delivers an email.",
      },
      {
        ask: "What do we call a computer that stores emails and websites for others?",
        scene: { ...emailNetwork },
        answer: "A server",
        distractors: ["A router", "A tablet", "A keyboard", "A monitor"],
        whyRight:
          "A server provides a service to other computers. It stores emails, websites or files and sends them out when another device asks for them.",
        whyNot:
          "A router passes packets between networks but does not store websites. A tablet is a device that asks for information, a keyboard is for typing, and a monitor displays pictures.",
      },
      {
        ask: "Ben's email address is ben@school.example. What does the part after @ tell?",
        scene: { ...emailNetwork, route: ["amy-mail", "ben-mail"] },
        answer: "Which mail server to use",
        distractors: ["Ben's age", "Ben's password", "What the email says"],
        whyRight:
          "An email address has two parts. The part before the @ names the person, and the part after it, school.example, names the place whose mail server looks after their emails.",
        whyNot:
          "Your age and your password are private, so they are never shown by an address. The address is also separate from the message, so it cannot tell you what the email says.",
      },
      {
        ask: "Why are messages split into packets?",
        scene: {
          ...videoNetwork,
          route: ["zara", "router-one", "router-two", "router-four", "gran"],
        },
        answer: "Small pieces travel easily",
        distractors: [
          "To make them secret",
          "To make them bigger",
          "To delete them",
        ],
        hint: "Think about lots of people sharing the same roads.",
        whyRight:
          "Small packets can share the network with everyone else's, a bit like cars sharing a road. If one is lost, only that small piece has to be sent again and not the whole message.",
        whyNot:
          "Splitting a message does not hide it, as keeping it secret needs encryption, which means scrambling it into a code. Packets are smaller than the message, not bigger, and nothing is deleted.",
      },
      {
        ask: "A packet goes missing on the way. What happens?",
        scene: {
          ...videoNetwork,
          route: ["zara", "router-one", "router-three"],
        },
        answer: "It is sent again",
        distractors: [
          "The whole internet stops",
          "Gran's phone breaks",
          "Zara gets told off",
        ],
        whyRight:
          "The receiving device can tell from the packet numbers that one is missing. It asks for that packet, or the sender notices there was no reply, and a new copy is sent.",
        whyNot:
          "One lost packet is a normal event and does not stop the rest of the internet. It cannot damage Gran's phone, and it is nobody's fault, so Zara has done nothing wrong.",
      },
    ],
  },
});

const thinkBeforeYouShare = defineComputingGame({
  gameType: "think-before-you-share",
  title: "Think Before You Share",
  skillId: "computing.responsible-sharing",
  instruction: "Choose the kind and sensible thing to do.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "You took a funny photo of your friend. What should you do before posting it?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: {
            app: "social",
            lines: ["Photo: Leo pulling a face", "Post now?"],
          },
        },
        answer: "Ask your friend first",
        distractors: [
          "Post it straight away",
          "Add a mean caption",
          "Share it with everyone",
        ],
        hint: "How would you feel if someone posted a photo of you?",
        whyRight:
          "The photo shows Leo, so he should decide whether other people see it. Something that seems funny to you might embarrass him, and it is hard to remove once it is online.",
        whyNot:
          "Posting it straight away or sharing it with everyone takes that choice away from Leo. A mean caption would make things worse, because it invites other people to laugh at him.",
      },
      {
        ask: "This post says sharks are in the local pond. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Trending",
          screen: {
            app: "social",
            lines: ["SHARKS FOUND IN POND!!", "Share before it's deleted!"],
          },
        },
        answer: "Check a trusted site first",
        distractors: [
          "Share it with everyone",
          "Believe it at once",
          "Add more scary bits",
        ],
        hint: "Could this be fake news?",
        whyRight:
          "Capital letters, a shocking claim and pressure to share quickly are all signs of fake news. Most sharks live in the sea, so a trusted site is the place to find out whether it is true.",
        whyNot:
          "Sharing it could frighten people with something untrue. Believing it at once skips the checking, and adding more scary bits would make you one of the people spreading a false story.",
      },
      {
        ask: "Someone could take a screenshot of your post. What does that mean?",
        scene: {
          kind: "tablet-screen",
          title: "My post",
          screen: {
            app: "social",
            lines: ["Posted 2 minutes ago", "Deleted?"],
          },
        },
        answer: "It could be kept forever",
        distractors: [
          "It is deleted for good",
          "Only you can see it",
          "It turns private",
        ],
        whyRight:
          "A screenshot is a picture of whatever is on a screen. Someone else can keep it after you delete the post, so you can never be sure that every copy has gone.",
        whyNot:
          "Deleting removes your own post but not the copies that others have saved. If someone can take a screenshot, then other people can see it, and a screenshot does not make a post private.",
      },
      {
        ask: "This app is rated 13 and over. You are 10. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "App store",
          screen: {
            app: "social",
            lines: ["Chat-Zone app", "Age rating: 13+"],
          },
        },
        answer: "Don't use it, ask an adult",
        distractors: [
          "Fib about your age",
          "Use it in secret",
          "Get a friend to sign up",
        ],
        hint: "Age ratings are there to keep you safe.",
        whyRight:
          "The rating of 13+ means that the app may include content or contact that is not suitable for younger children. An adult can help you to find something safer to use.",
        whyNot:
          "Fibbing about your age, using it in secret or getting a friend to sign up are all ways round the rule. They would take away the protection that the rating is there to give you.",
      },
      {
        ask: "You want to use a popular song in your video. What should you check?",
        scene: {
          kind: "tablet-screen",
          title: "My video",
          screen: { app: "video", lines: ["Add music?", "Hit song by a band"] },
        },
        answer: "That you have permission",
        distractors: [
          "That it is loud",
          "That it is short",
          "Nothing, just use it",
        ],
        hint: "Music is protected by copyright.",
        whyRight:
          "A song belongs to the people who wrote and recorded it. Copyright means that you need their permission, or a licence, before you use it in a video you share.",
        whyNot:
          "How loud a song is makes no difference to who owns it, and even a short clip can be protected. Just using it could break copyright law, and your video might be removed.",
      },
      {
        ask: "Your classmate shared a drawing. Which comment is kind?",
        scene: {
          kind: "tablet-screen",
          title: "Art club",
          screen: {
            app: "social",
            lines: ["Mia shared a drawing", "of a dragon"],
          },
        },
        answer: "Great colours, well done!",
        distractors: ["That's rubbish", "LOL so bad", "Nobody likes it"],
        whyRight:
          "This comment picks out something specific that is good, the colours, and encourages Mia. Kind feedback makes people feel confident about sharing their work.",
        whyNot:
          "Calling the drawing rubbish, laughing at how bad it is or saying that nobody likes it would all hurt Mia. None of them gives her anything helpful, so she might stop sharing her art.",
      },
      {
        ask: "Someone leaves an unkind comment on your post. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Comments",
          screen: {
            app: "social",
            lines: ["Your post", "Comment: you're a loser"],
          },
        },
        answer: "Tell a trusted adult, report",
        distractors: [
          "Reply with something mean",
          "Keep it a secret",
          "Delete your account",
        ],
        hint: "It is not your fault. Who can help you?",
        whyRight:
          "A trusted adult can support you, and reporting lets the site's safety team take action. The comment is the other person's bad choice, so it is not your fault.",
        whyNot:
          "A mean reply usually makes the argument bigger. Keeping it secret leaves you to cope alone, and deleting your account means that you lose out when it was the other person who did wrong.",
      },
      {
        ask: "A post says: you won't believe what happens next! What might it be?",
        scene: {
          kind: "tablet-screen",
          title: "Feed",
          screen: {
            app: "social",
            lines: ["You won't believe this!", "Click to see!"],
          },
        },
        answer: "Clickbait",
        distractors: ["A school letter", "A trusted fact", "A help guide"],
        hint: "Some posts just want you to click.",
        whyRight:
          "Clickbait is a headline written to make you so curious that you click. It hides what the page is really about, because the site often earns money from every visit.",
        whyNot:
          "A school letter and a help guide tell you clearly what they are about. A trusted fact gives you the information itself, but this post only teases you and gives no facts at all.",
      },
      {
        ask: "Before posting this selfie, what should you remove?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: {
            app: "social",
            lines: ["Selfie at the park", "Badge: Elm Road School"],
          },
        },
        answer: "Your school's name",
        distractors: ["The trees", "Your smile", "The sky"],
        hint: "What could tell a stranger where to find you?",
        whyRight:
          "A school badge tells strangers where you are on most weekdays. If you cover or crop it, you can still share the picture without giving away private information.",
        whyNot:
          "The trees and the sky could be in almost any park, so they do not identify you. A smile is part of a happy photo and does not tell anybody where to find you.",
      },
      {
        ask: "You use a free picture whose creator asks for credit. What should you add?",
        scene: {
          kind: "tablet-screen",
          title: "My project",
          screen: {
            app: "document",
            lines: ["Picture by Tom Reed", "Free to use with credit"],
          },
        },
        answer: "The creator's name",
        distractors: ["Your own name", "Nothing at all", "A fake name"],
        whyRight:
          "The licence lets anyone use the picture as long as they credit the person who made it. Writing Tom Reed's name beside it follows that rule and is fair to him.",
        whyNot:
          "Putting your own name would claim his work as yours, and a fake name would mislead people. Adding nothing breaks the one condition that he set for using the picture.",
      },
      {
        ask: "A friend shares a video in the group chat that upsets you. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Group chat",
          screen: {
            app: "social",
            lines: ["Sam shared a video", "Pass it on!"],
          },
        },
        answer: "Tell a trusted adult",
        distractors: ["Pass it on", "Watch it again", "Keep it to yourself"],
        hint: "You never need to keep worrying things secret.",
        whyRight:
          "It is right to speak up when something upsets you. A trusted adult can talk it through with you, report the video and help to stop it spreading.",
        whyNot:
          "Passing it on could upset other people as well, and watching it again might make you feel worse. If you keep it to yourself, nobody will know that you need support.",
      },
      {
        ask: "A mean joke about a classmate is going round. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Group chat",
          screen: {
            app: "social",
            lines: ["Look at this!", "Everyone share it!"],
          },
        },
        answer: "Don't share it, tell an adult",
        distractors: [
          "Share it too",
          "Add a laughing face",
          "Send it to more people",
        ],
        hint: "Think about the person the joke is about.",
        whyRight:
          "Every share gives a mean joke a bigger audience and hurts your classmate more. Refusing to pass it on breaks the chain, and an adult can help to stop it.",
        whyNot:
          "Sharing it or sending it to more people spreads the hurt further. A laughing face may seem small, but it tells everyone that you think the joke is all right.",
      },
    ],
  },
});

export const yearSixComputingGames = [
  searchSkills,
  webBuilder,
  variableVault,
  spreadsheetSums,
  modelMaker,
  stepCounter,
  gameDesigner,
  debugDetective,
  messageRoute,
  thinkBeforeYouShare,
] as const;
