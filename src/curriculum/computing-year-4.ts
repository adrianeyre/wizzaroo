import {
  buildNumberDistractors,
  defineComputingGame,
  describeArrows,
  directions,
  findOppositeDirection,
  followPath,
  isInsideGrid,
  isSameCell,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type ChartBar,
  type CodeBlock,
  type CodeGadget,
  type ComputingDifficulty,
  type ComputingQuestion,
  type Direction,
  type GridCell,
  type NetworkNode,
} from "./computing-scenes.js";

const questionsPerBatch = 6;

const buildBatch = (
  buildQuestion: () => ComputingQuestion | undefined,
): ComputingQuestion[] => {
  const batch: ComputingQuestion[] = [];
  let attemptsLeft = questionsPerBatch * 60;
  while (batch.length < questionsPerBatch && attemptsLeft > 0) {
    attemptsLeft--;
    const question = buildQuestion();
    if (question !== undefined) {
      batch.push(question);
    }
  }
  return batch;
};

const pickCell = (
  columns: number,
  rows: number,
  random: () => number,
): GridCell => ({
  column: pickWholeNumber(0, columns - 1, random),
  row: pickWholeNumber(0, rows - 1, random),
});

const findEnd = (start: GridCell, path: readonly Direction[]): GridCell =>
  followPath(start, path).at(-1) ?? start;

const listUniqueValues = (values: readonly string[]): string[] => [
  ...new Set(values),
];

const wordList = new Intl.ListFormat("en-GB", { type: "conjunction" });

const joinWords = (words: readonly string[]): string => wordList.format(words);

const capitalise = (text: string): string =>
  `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

const packetRouterCounts: Record<ComputingDifficulty, number> = {
  1: 3,
  2: 5,
  3: 6,
};

const routerSpots: readonly GridCell[] = [1, 2, 3].flatMap((column) =>
  [0, 1, 2].map((row) => ({ column, row })),
);

const homeNode: NetworkNode = {
  id: "home",
  device: "computer",
  label: "Home",
  column: 0,
  row: 1,
};

const schoolNode: NetworkNode = {
  id: "school",
  device: "server",
  label: "School",
  column: 4,
  row: 1,
};

interface PacketNetwork {
  nodes: NetworkNode[];
  links: [string, string][];
}

const isNextTo = (first: NetworkNode, second: NetworkNode): boolean =>
  Math.abs(first.column - second.column) <= 1 &&
  Math.abs(first.row - second.row) <= 1;

const pickSomeOf = <Value>(
  values: readonly Value[],
  chance: number,
  random: () => number,
): Value[] => {
  const picked = values.filter(() => random() < chance);
  return picked.length > 0 ? picked : [pickOne(values, random)];
};

const buildPacketNetwork = (
  difficulty: ComputingDifficulty,
  random: () => number,
): PacketNetwork | undefined => {
  const spots = shuffleValues(routerSpots, random)
    .slice(0, packetRouterCounts[difficulty])
    .toSorted((first, second) =>
      first.column === second.column
        ? first.row - second.row
        : first.column - second.column,
    );
  const routers: NetworkNode[] = spots.map((spot, index) => ({
    id: `R${String(index + 1)}`,
    device: "router",
    label: `R${String(index + 1)}`,
    ...spot,
  }));
  const firstColumn = routers.filter(({ column }) => column === 1);
  const lastColumn = routers.filter(({ column }) => column === 3);
  if (firstColumn.length === 0 || lastColumn.length === 0) {
    return undefined;
  }
  const routerLinks = routers.flatMap((router, index) =>
    routers
      .slice(index + 1)
      .filter((other) => isNextTo(router, other) && random() < 0.55)
      .map((other): [string, string] => [router.id, other.id]),
  );
  const homeLinks = pickSomeOf(firstColumn, 0.5, random).map(
    ({ id }): [string, string] => [homeNode.id, id],
  );
  const schoolLinks = pickSomeOf(lastColumn, 0.5, random).map(
    ({ id }): [string, string] => [id, schoolNode.id],
  );
  return {
    nodes: [homeNode, ...routers, schoolNode],
    links: [...homeLinks, ...routerLinks, ...schoolLinks],
  };
};

const listNeighbours = (network: PacketNetwork, id: string): string[] =>
  network.links.flatMap(([from, to]) => {
    if (from === id) {
      return [to];
    }
    return to === id ? [from] : [];
  });

const listSimpleRoutes = (
  network: PacketNetwork,
  route: readonly string[],
): string[][] => {
  const here = route.at(-1) ?? homeNode.id;
  if (here === schoolNode.id) {
    return [[...route]];
  }
  return listNeighbours(network, here)
    .filter((next) => !route.includes(next))
    .flatMap((next) => listSimpleRoutes(network, [...route, next]));
};

const listRoutersOnRoute = (route: readonly string[]): string[] =>
  route.slice(1, -1);

const describeRoute = (route: readonly string[]): string =>
  listRoutersOnRoute(route).join(", ");

const packetConcepts: readonly Omit<ComputingQuestion, "scene">[] = [
  {
    ask: "What job does a router do?",
    answer: "Sends packets the right way",
    distractors: [
      "Stores every web page",
      "Types messages for you",
      "Makes the screen brighter",
      "Prints the packets out",
    ],
    hint: "Think about the packet hopping from router to router.",
    whyRight:
      "A router reads where each packet is going and passes it to the next part of the journey. It works a bit like a sorting office for post.",
    whyNot:
      "Web pages are stored on computers called servers. Messages are typed by people, a screen's brightness is changed in its settings, and packets are bits of data, so they are never printed out.",
  },
  {
    ask: "Data is split into small pieces to travel. What are they called?",
    answer: "Packets",
    distractors: ["Pixels", "Folders", "Routers", "Programs"],
    hint: "You can see one moving along the route.",
    whyRight:
      "A message is cut into small pieces called packets. Each packet carries the address it is going to, so the routers know which way to send it.",
    whyNot:
      "Pixels are the tiny dots that make up a picture, and folders keep files tidy. Routers are the devices that send the pieces on, and programs are sets of instructions for a computer.",
  },
  {
    ask: "What is the internet?",
    answer: "A network of networks",
    distractors: [
      "One giant computer",
      "A single website",
      "A search engine",
      "A type of cable",
    ],
    hint: "Lots of smaller networks are joined together.",
    whyRight:
      "Homes, schools and offices each have a small network of their own. The internet joins all of those networks together, so they can share information around the world.",
    whyNot:
      "The internet is millions of computers joined up, not one giant one. Websites and search engines are things you use over the internet, and a cable is only one of the ways that networks are connected.",
  },
  {
    ask: "What happens to the packets when they all arrive?",
    answer: "They are put back together",
    distractors: [
      "They are thrown away",
      "They go to every computer",
      "They turn into routers",
      "They are sent back home",
    ],
    hint: "The message was split up to travel. What must happen at the end?",
    whyRight:
      "Each packet holds only one part of the message. The computer that receives them joins them up in the right order, so you see the whole message.",
    whyNot:
      "Throwing them away would lose the message. Packets carry an address, so they go to one place and not to every computer or back home, and data cannot turn into a router, which is a device.",
  },
];

// Asked only on a map with a second route, or the picture would show packets with nowhere else to go.
const linkBreaksConcept: Omit<ComputingQuestion, "scene"> = {
  ask: "One link breaks. What can the packets do?",
  answer: "Take another route",
  distractors: [
    "Stop for ever",
    "Turn into emails",
    "Delete themselves",
    "Wait for a new cable",
  ],
  hint: "Look for other paths through the routers.",
  whyRight:
    "This network has more than one way from Home to School. When a link breaks, the routers can send packets along a different path, so the message still gets through.",
  whyNot:
    "Packets do not have to stop for ever or wait for a new cable, because another path is open. They stay as the same pieces of data, so they do not turn into emails or delete themselves.",
};

const describeJourney = (route: readonly string[]): string =>
  joinWords(["Home", ...listRoutersOnRoute(route), "School"]);

const findMissingLink = (
  network: PacketNetwork,
  routers: readonly string[],
): string | undefined => {
  const stops = [homeNode.id, ...routers, schoolNode.id];
  const gapIndex = stops.findIndex(
    (stop, index) =>
      index > 0 && !listNeighbours(network, stops[index - 1]).includes(stop),
  );
  return gapIndex === -1
    ? undefined
    : `${capitalise(stops[gapIndex - 1])} to ${capitalise(stops[gapIndex])}`;
};

const explainWrongRoutes = (
  network: PacketNetwork,
  wrongRoutes: readonly string[],
): string => {
  const missingLinks = wrongRoutes.map((route) =>
    findMissingLink(network, route.split(", ")),
  );
  const missingLink = missingLinks.find((link) => link !== undefined);
  const longerReason = missingLinks.includes(undefined)
    ? "A route that joins up all the way but passes through more routers takes extra hops, so it is not the shortest. "
    : "";
  const gapReason =
    missingLink === undefined
      ? ""
      : `Packets can only travel along links that are on the map. Some choices skip across a gap, as there is no link from ${missingLink}.`;
  return `${longerReason}${gapReason}`.trim();
};

const buildPacketPathQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const network = buildPacketNetwork(difficulty, random);
  if (network === undefined) {
    return undefined;
  }
  const routes = listSimpleRoutes(network, [homeNode.id]);
  if (routes.length === 0) {
    return undefined;
  }
  const fewestStops = Math.min(...routes.map((route) => route.length));
  const shortestRoutes = routes.filter((route) => route.length === fewestStops);
  if (shortestRoutes.length !== 1) {
    return undefined;
  }
  const shortest = shortestRoutes[0];
  const shortestRouterCount = listRoutersOnRoute(shortest).length;
  const map = { kind: "network-map" as const, ...network };
  const kindOfAsk = pickWholeNumber(0, 3, random);
  if (kindOfAsk === 0) {
    const shortestRouters = listRoutersOnRoute(shortest);
    const unusedRouters = network.nodes
      .map(({ id }) => id)
      .filter(
        (id) =>
          id !== homeNode.id &&
          id !== schoolNode.id &&
          !shortestRouters.includes(id),
      );
    const droppedRoutes =
      shortestRouters.length > 1
        ? shortestRouters.map((_, index) =>
            shortestRouters.toSpliced(index, 1).join(", "),
          )
        : [];
    const swappedRoutes = shortestRouters.flatMap((_, index) =>
      unusedRouters.map((unused) =>
        shortestRouters.with(index, unused).join(", "),
      ),
    );
    const longerRoutes = routes
      .filter((route) => route !== shortest)
      .map(describeRoute);
    const wrongRoutes = listUniqueValues([
      ...shuffleValues(longerRoutes, random).slice(0, 3),
      ...shuffleValues([...droppedRoutes, ...swappedRoutes], random),
    ]).filter((route) => route !== describeRoute(shortest));
    if (wrongRoutes.length < 3) {
      return undefined;
    }
    const shownWrongRoutes = wrongRoutes.slice(0, 5);
    return {
      ask: "Which routers are on the shortest route from Home to School?",
      scene: map,
      answer: describeRoute(shortest),
      distractors: shownWrongRoutes,
      hint: "Shortest means the fewest hops. Count the routers on each route.",
      whyRight: `The packet goes in order through ${describeJourney(shortest)}, and every step has a link. That is ${String(fewestStops - 1)} hops, and no other route on the map gets there in so few.`,
      whyNot: explainWrongRoutes(network, shownWrongRoutes),
    };
  }
  if (kindOfAsk === 1) {
    const route = pickOne(routes, random);
    const routerCount = listRoutersOnRoute(route).length;
    return {
      ask: "Follow the moving packet. How many routers does it pass through?",
      scene: { ...map, route },
      answer: String(routerCount),
      distractors: buildNumberDistractors(routerCount, 1),
      hint: "Count only the routers, not Home or School.",
      whyRight: `The packet goes in order through ${describeJourney(route)}. The routers are the stops in between, ${joinWords(listRoutersOnRoute(route))}, which makes ${String(routerCount)}.`,
      whyNot: `Home is a computer and School is a server, so counting them as routers makes the number too big. A smaller number misses one of the ${String(routerCount)} routers along the way.`,
    };
  }
  if (kindOfAsk === 2) {
    return {
      ask: "How many routers are on the shortest route from Home to School?",
      scene: map,
      answer: String(shortestRouterCount),
      distractors: buildNumberDistractors(shortestRouterCount, 1),
      hint: "Find the route with the fewest hops, then count its routers.",
      whyRight: `The route with the fewest hops goes in order through ${describeJourney(shortest)}. The routers on it are ${joinWords(listRoutersOnRoute(shortest))}, which makes ${String(shortestRouterCount)}.`,
      whyNot: `A bigger number comes from following a longer route or from counting Home and School, which are not routers. A smaller number would leave a gap, because no route joins up with fewer than ${String(shortestRouterCount)} routers.`,
    };
  }
  // Any other route misses at least one of the shortest route's links, so breaking that link leaves it open.
  const concepts =
    routes.length > 1 ? [...packetConcepts, linkBreaksConcept] : packetConcepts;
  return {
    ...pickOne(concepts, random),
    scene: { ...map, route: shortest },
  };
};

const packetPath = defineComputingGame({
  gameType: "packet-path",
  title: "Packet Path",
  skillId: "computing.how-the-internet-works",
  instruction: "Help each packet find its way.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildPacketPathQuestion(difficulty, random)),
  },
});

const webWonders = defineComputingGame({
  gameType: "web-wonders",
  title: "Web Wonders",
  skillId: "computing.world-wide-web",
  instruction: "Read the browser, then choose the right answer.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "What is the World Wide Web?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.ocean-facts.example", "Ocean Facts", "See: Sharks"],
          },
        },
        answer: "Web pages linked together",
        distractors: [
          "The cables under the sea",
          "A type of computer",
          "A search engine",
          "The wires in school",
        ],
        hint: "Think of pages joined by links, like a spider's web.",
        whyRight:
          "The World Wide Web is made of billions of pages. Links join one page to another, a bit like the threads of a spider's web, and that is how it got its name.",
        whyNot:
          "Cables under the sea and wires in school are part of the internet, which carries web pages from place to place. A computer is a machine for viewing the web, and a search engine is a website that helps you find pages on it.",
      },
      {
        ask: "What is the internet?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.net-kids.example", "How computers connect"],
          },
        },
        answer: "A huge network of computers",
        distractors: [
          "Just one website",
          "A web browser",
          "A single web page",
          "A type of keyboard",
        ],
        hint: "It joins computers all over the world together.",
        whyRight:
          "The internet joins millions of computers together, using cables, routers and radio signals. Because they are connected, they can send information to each other from anywhere in the world.",
        whyNot:
          "A website and a web page are things you can visit using the internet, and a web browser is the app that shows them to you. A keyboard is for typing and is not a network at all.",
      },
      {
        ask: "Is the World Wide Web the same as the internet?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.net-kids.example", "Web or internet?"],
          },
        },
        answer: "No, the web uses the internet",
        distractors: [
          "Yes, exactly the same",
          "No, the web came first",
          "Yes, both are browsers",
        ],
        hint: "The web is one of the things that travels over the internet.",
        whyRight:
          "The internet is the network that joins computers together. The web is a huge set of linked pages that travels over that network, so the web needs the internet to work.",
        whyNot:
          "They are easy to mix up, but they are not the same thing, and neither one is a browser, which is an app. The web did not come first either: the internet was already running before the web was invented in 1989.",
      },
      {
        ask: "What do we call the app you use to look at web pages?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.zoo-trip.example", "Welcome to the zoo!"],
          },
        },
        answer: "A web browser",
        distractors: [
          "A spreadsheet",
          "A paint program",
          "A calculator",
          "A router",
        ],
        hint: "It lets you browse from page to page.",
        whyRight:
          "A web browser is a program that fetches web pages and shows them on your screen. It also lets you follow links, go back and type in web addresses.",
        whyNot:
          "A spreadsheet works with tables of numbers, a paint program makes pictures and a calculator does sums. A router is a device that passes information around a network, not an app for looking at pages.",
      },
      {
        ask: "You can tap the underlined words to visit another page. What are they?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: [
              "www.ocean-facts.example",
              "Sharks have no bones.",
              "Learn more about sharks",
            ],
          },
        },
        answer: "A link",
        distractors: ["A pop-up", "A password", "A virus", "A spell check"],
        hint: "It links one page to another.",
        whyRight:
          "Links join web pages together. Tapping one tells the browser to open the page it points to, and underlining or a different colour shows you where the links are.",
        whyNot:
          "A pop-up is a small window that opens on top of a page. A password is a secret word that keeps an account safe, a virus is a harmful program, and a spell check looks for spelling mistakes.",
      },
      {
        ask: "What happens when you tap a link?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.space-club.example", "Planets", "Go to: Mars page"],
          },
        },
        answer: "You go to another page",
        distractors: [
          "The page is printed",
          "The tablet turns off",
          "The page is deleted",
        ],
        whyRight:
          "Each link holds the address of another page. When you tap it, the browser asks for that page and shows it to you, so tapping the Mars link opens the Mars page.",
        whyNot:
          "A link only opens pages. Printing uses a print button, turning off uses the power button, and visitors cannot delete a web page just by tapping a link on it.",
      },
      {
        ask: "Which part of this web address is the website's name?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: { app: "browser", lines: ["www.ocean-facts.example"] },
        },
        answer: "ocean-facts",
        distractors: ["www", ".example", "The dots", "The whole tablet"],
        hint: "It is the part in the middle that tells you what the site is about.",
        whyRight:
          "The part between the dots, ocean-facts, is the name its owner chose for the website. It often gives you a clue about what the site is for.",
        whyNot:
          "The letters www stand for World Wide Web and start lots of addresses, while .example is the ending. The dots only separate the parts, and the tablet is the device you are using, not part of the address.",
      },
      {
        ask: "What do the letters www stand for?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: { app: "browser", lines: ["www.bug-hunt.example"] },
        },
        answer: "World Wide Web",
        distractors: ["World Wide Wires", "Web With Words", "Wide World Wifi"],
        whyRight:
          "Each w is the first letter of a word: World, Wide, Web. World Wide means it reaches all around the world, and Web describes how the pages are linked together.",
        whyNot:
          "World Wide Wires is a good guess because wires carry the internet, but the web is the linked pages. Web With Words and Wide World Wifi are made-up names, and wifi is a way to connect without a cable.",
      },
      {
        ask: "Which of these is a web address?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: { app: "browser", lines: ["Type an address here"] },
        },
        answer: "www.space-club.example",
        distractors: ["space club", "Space Club page", "Mars and Venus"],
        hint: "Web addresses often start with www and have dots in them.",
        whyRight:
          "A web address is written in a special way, with dots between its parts and no spaces. This one has www, then the site's name, then an ending, so a browser can find it.",
        whyNot:
          "The other choices have spaces and no dots, so they are ordinary words. You could type them into a search engine, but they do not tell a browser exactly which site to open.",
      },
      {
        ask: "Where do you type a web address?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.pet-care.example", "Caring for rabbits"],
          },
        },
        answer: "In the address bar",
        distractors: [
          "On the back button",
          "In the page's pictures",
          "On the volume button",
        ],
        hint: "It is the long box at the top of the browser.",
        whyRight:
          "The address bar is the long box near the top of the browser. It shows the address of the page you are on, and you can type a new address there to go somewhere else.",
        whyNot:
          "The back button returns you to the last page, and the volume button changes how loud the sound is. Pictures are part of the page itself, so you can look at them but not type an address in them.",
      },
      {
        ask: "Which button takes you to the page you saw before?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.pet-care.example", "Rabbit food"],
          },
        },
        answer: "Back",
        distractors: ["Refresh", "Print", "Close", "Share"],
        whyRight:
          "A browser remembers the pages you have visited, in order. The Back button takes you one step back through that list, to the page you were on just before.",
        whyNot:
          "Refresh loads the same page again, and Print puts it on paper. Close shuts the page, and Share sends it to somebody else, so none of them returns you to the earlier page.",
      },
      {
        ask: "Who can make content for the web?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.my-dog-blog.example", "My dog Pip's blog"],
          },
        },
        answer: "Almost anyone",
        distractors: [
          "Only teachers",
          "Only scientists",
          "Only the government",
          "Only computers",
        ],
        hint: "This blog was made by a child. That is why we check what we read.",
        whyRight:
          "You do not need a special job to put something on the web. Children, families, clubs and companies all make content, which is why it is wise to check whether what you read is true.",
        whyNot:
          "Teachers, scientists and the government do make web pages, but they are not the only ones. Computers store and show the pages, and people decide what most of them say.",
      },
      {
        ask: "Where are the web pages you visit stored?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["www.castle-trip.example", "Castles of Wales"],
          },
        },
        answer: "On computers called servers",
        distractors: [
          "Inside your keyboard",
          "In the router's lights",
          "In the tablet's case",
        ],
        hint: "Your browser asks another computer to send the page.",
        whyRight:
          "Web pages are kept on powerful computers called servers, which are switched on all the time. When you visit a page, your browser asks the server to send it to you.",
        whyNot:
          "A keyboard only sends in what you type, and a tablet's case just protects it. A router passes the page along on its way to you, and its lights only show that it is working.",
      },
      {
        ask: "Which of these uses the internet but is not the web?",
        scene: {
          kind: "tablet-screen",
          title: "Mail",
          screen: { app: "email", lines: ["To: Gran", "Hello from school!"] },
        },
        answer: "Sending an email",
        distractors: [
          "Reading a web page",
          "Clicking a link",
          "Visiting a website",
        ],
        hint: "The web is pages and links. Which one is not a page?",
        whyRight:
          "Email uses the internet to carry a message from one person to another. It is a separate service from the web, which is made of linked pages.",
        whyNot:
          "Web pages, links and websites are all parts of the World Wide Web. Reading a page, clicking a link and visiting a website all use the internet, but they use the web as well.",
      },
    ],
  },
});

const soundSecondLabels = ["1s", "2s", "3s", "4s", "5s", "6s"] as const;
const soundChartTitle = "Loudness of my clip";

const soundBarCounts: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 5,
  3: 6,
};

const soundAskCounts: Record<ComputingDifficulty, number> = {
  1: 2,
  2: 3,
  3: 5,
};

const soundTools = [
  "Trim",
  "Fade in",
  "Fade out",
  "Turn volume up",
  "Turn volume down",
  "Copy",
] as const;

const buildSoundBars = (values: readonly number[]): ChartBar[] =>
  values.map((value, index) => ({ label: soundSecondLabels[index], value }));

const buildSoundChart = (values: readonly number[]) => ({
  kind: "bar-chart" as const,
  title: soundChartTitle,
  style: "bars" as const,
  bars: buildSoundBars(values),
});

const listOtherLabels = (count: number, answerIndex: number): string[] =>
  soundSecondLabels.slice(0, count).filter((_, index) => index !== answerIndex);

const isOnlyOnce = (values: readonly number[], value: number): boolean =>
  values.filter((other) => other === value).length === 1;

const describeOtherReadings = (
  bars: readonly ChartBar[],
  answerIndex: number,
): string =>
  joinWords(
    bars
      .filter((_, index) => index !== answerIndex)
      .map(({ label, value }) => `${String(value)} at ${label}`),
  );

type SoundEffect =
  "Fade in" | "Fade out" | "Turn volume up" | "Turn volume down";

const soundEffectReasons: Record<
  SoundEffect,
  { whyRight: string; whyNot: string }
> = {
  "Fade in": {
    whyRight:
      "The first bars are short and each one is taller than the last, until the sound is loud and steady. A fade in makes a clip start quietly and grow louder bit by bit.",
    whyNot:
      "Trim cuts seconds off a clip, and Copy makes another one the same. Fade out makes the end get quieter, not the start get louder, and Turn volume down makes every second quieter by a similar amount.",
  },
  "Fade out": {
    whyRight:
      "The sound is loud and steady at first, then each bar near the end is shorter than the one before. A fade out makes a clip get quieter bit by bit until it finishes.",
    whyNot:
      "Trim cuts seconds off a clip, and Copy makes another one the same. Fade in changes the start, making it grow from quiet to loud, and Turn volume up makes every second louder by a similar amount.",
  },
  "Turn volume up": {
    whyRight:
      "Every bar is very short, so the whole clip is quiet from start to finish. Turning the volume up makes every second louder.",
    whyNot:
      "Trim cuts seconds off, and Copy makes another clip that is just as quiet. Fade out makes the end quieter, and Turn volume down would make the whole clip even harder to hear.",
  },
  "Turn volume down": {
    whyRight:
      "Every bar is close to the top of the chart, so the whole clip is loud from start to finish. Turning the volume down makes every second quieter.",
    whyNot:
      "Trim cuts seconds off, and Copy makes another clip that is just as loud. Fade in only makes the start quieter, and Turn volume up would make the whole clip louder still.",
  },
};

const buildSoundStudioQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const barCount = soundBarCounts[difficulty];
  const kindOfAsk = pickWholeNumber(0, soundAskCounts[difficulty] - 1, random);
  if (kindOfAsk <= 1) {
    const values = Array.from({ length: barCount }, () =>
      pickWholeNumber(2, 20, random),
    );
    const target = kindOfAsk === 0 ? Math.max(...values) : Math.min(...values);
    if (!isOnlyOnce(values, target)) {
      return undefined;
    }
    const answerIndex = values.indexOf(target);
    return {
      ask:
        kindOfAsk === 0
          ? "Which second of the clip is the loudest?"
          : "Which second of the clip is the quietest?",
      scene: buildSoundChart(values),
      answer: soundSecondLabels[answerIndex],
      distractors: listOtherLabels(barCount, answerIndex),
      hint:
        kindOfAsk === 0
          ? "The loudest part has the tallest bar."
          : "The quietest part has the shortest bar.",
      whyRight:
        kindOfAsk === 0
          ? `The height of each bar shows how loud that second is. The bar at ${soundSecondLabels[answerIndex]} reaches ${String(target)}, which is higher than any other.`
          : `The height of each bar shows how loud that second is. The bar at ${soundSecondLabels[answerIndex]} only reaches ${String(target)}, which is lower than any other.`,
      whyNot: `The other bars show ${describeOtherReadings(buildSoundBars(values), answerIndex)}. ${
        kindOfAsk === 0
          ? "Those are all shorter bars, so those seconds are quieter."
          : "Those are all taller bars, so those seconds are louder."
      }`,
    };
  }
  if (kindOfAsk === 2) {
    const silentIndex = random() < 0.5 ? 0 : barCount - 1;
    const values = Array.from({ length: barCount }, (_, index) =>
      index === silentIndex ? 0 : pickWholeNumber(4, 18, random),
    );
    return {
      ask: "Which second is silent and could be trimmed off?",
      scene: buildSoundChart(values),
      answer: soundSecondLabels[silentIndex],
      distractors: listOtherLabels(barCount, silentIndex),
      hint: "Silence has no loudness at all, so there is no bar.",
      whyRight: `There is no bar at ${soundSecondLabels[silentIndex]}, so its loudness is 0 and there is nothing to hear. It is at the ${silentIndex === 0 ? "start" : "end"} of the clip, and trimming cuts away the ends.`,
      whyNot:
        "Every other second has a bar, which means there is sound in it. Trimming one of those would cut out part of the recording that people want to hear.",
    };
  }
  if (kindOfAsk === 3) {
    const silentAtStart = pickWholeNumber(1, 2, random);
    const silentAtEnd = pickWholeNumber(0, 1, random);
    const keptCount = barCount - silentAtStart - silentAtEnd;
    const values = Array.from({ length: barCount }, (_, index) =>
      index < silentAtStart || index >= barCount - silentAtEnd
        ? 0
        : pickWholeNumber(4, 18, random),
    );
    const describeSeconds = (count: number) =>
      count === 1 ? "1 second" : `${String(count)} seconds`;
    return {
      ask: "You trim off all the silent seconds. How long is the clip now?",
      scene: buildSoundChart(values),
      answer: describeSeconds(keptCount),
      distractors: [1, 2, 3, 4, 5, 6]
        .filter((count) => count !== keptCount)
        .map(describeSeconds),
      hint: "Count only the seconds that have a bar.",
      whyRight: `The clip starts at ${describeSeconds(barCount)} long. The seconds with no bar are silent, and there ${barCount - keptCount === 1 ? "is" : "are"} ${String(barCount - keptCount)} of them, so ${String(barCount)} - ${String(barCount - keptCount)} = ${String(keptCount)}.`,
      whyNot: `A longer time still has some silence in it, and ${describeSeconds(barCount)} is the clip before any trimming. A shorter time would mean cutting off seconds that do have sound.`,
    };
  }
  const effect = pickOne<SoundEffect>(
    ["Fade in", "Fade out", "Turn volume up", "Turn volume down"],
    random,
  );
  const steady = pickWholeNumber(14, 18, random);
  const rising = [3, 7, 11, steady, steady - 1, steady];
  const effectValues: Record<SoundEffect, number[]> = {
    "Fade in": rising,
    "Fade out": rising.toReversed(),
    "Turn volume up": Array.from({ length: barCount }, () =>
      pickWholeNumber(1, 3, random),
    ),
    "Turn volume down": Array.from({ length: barCount }, () =>
      pickWholeNumber(19, 20, random),
    ),
  };
  const effectAsks: Record<SoundEffect, string> = {
    "Fade in": "Look at the start of this clip. Which effect was used?",
    "Fade out": "Look at the end of this clip. Which effect was used?",
    "Turn volume up":
      "The whole clip is too quiet to hear. Which tool fixes it?",
    "Turn volume down": "The whole clip is far too loud. Which tool fixes it?",
  };
  const unfairDistractors: Record<SoundEffect, string> = {
    "Fade in": "Turn volume up",
    "Fade out": "Turn volume down",
    "Turn volume up": "Fade in",
    "Turn volume down": "Fade out",
  };
  return {
    ask: effectAsks[effect],
    scene: buildSoundChart(effectValues[effect]),
    answer: effect,
    distractors: soundTools.filter(
      (tool) => tool !== effect && tool !== unfairDistractors[effect],
    ),
    hint: "Look at how the bars change from one second to the next.",
    ...soundEffectReasons[effect],
  };
};

const soundStudio = defineComputingGame({
  gameType: "sound-studio",
  title: "Sound Studio",
  skillId: "computing.audio-editing",
  instruction: "Use the loudness bars to edit the sound.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildSoundStudioQuestion(difficulty, random)),
  },
});

interface TurtleShape {
  name: string;
  sides: number;
  angle: number;
}

const turtleShapes: readonly TurtleShape[] = [
  { name: "Triangle", sides: 3, angle: 120 },
  { name: "Square", sides: 4, angle: 90 },
  { name: "Pentagon", sides: 5, angle: 72 },
  { name: "Hexagon", sides: 6, angle: 60 },
  { name: "Octagon", sides: 8, angle: 45 },
];

const describeShapeGoal = (name: string): string =>
  `${/^[AEIOU]/.test(name) ? "an" : "a"} ${name.toLowerCase()}`;

const turtleShapeCounts: Record<ComputingDifficulty, number> = {
  1: 2,
  2: 4,
  3: 5,
};

const turtleAskCounts: Record<ComputingDifficulty, number> = {
  1: 2,
  2: 3,
  3: 4,
};

const turtleMoveLengths = [30, 40, 50, 60, 80] as const;
const turtleRepeatChoices = [2, 3, 4, 5, 6, 8, 10] as const;
const turtleAngleChoices = [45, 60, 72, 90, 120, 180] as const;
const turtleShapeNames = [
  ...turtleShapes.map(({ name }) => name),
  "Circle",
  "Rectangle",
];

const startBlock: CodeBlock = {
  text: "Start on green flag",
  category: "event",
};
const penDownBlock: CodeBlock = { text: "Pen down", category: "looks" };

const describeDegrees = (angle: number): string => `${String(angle)} degrees`;

const buildShapeBlocks = (
  repeatText: string,
  moveText: string,
  turnText: string,
): CodeBlock[] => [
  startBlock,
  penDownBlock,
  { text: repeatText, category: "control" },
  { text: moveText, category: "motion", depth: 1 },
  { text: turnText, category: "motion", depth: 1 },
];

const buildTurtleShapesQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const shape = pickOne(
    turtleShapes.slice(0, turtleShapeCounts[difficulty]),
    random,
  );
  const moveLength = pickOne(turtleMoveLengths, random);
  const moveText = `Move ${String(moveLength)}`;
  const repeatText = `Repeat ${String(shape.sides)}`;
  const turnText = `Turn right ${String(shape.angle)}`;
  const kindOfAsk = pickWholeNumber(0, turtleAskCounts[difficulty] - 1, random);
  if (kindOfAsk === 0) {
    return {
      ask: "What shape will the pen draw?",
      scene: {
        kind: "code-stack",
        blocks: buildShapeBlocks(repeatText, moveText, turnText),
      },
      answer: shape.name,
      distractors: turtleShapeNames.filter((name) => name !== shape.name),
      hint: "The repeat number tells you how many sides the shape has.",
      whyRight: `Each time round the loop draws one side and turns a corner. The loop runs ${String(shape.sides)} times and ${String(shape.sides)} turns of ${String(shape.angle)} degrees make a full 360, so the pen draws a closed shape with ${String(shape.sides)} equal sides.`,
      whyNot:
        shape.name === "Square"
          ? "A rectangle has 4 sides too, but this loop makes every side the same length, so square is the best name. Other shapes with straight sides need a different number of repeats, and a circle needs lots of tiny moves and turns."
          : `The other shapes do not have ${String(shape.sides)} equal sides. A loop draws one side each time round, so they would need different numbers in the code, and a circle needs lots of tiny moves and turns.`,
    };
  }
  if (kindOfAsk === 1) {
    return {
      ask: `The pen should draw ${describeShapeGoal(shape.name)}, drawing each side once. What number goes in the repeat?`,
      scene: {
        kind: "code-stack",
        blocks: buildShapeBlocks("Repeat ?", moveText, turnText),
      },
      answer: String(shape.sides),
      distractors: turtleRepeatChoices
        .filter((choice) => choice % shape.sides !== 0)
        .map(String),
      hint: "Each time round the loop draws one side. How many sides are there?",
      whyRight: `${capitalise(describeShapeGoal(shape.name))} has ${String(shape.sides)} sides. Each time round, the loop draws one side and turns, so it has to run ${String(shape.sides)} times.`,
      whyNot: `With fewer than ${String(shape.sides)} repeats, the pen stops early and leaves the shape open. With more than ${String(shape.sides)}, it carries on and draws over sides that are already there.`,
    };
  }
  if (kindOfAsk === 2) {
    return {
      ask: `The pen should draw ${describeShapeGoal(shape.name)}. How far should each turn be?`,
      scene: {
        kind: "code-stack",
        blocks: buildShapeBlocks(repeatText, moveText, "Turn right ?"),
      },
      answer: describeDegrees(shape.angle),
      distractors: turtleAngleChoices
        .filter((choice) => choice !== shape.angle)
        .map(describeDegrees),
      hint: "All the turns add up to one full turn of 360 degrees. Share 360 between the sides.",
      whyRight: `By the time the pen gets back to the start, it has turned all the way round, which is 360 degrees. Sharing that between ${String(shape.sides)} corners gives 360 ÷ ${String(shape.sides)} = ${String(shape.angle)} degrees.`,
      whyNot: `With a smaller turn, ${String(shape.sides)} sides would not bend round far enough to meet. With a bigger one, the pen turns too sharply at each corner. Only turns of ${String(shape.angle)} degrees add up to exactly 360 after ${String(shape.sides)} sides.`,
    };
  }
  const longSide = pickOne([60, 80], random);
  const shortSide = longSide / 2;
  return {
    ask: "What shape will the pen draw?",
    scene: {
      kind: "code-stack",
      blocks: [
        startBlock,
        penDownBlock,
        { text: "Repeat 2", category: "control" },
        { text: `Move ${String(longSide)}`, category: "motion", depth: 1 },
        { text: "Turn right 90", category: "motion", depth: 1 },
        { text: `Move ${String(shortSide)}`, category: "motion", depth: 1 },
        { text: "Turn right 90", category: "motion", depth: 1 },
      ],
    },
    answer: "Rectangle",
    distractors: ["Square", "Triangle", "Hexagon", "Pentagon"],
    hint: "Two of the sides are long and two are short.",
    whyRight: `Each time round the loop draws a long side of ${String(longSide)}, a square corner, a short side of ${String(shortSide)} and another square corner. Doing that twice makes 4 sides, with the opposite sides equal.`,
    whyNot: `A square needs all 4 sides the same length, but these are ${String(longSide)} and ${String(shortSide)}. A triangle has 3 sides, a pentagon has 5 and a hexagon has 6, and this code draws 4.`,
  };
};

const turtleShapesGame = defineComputingGame({
  gameType: "turtle-shapes",
  title: "Turtle Shapes",
  skillId: "computing.repetition-in-shapes",
  instruction: "Use the repeat loop to work out the shape.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildTurtleShapesQuestion(difficulty, random),
      ),
  },
});

const loopGridSizes: Record<ComputingDifficulty, number> = {
  1: 6,
  2: 6,
  3: 7,
};

const loopBodyLengths: Record<ComputingDifficulty, readonly number[]> = {
  1: [1, 2],
  2: [2],
  3: [2, 3],
};

const loopRepeatRanges: Record<ComputingDifficulty, [number, number]> = {
  1: [2, 3],
  2: [2, 4],
  3: [3, 4],
};

const loopLetters = ["A", "B", "C", "D"];

const buildLoopBody = (length: number, random: () => number): Direction[] => {
  const first = pickOne(directions, random);
  const turn = pickOne(
    directions.filter(
      (direction) =>
        direction !== first && direction !== findOppositeDirection(first),
    ),
    random,
  );
  const allowed = [first, turn];
  return [
    first,
    ...Array.from({ length: length - 1 }, () => pickOne(allowed, random)),
  ];
};

const buildRepeatedPath = (
  body: readonly Direction[],
  repeats: number,
): Direction[] => Array.from({ length: repeats }, () => body).flat();

const describeLoop = (body: readonly Direction[], repeats: number): string =>
  `Repeat ${String(repeats)}: ${describeArrows(body)}`;

const describeSquares = (count: number): string =>
  count === 1 ? "1 square" : `${String(count)} squares`;

const describeMoves = (path: readonly Direction[]): string =>
  joinWords(
    directions.flatMap((direction) => {
      const count = path.filter((step) => step === direction).length;
      return count === 0 ? [] : [`${describeSquares(count)} ${direction}`];
    }),
  );

const describeRepeats = (count: number): string =>
  count === 1 ? "1 repeat" : `${String(count)} repeats`;

const explainWrongLanding = (
  letter: string,
  cell: GridCell,
  robot: GridCell,
  body: readonly Direction[],
  repeats: number,
): string => {
  const fewerRepeats = Array.from(
    { length: repeats - 1 },
    (_, index) => index + 1,
  ).find((count) =>
    isSameCell(cell, findEnd(robot, buildRepeatedPath(body, count))),
  );
  if (fewerRepeats !== undefined) {
    return `${letter} is where Bolt gets to after only ${describeRepeats(fewerRepeats)}.`;
  }
  if (isSameCell(cell, findEnd(robot, buildRepeatedPath(body, repeats + 1)))) {
    return `${letter} is one repeat too many.`;
  }
  const path = buildRepeatedPath(body, repeats);
  if (isSameCell(cell, findEnd(robot, [...path, body[0]]))) {
    return `${letter} is one arrow too far.`;
  }
  return followPath(robot, path).some((visited) => isSameCell(visited, cell))
    ? `Bolt passes over ${letter} before the loop has finished.`
    : `Bolt never moves onto ${letter}.`;
};

const buildLoopLegendsQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const size = loopGridSizes[difficulty];
  const body = buildLoopBody(
    pickOne(loopBodyLengths[difficulty], random),
    random,
  );
  const [fewest, most] = loopRepeatRanges[difficulty];
  const repeats = pickWholeNumber(fewest, most, random);
  const robot = pickCell(size, size, random);
  const path = buildRepeatedPath(body, repeats);
  const isPathInside = followPath(robot, path).every((cell) =>
    isInsideGrid(cell, size, size),
  );
  if (!isPathInside) {
    return undefined;
  }
  const end = findEnd(robot, path);
  if (random() < 0.5) {
    const repeatChoices = [repeats - 2, repeats - 1, repeats + 1, repeats + 2]
      .filter((count) => count >= 1)
      .map(String);
    return {
      ask: `Bolt repeats ${describeArrows(body)} again and again. How many repeats reach the star?`,
      scene: {
        kind: "robot-grid",
        columns: size,
        rows: size,
        robot,
        goal: end,
      },
      answer: String(repeats),
      distractors: [...repeatChoices, String(repeats + 3)].slice(0, 4),
      hint: "Move your finger through the arrows once, then again, counting each time.",
      whyRight: `Each repeat moves Bolt ${describeMoves(body)}. The star is ${describeMoves(path)} from Bolt altogether, so the arrows have to run ${String(repeats)} times.`,
      whyNot: `After ${describeRepeats(repeats - 1)}, Bolt has only moved ${describeMoves(buildRepeatedPath(body, repeats - 1))}, so fewer than ${String(repeats)} is not enough to reach the star. More than ${String(repeats)} takes Bolt past it.`,
    };
  }
  const slips = [
    findEnd(robot, buildRepeatedPath(body, repeats - 1)),
    findEnd(robot, buildRepeatedPath(body, repeats + 1)),
    findEnd(robot, body),
    findEnd(robot, [...path, body[0]]),
    pickCell(size, size, random),
    pickCell(size, size, random),
    pickCell(size, size, random),
  ];
  const landingCells = [end];
  for (const slip of slips) {
    if (
      landingCells.length < loopLetters.length &&
      isInsideGrid(slip, size, size) &&
      !isSameCell(slip, robot) &&
      !landingCells.some((cell) => isSameCell(cell, slip))
    ) {
      landingCells.push(slip);
    }
  }
  if (landingCells.length < loopLetters.length) {
    return undefined;
  }
  const shuffledCells = shuffleValues(landingCells, random);
  const answerIndex = shuffledCells.findIndex((cell) => isSameCell(cell, end));
  return {
    ask: `Bolt runs ${describeLoop(body, repeats)}. Where will Bolt stop?`,
    scene: {
      kind: "robot-grid",
      columns: size,
      rows: size,
      robot,
      labels: shuffledCells.map((cell, index) => ({
        cell,
        text: loopLetters[index],
      })),
    },
    answer: loopLetters[answerIndex],
    distractors: loopLetters.filter((_, index) => index !== answerIndex),
    hint: "Do all the arrows inside the loop, then do them again for each repeat.",
    whyRight: `Each time round the loop moves Bolt ${describeMoves(body)}. After ${String(repeats)} times, Bolt has moved ${describeMoves(path)} altogether, and that square is marked ${loopLetters[answerIndex]}.`,
    whyNot: shuffledCells
      .flatMap((cell, index) =>
        index === answerIndex
          ? []
          : [
              explainWrongLanding(
                loopLetters[index],
                cell,
                robot,
                body,
                repeats,
              ),
            ],
      )
      .join(" "),
  };
};

const loopLegends = defineComputingGame({
  gameType: "loop-legends",
  title: "Loop Legends",
  skillId: "computing.repetition-in-games",
  instruction: "Work out where the loop takes Bolt.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildLoopLegendsQuestion(difficulty, random)),
  },
});

interface LoggerSensor {
  name: string;
  title: string;
  smallest: number;
  largest: number;
  differenceAsk: (higher: string, lower: string) => string;
}

const loggerSensors: readonly LoggerSensor[] = [
  {
    name: "Temperature sensor",
    title: "Temperature in °C",
    smallest: 8,
    largest: 20,
    differenceAsk: (higher, lower) =>
      `How many degrees warmer was it at ${higher} than at ${lower}?`,
  },
  {
    name: "Light sensor",
    title: "Light level",
    smallest: 1,
    largest: 20,
    differenceAsk: (higher, lower) =>
      `How much higher was the light level at ${higher} than at ${lower}?`,
  },
  {
    name: "Sound sensor",
    title: "Sound level",
    smallest: 1,
    largest: 20,
    differenceAsk: (higher, lower) =>
      `How much higher was the sound level at ${higher} than at ${lower}?`,
  },
];

const loggerContexts: readonly { place: string; sensorName: string }[] = [
  { place: "how warm the greenhouse got", sensorName: "Temperature sensor" },
  { place: "how cold the fridge stayed", sensorName: "Temperature sensor" },
  { place: "how bright the classroom was", sensorName: "Light sensor" },
  { place: "when it got dark outside", sensorName: "Light sensor" },
  { place: "how noisy the lunch hall was", sensorName: "Sound sensor" },
  { place: "how loud the playground got", sensorName: "Sound sensor" },
];

const loggerSensorNames = [
  "Temperature sensor",
  "Light sensor",
  "Sound sensor",
  "Motion sensor",
  "Keyboard",
];

const loggerSensorJobs: Record<string, string> = {
  "Temperature sensor":
    "a temperature sensor measures how hot or cold something is",
  "Light sensor": "a light sensor measures how bright or dark it is",
  "Sound sensor": "a sound sensor measures how loud or quiet it is",
  "Motion sensor": "a motion sensor notices when something moves",
  Keyboard: "a keyboard is for typing, so it does not measure anything",
};

const loggerIntervals: Record<ComputingDifficulty, readonly number[]> = {
  1: [60],
  2: [30, 60],
  3: [10, 15, 30, 60],
};

const loggerReadingCounts: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 5,
  3: 6,
};

const loggerAskCounts: Record<ComputingDifficulty, number> = {
  1: 3,
  2: 5,
  3: 6,
};

const describeInterval = (minutes: number): string =>
  minutes % 60 === 0
    ? minutes === 60
      ? "Every hour"
      : `Every ${String(minutes / 60)} hours`
    : `Every ${String(minutes)} minutes`;

const loggerIntervalMinutes = [10, 15, 30, 60, 120];
const loggerIntervalChoices = loggerIntervalMinutes.map(describeInterval);

const formatClockTime = (minutesAfterMidnight: number): string => {
  const hours = Math.floor(minutesAfterMidnight / 60);
  const minutes = minutesAfterMidnight % 60;
  return `${String(hours)}:${String(minutes).padStart(2, "0")}`;
};

const explainOtherIntervals = (
  startMinutes: number,
  interval: number,
): string => {
  const secondTimes = loggerIntervalMinutes
    .filter((minutes) => minutes !== interval)
    .map(
      (minutes) =>
        `${formatClockTime(startMinutes + minutes)} for ${describeInterval(minutes).toLowerCase()}`,
    );
  return `The first reading is at ${formatClockTime(startMinutes)}. The next one would be at ${joinWords(secondTimes)}. On this graph, it is at ${formatClockTime(startMinutes + interval)}.`;
};

const buildDataLoggerQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const readingCount = loggerReadingCounts[difficulty];
  const interval = pickOne(loggerIntervals[difficulty], random);
  const startMinutes = pickWholeNumber(9, 13, random) * 60;
  const times = Array.from({ length: readingCount }, (_, index) =>
    formatClockTime(startMinutes + index * interval),
  );
  const kindOfAsk = pickWholeNumber(0, loggerAskCounts[difficulty] - 1, random);
  const context = pickOne(loggerContexts, random);
  const sensor =
    kindOfAsk === 2
      ? (loggerSensors.find(({ name }) => name === context.sensorName) ??
        loggerSensors[0])
      : pickOne(loggerSensors, random);
  const values = Array.from({ length: readingCount }, () =>
    pickWholeNumber(sensor.smallest, sensor.largest, random),
  );
  const bars = values.map((value, index) => ({ label: times[index], value }));
  const chart = {
    kind: "bar-chart" as const,
    title: sensor.title,
    style: "line" as const,
    bars,
  };
  const highest = Math.max(...values);
  const lowest = Math.min(...values);
  const listOtherTimes = (answerIndex: number) =>
    times.filter((_, index) => index !== answerIndex);
  if (kindOfAsk <= 1) {
    const target = kindOfAsk === 0 ? highest : lowest;
    if (!isOnlyOnce(values, target)) {
      return undefined;
    }
    const answerIndex = values.indexOf(target);
    return {
      ask:
        kindOfAsk === 0
          ? "At what time was the reading highest?"
          : "At what time was the reading lowest?",
      scene: chart,
      answer: times[answerIndex],
      distractors: listOtherTimes(answerIndex),
      hint:
        kindOfAsk === 0
          ? "Find the highest point on the line, then read the time below it."
          : "Find the lowest point on the line, then read the time below it.",
      whyRight: `The ${kindOfAsk === 0 ? "highest" : "lowest"} point on the line is at a reading of ${String(target)}. Going straight down from it to the bottom of the graph gives the time, ${times[answerIndex]}.`,
      whyNot: `The other readings were ${describeOtherReadings(bars, answerIndex)}. All of those are ${kindOfAsk === 0 ? "lower" : "higher"} than ${String(target)}.`,
    };
  }
  if (kindOfAsk === 2) {
    return {
      ask: `A data logger measured ${context.place}. Which sensor did it use?`,
      scene: { ...chart, title: "Logger readings" },
      answer: context.sensorName,
      distractors: loggerSensorNames.filter(
        (name) => name !== context.sensorName,
      ),
      hint: "Think about what was being measured: heat, light or sound?",
      whyRight: `${capitalise(loggerSensorJobs[context.sensorName])}. The logger saves its readings again and again, so they show ${context.place}.`,
      whyNot: loggerSensorNames
        .filter((name) => name !== context.sensorName)
        .map((name) => `${capitalise(loggerSensorJobs[name])}.`)
        .join(" "),
    };
  }
  if (kindOfAsk === 3) {
    const [firstIndex, secondIndex] = shuffleValues(
      times.map((_, index) => index),
      random,
    );
    if (values[firstIndex] === values[secondIndex]) {
      return undefined;
    }
    const higherIndex =
      values[firstIndex] > values[secondIndex] ? firstIndex : secondIndex;
    const lowerIndex = higherIndex === firstIndex ? secondIndex : firstIndex;
    const difference = values[higherIndex] - values[lowerIndex];
    return {
      ask: sensor.differenceAsk(times[higherIndex], times[lowerIndex]),
      scene: chart,
      answer: String(difference),
      distractors: buildNumberDistractors(difference, 1),
      hint: "Read both values from the line, then take the smaller from the bigger.",
      whyRight: `The reading at ${times[higherIndex]} was ${String(values[higherIndex])}, and at ${times[lowerIndex]} it was ${String(values[lowerIndex])}. Take the smaller from the bigger: ${String(values[higherIndex])} - ${String(values[lowerIndex])} = ${String(difference)}.`,
      whyNot: `Other numbers come from reading a point on the line a little too high or low, or from a slip in the subtraction. You can check by adding: ${String(values[lowerIndex])} + ${String(difference)} = ${String(values[higherIndex])}.`,
    };
  }
  if (kindOfAsk === 4) {
    const answer = describeInterval(interval);
    return {
      ask: "How often did the data logger take a reading?",
      scene: chart,
      answer,
      distractors: loggerIntervalChoices.filter((choice) => choice !== answer),
      hint: "Look at the times along the bottom. How far apart are they?",
      whyRight: `The times along the bottom start ${times[0]}, ${times[1]}, ${times[2]}. Each one is ${interval === 60 ? "an hour" : `${String(interval)} minutes`} after the one before, so that is the gap between readings.`,
      whyNot: explainOtherIntervals(startMinutes, interval),
    };
  }
  const range = highest - lowest;
  if (range === 0) {
    return undefined;
  }
  return {
    ask: "What is the difference between the highest and lowest reading?",
    scene: chart,
    answer: String(range),
    distractors: buildNumberDistractors(range, 1),
    hint: "Find the top and bottom points, then subtract.",
    whyRight: `The highest point on the line is ${String(highest)} and the lowest is ${String(lowest)}. The difference is how far apart they are: ${String(highest)} - ${String(lowest)} = ${String(range)}.`,
    whyNot: `Other numbers come from misreading the top or bottom point, or from a slip in the subtraction. You can check by adding: ${String(lowest)} + ${String(range)} = ${String(highest)}.`,
  };
};

const dataLogger = defineComputingGame({
  gameType: "data-logger",
  title: "Data Logger",
  skillId: "computing.data-logging",
  instruction: "Read the graph to find the answer.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildDataLoggerQuestion(difficulty, random)),
  },
});

const photoFixer = defineComputingGame({
  gameType: "photo-fixer",
  title: "Photo Fixer",
  skillId: "computing.photo-editing",
  instruction: "Choose the best edit for the photo.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which edit would fix this photo?",
        scene: {
          kind: "photo-frame",
          subject: "mountain",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "crooked",
          shot: "wide",
        },
        answer: "Rotate to straighten",
        distractors: [
          "Make it brighter",
          "Make it darker",
          "Add a funny filter",
          "Crop the top off",
        ],
        hint: "Look at the edges of the photo. Is anything leaning?",
        whyRight:
          "The mountain is leaning because the camera was held at a slant. Rotating turns the whole picture a little, so the ground becomes level again.",
        whyNot:
          "Making it brighter or darker changes the light, which is already good. A filter changes how it looks but leaves it leaning, and cropping the top just cuts part of the mountain away.",
      },
      {
        ask: "Which edit would fix this photo?",
        scene: {
          kind: "photo-frame",
          subject: "cat",
          orientation: "landscape",
          light: "dark",
          focus: "sharp",
          tilt: "level",
          shot: "medium",
        },
        answer: "Make it brighter",
        distractors: ["Make it darker", "Rotate it", "Crop it", "Flip it"],
        hint: "Can you see the cat clearly? What is wrong with the light?",
        whyRight:
          "There is not enough light in this photo, so the cat is hard to see. Raising the brightness makes every part lighter, so more detail shows.",
        whyNot:
          "Making it darker would hide the cat even more. Rotating and flipping only change which way round the picture is, and cropping only cuts off the edges, so the photo would still be dark.",
      },
      {
        ask: "Which edit would fix this photo?",
        scene: {
          kind: "photo-frame",
          subject: "flower",
          orientation: "portrait",
          light: "bright",
          focus: "sharp",
          tilt: "level",
          shot: "close-up",
        },
        answer: "Make it darker",
        distractors: ["Make it brighter", "Rotate it", "Crop it", "Flip it"],
        hint: "The colours look washed out. Is there too much light or too little?",
        whyRight:
          "Too much light has washed out the colours of the flower. Lowering the brightness brings the colours and details back.",
        whyNot:
          "Making it brighter would wash the flower out even more. Rotating and flipping only change which way round it is, and cropping cuts off the edges, so the light would stay too strong.",
      },
      {
        ask: "You want the house to fill the whole photo. Which edit helps?",
        scene: {
          kind: "photo-frame",
          subject: "house",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "wide",
        },
        answer: "Crop it",
        distractors: ["Rotate it", "Make it darker", "Make it brighter"],
        hint: "Which edit cuts away the parts you do not need?",
        whyRight:
          "Cropping cuts away the parts around the house. With the empty space gone, the house takes up much more of the picture.",
        whyNot:
          "Rotating turns the photo but leaves the space around the house. Making it darker or brighter changes the light, not how much of the picture the house fills.",
      },
      {
        ask: "This photo is very blurry. What is the best fix?",
        scene: {
          kind: "photo-frame",
          subject: "tree",
          orientation: "portrait",
          light: "good",
          focus: "blurry",
          tilt: "level",
          shot: "medium",
        },
        answer: "Take the photo again",
        distractors: ["Make it darker", "Rotate it", "Crop it smaller"],
        hint: "Editing cannot bring back detail the camera never caught.",
        whyRight:
          "When a photo is very blurry, the camera never recorded the fine details. Editing cannot put back what is not there, so a new, steady photo is the best answer.",
        whyNot:
          "Making it darker only changes the light and rotating only turns it. Cropping makes the picture smaller, but the part you keep is just as blurry as before.",
      },
      {
        ask: "What does cropping a photo do?",
        scene: {
          kind: "photo-frame",
          subject: "friends",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "wide",
        },
        answer: "Cuts away the edges",
        distractors: [
          "Makes it brighter",
          "Turns it round",
          "Adds a sound",
          "Makes it blurry",
        ],
        whyRight:
          "To crop means to choose the part of the photo you want and remove the rest from around the outside. It helps the viewer look at what matters most.",
        whyNot:
          "Changing how light it is means changing the brightness, and turning it is called rotating. Photos have no sound to add, and blurring is a separate effect that makes edges look soft.",
      },
      {
        ask: "What does rotating a photo do?",
        scene: {
          kind: "photo-frame",
          subject: "tree",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "crooked",
          shot: "wide",
        },
        answer: "Turns the photo round",
        distractors: [
          "Cuts the edges off",
          "Makes it darker",
          "Makes it blurry",
          "Adds more people",
        ],
        whyRight:
          "To rotate means to turn. Rotating a photo can straighten one that leans or turn one that is on its side the right way up.",
        whyNot:
          "Cutting the edges off is called cropping, and making it darker is changing the brightness. Blurring softens the details, and rotating never adds anything new, so no more people appear.",
      },
      {
        ask: "This photo was crooked before. Which edit was made?",
        scene: {
          kind: "photo-frame",
          subject: "mountain",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "wide",
        },
        answer: "It was straightened",
        distractors: [
          "It was made darker",
          "It was made blurry",
          "It was made brighter",
        ],
        whyRight:
          "Crooked means leaning to one side. The mountain is level now, so somebody must have turned the photo until it was straight.",
        whyNot:
          "Making a photo darker, brighter or blurry changes its light or its sharpness. None of those edits turns the picture, so it would still have been crooked.",
      },
      {
        ask: "This photo was too dark before. Which edit was made?",
        scene: {
          kind: "photo-frame",
          subject: "cat",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "medium",
        },
        answer: "It was made brighter",
        distractors: ["It was made darker", "It was rotated", "It was cropped"],
        whyRight:
          "Now the cat is easy to see and the light looks good. Changing a photo from too dark to clear means its brightness was raised.",
        whyNot:
          "Making it darker would have hidden the cat even more. Rotating only turns the photo and cropping only cuts its edges, so neither would add any light.",
      },
      {
        ask: "Is it OK to change a photo to trick people?",
        scene: {
          kind: "photo-frame",
          subject: "friends",
          orientation: "landscape",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "medium",
        },
        answer: "No, it is not honest",
        distractors: [
          "Yes, always",
          "Yes, if it is funny",
          "Yes, if nobody checks",
        ],
        hint: "Think about how the people who see it would feel.",
        whyRight:
          "People trust that a photo shows what really happened. If it is changed to trick them, they may believe something untrue, and somebody could be hurt or upset.",
        whyNot:
          "Being funny does not make a trick fair if people are fooled by it. Not being caught does not make it honest either, and it is certainly not always all right.",
      },
      {
        ask: "An advert photo was edited to make a house look bigger. Is that fair?",
        scene: {
          kind: "photo-frame",
          subject: "house",
          orientation: "portrait",
          light: "bright",
          focus: "sharp",
          tilt: "level",
          shot: "close-up",
        },
        answer: "No, it misleads people",
        distractors: [
          "Yes, adverts can trick",
          "Yes, it looks nicer",
          "It does not matter",
        ],
        whyRight:
          "People use the photo to decide whether they want the house. Making it look bigger tells them something that is not true, so they could waste time or money.",
        whyNot:
          "Adverts are meant to be truthful, so they are not allowed to trick people. Looking nicer does not make a photo honest, and it does matter, because buyers rely on what they see.",
      },
      {
        ask: "You changed a photo a lot before sharing it. What is honest?",
        scene: {
          kind: "photo-frame",
          subject: "flower",
          orientation: "portrait",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "close-up",
        },
        answer: "Say that it was edited",
        distractors: [
          "Say it is untouched",
          "Hide the first photo",
          "Pretend it is real",
        ],
        whyRight:
          "Telling people about the changes lets them know that the photo does not show exactly what the camera saw. Then they can enjoy it without being misled.",
        whyNot:
          "Saying it is untouched or pretending it is real would both be telling people something untrue. Hiding the first photo also stops them finding out what was changed.",
      },
      {
        ask: "You want to edit a photo of your friend and post it. What first?",
        scene: {
          kind: "photo-frame",
          subject: "friends",
          orientation: "portrait",
          light: "good",
          focus: "sharp",
          tilt: "level",
          shot: "close-up",
        },
        answer: "Ask if they are happy",
        distractors: [
          "Make them look silly",
          "Post it straight away",
          "Keep it a surprise",
        ],
        hint: "It is their face. How would you feel?",
        whyRight:
          "It is your friend's face, so your friend should have a say. They might not like the edit, or might not want their picture online at all.",
        whyNot:
          "Making them look silly could hurt their feelings. Posting it straight away or keeping it a surprise takes away their chance to say no, and a photo is hard to take back once it is online.",
      },
      {
        ask: "Before you start editing, what is a good idea to keep?",
        scene: {
          kind: "photo-frame",
          subject: "tree",
          orientation: "landscape",
          light: "dark",
          focus: "sharp",
          tilt: "level",
          shot: "wide",
        },
        answer: "A copy of the original",
        distractors: ["Nothing at all", "Only the edited one", "A blank page"],
        hint: "What if you want to undo everything later?",
        whyRight:
          "If an edit goes wrong, you can go back to the original and start again. Some edits, such as cropping, throw away parts of the picture that you may want later.",
        whyNot:
          "If you keep nothing, or only the edited photo, you cannot get the first version back. A blank page has none of your picture on it, so it would not help.",
      },
    ],
  },
});

interface LoopPuzzle {
  goal: string;
  blocks: CodeBlock[];
  bugText: string;
  fixText: string;
  fixChoices: string[];
  whyRight: string;
  whyOtherFixesFail: string;
  otherBlockJobs: string[];
  gadget?: CodeGadget;
}

const fixShapeCounts: Record<ComputingDifficulty, number> = {
  1: 2,
  2: 4,
  3: 5,
};

const fixRepeatChoices = [2, 3, 4, 5, 6, 8];

const listWrongRepeatCounts = (correct: number): number[] =>
  fixRepeatChoices.filter((count) => count % correct !== 0);

const buildRepeatChoices = (correct: number): string[] =>
  listWrongRepeatCounts(correct).map((count) => `Repeat ${String(count)}`);

const buildShapeLoopPuzzle = (
  difficulty: ComputingDifficulty,
  random: () => number,
): LoopPuzzle => {
  const shape = pickOne(
    turtleShapes.slice(0, fixShapeCounts[difficulty]),
    random,
  );
  const moveText = `Move ${String(pickOne(turtleMoveLengths, random))}`;
  const repeatText = `Repeat ${String(shape.sides)}`;
  const turnText = `Turn right ${String(shape.angle)}`;
  const goal = `Goal: draw ${describeShapeGoal(shape.name)}, drawing each side once.`;
  const shapeName = describeShapeGoal(shape.name);
  const sideCount = String(shape.sides);
  const setUpJob = `${startBlock.text} and ${penDownBlock.text} get the program ready`;
  const repeatJob = `${repeatText} draws all ${sideCount} sides`;
  const moveJob = `${moveText} draws one side`;
  const turnJob = `${turnText} makes each corner the right size`;
  const bugKind =
    difficulty === 1 ? "repeat" : pickOne(["repeat", "turn", "block"], random);
  if (bugKind === "repeat") {
    const wrongCount = pickOne(listWrongRepeatCounts(shape.sides), random);
    const bugText = `Repeat ${String(wrongCount)}`;
    return {
      goal,
      blocks: buildShapeBlocks(bugText, moveText, turnText),
      bugText,
      fixText: repeatText,
      fixChoices: buildRepeatChoices(shape.sides),
      whyRight: `${capitalise(shapeName)} has ${sideCount} sides, and each time round the loop draws one of them. The loop has to run ${sideCount} times, but ${bugText} makes it run ${String(wrongCount)} times.`,
      whyOtherFixesFail: `The number of repeats has to match the number of sides. Fewer than ${sideCount} leaves the shape open, and more than ${sideCount} draws over sides that are already there.`,
      otherBlockJobs: [setUpJob, moveJob, turnJob],
    };
  }
  if (bugKind === "turn") {
    const turnChoices = turtleAngleChoices
      .filter((angle) => angle !== shape.angle)
      .map((angle) => `Turn right ${String(angle)}`);
    const bugText = pickOne(turnChoices, random);
    return {
      goal,
      blocks: buildShapeBlocks(repeatText, moveText, bugText),
      bugText,
      fixText: turnText,
      fixChoices: turnChoices,
      whyRight: `The turns must add up to a full turn of 360 degrees, and ${shapeName} has ${sideCount} corners. 360 ÷ ${sideCount} = ${String(shape.angle)}, so the loop needs ${turnText} and not ${bugText}.`,
      whyOtherFixesFail: `Smaller turns would not bend the ${sideCount} sides round far enough to meet. Bigger turns make the corners too sharp, so the pen draws a different pattern.`,
      otherBlockJobs: [setUpJob, repeatJob, moveJob],
    };
  }
  const bugText = pickOne(["Play a beep", "Say hello"], random);
  return {
    goal,
    blocks: buildShapeBlocks(repeatText, bugText, turnText),
    bugText,
    fixText: moveText,
    fixChoices: ["Play a beep", "Say hello", "Pen up", "Wait 1 second"].filter(
      (text) => text !== bugText,
    ),
    whyRight: `The pen can only draw a side if it moves along the paper. ${bugText} does not move the pen, so the loop needs ${moveText} in its place to draw a side before each turn.`,
    whyOtherFixesFail: `${bugText === "Say hello" ? "Play a beep only makes a sound" : "Say hello only shows some words"}, and Wait 1 second makes the program pause. Pen up lifts the pen off the paper, so no line would be drawn at all.`,
    otherBlockJobs: [setUpJob, repeatJob, turnJob],
  };
};

const buildLampLoopPuzzle = (
  difficulty: ComputingDifficulty,
  random: () => number,
): LoopPuzzle => {
  const flashes = pickWholeNumber(2, 6, random);
  const repeatText = `Repeat ${String(flashes)}`;
  const goal = `Goal: flash the lamp on and off ${String(flashes)} times.`;
  const buildLampBlocks = (loopText: string, offText: string): CodeBlock[] => [
    startBlock,
    { text: loopText, category: "control" },
    { text: "Lamp on", category: "looks", depth: 1 },
    { text: "Wait 1 second", category: "control", depth: 1 },
    { text: offText, category: "looks", depth: 1 },
    { text: "Wait 1 second", category: "control", depth: 1 },
  ];
  const gadget: CodeGadget = { kind: "lamp", isOn: true };
  const startJob = `${startBlock.text} sets the program going`;
  const waitJob = "Wait 1 second gives you time to see each change";
  if (difficulty === 1 || random() < 0.5) {
    const wrongCount = pickOne(
      fixRepeatChoices.filter((count) => count !== flashes),
      random,
    );
    const bugText = `Repeat ${String(wrongCount)}`;
    return {
      goal,
      blocks: buildLampBlocks(bugText, "Lamp off"),
      bugText,
      fixText: repeatText,
      fixChoices: fixRepeatChoices
        .filter((count) => count !== flashes)
        .map((count) => `Repeat ${String(count)}`),
      whyRight: `Each time round the loop, the lamp goes on and then off, which is one flash. The goal is ${String(flashes)} flashes, so the loop must run ${String(flashes)} times, but ${bugText} makes ${String(wrongCount)}.`,
      whyOtherFixesFail: `The number of repeats is the same as the number of flashes. A number smaller than ${String(flashes)} gives too few flashes, and a bigger number gives too many.`,
      otherBlockJobs: [
        startJob,
        "Lamp on and Lamp off make one flash",
        waitJob,
      ],
      gadget,
    };
  }
  return {
    goal,
    blocks: buildLampBlocks(repeatText, "Play a beep"),
    bugText: "Play a beep",
    fixText: "Lamp off",
    fixChoices: ["Play a beep", "Lamp on", "Say hello", "Move 10"],
    whyRight:
      "A flash means that the lamp goes on and then off again. Nothing in this loop turns the lamp off, so Lamp off is needed where Play a beep is now.",
    whyOtherFixesFail:
      "Lamp on would do nothing new, because the lamp is already lit. Say hello only shows some words, and Move 10 changes where something is, so the lamp would never go off.",
    otherBlockJobs: [
      startJob,
      `${repeatText} gives the right number of flashes`,
      "Lamp on starts each flash",
      waitJob,
    ],
    gadget,
  };
};

const buildFixTheLoopQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  if (difficulty === 3 && random() < 0.3) {
    const drums = pickWholeNumber(2, 5, random);
    return {
      ask: `Goal: drum ${String(drums)} times, then ring the bell once. Which block should move out of the loop?`,
      scene: {
        kind: "code-stack",
        blocks: [
          startBlock,
          { text: `Repeat ${String(drums)}`, category: "control" },
          { text: "Play drum", category: "sound", depth: 1 },
          { text: "Wait 1 second", category: "control", depth: 1 },
          { text: "Play bell", category: "sound", depth: 1 },
        ],
      },
      answer: "Play bell",
      distractors: [
        startBlock.text,
        `Repeat ${String(drums)}`,
        "Play drum",
        "Wait 1 second",
      ],
      hint: "Blocks inside the loop happen every time round. Which should happen only once?",
      whyRight: `Everything inside the loop happens ${String(drums)} times, so the bell rings ${String(drums)} times too. Moving Play bell below the loop makes it ring once, after all the drumming.`,
      whyNot: `Play drum has to stay inside so that it plays ${String(drums)} times, and Wait 1 second leaves a gap between the beats. Repeat ${String(drums)} is the loop itself, and ${startBlock.text} is already outside it.`,
    };
  }
  const puzzle =
    random() < 0.6
      ? buildShapeLoopPuzzle(difficulty, random)
      : buildLampLoopPuzzle(difficulty, random);
  const scene = {
    kind: "code-stack" as const,
    blocks: puzzle.blocks,
    ...(puzzle.gadget === undefined ? {} : { gadget: puzzle.gadget }),
  };
  const isFixAsk = difficulty > 1 && random() < 0.5;
  if (isFixAsk) {
    return {
      ask: `${puzzle.goal} Which block should replace ${puzzle.bugText}?`,
      scene,
      answer: puzzle.fixText,
      distractors: puzzle.fixChoices.filter(
        (choice) => choice !== puzzle.fixText && choice !== puzzle.bugText,
      ),
      hint: "Think about what the goal needs each time round the loop.",
      whyRight: puzzle.whyRight,
      whyNot: puzzle.whyOtherFixesFail,
    };
  }
  return {
    ask: `${puzzle.goal} Which block is the bug?`,
    scene,
    answer: puzzle.bugText,
    distractors: listUniqueValues(puzzle.blocks.map(({ text }) => text)).filter(
      (text) => text !== puzzle.bugText,
    ),
    hint: "Check the repeat number first, then each block inside the loop.",
    whyRight: puzzle.whyRight,
    whyNot: `The other blocks already do what the goal needs. ${puzzle.otherBlockJobs.map((job) => `${job}.`).join(" ")}`,
  };
};

const fixTheLoop = defineComputingGame({
  gameType: "fix-the-loop",
  title: "Fix the Loop",
  skillId: "computing.debug-loops",
  instruction: "Find and fix the bug in the loop.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildFixTheLoopQuestion(difficulty, random),
      ),
  },
});

const factOrFake = defineComputingGame({
  gameType: "fact-or-fake",
  title: "Fact or Fake?",
  skillId: "computing.reliable-information",
  instruction: "Decide what you can trust online.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which line on this page is an advert?",
        scene: {
          kind: "tablet-screen",
          title: "Shark Fact File",
          screen: {
            app: "browser",
            lines: [
              "www.sea-life.example",
              "Sharks have no bones.",
              "AD: Buy shark toys now!",
              "Written by Dr Shah",
            ],
          },
        },
        answer: "AD: Buy shark toys now!",
        distractors: [
          "Sharks have no bones.",
          "Written by Dr Shah",
          "www.sea-life.example",
        ],
        hint: "Adverts try to sell you something.",
        whyRight:
          "The letters AD are short for advert, and the words Buy and now are trying to sell you something. A company has put this line on the page to get customers.",
        whyNot:
          "Sharks have no bones is a true fact, because their skeletons are made of bendy cartilage. Written by Dr Shah tells you the author, and www.sea-life.example is the page's address.",
      },
      {
        ask: "Why are adverts put on web pages?",
        scene: {
          kind: "tablet-screen",
          title: "Ad",
          screen: {
            app: "pop-up",
            lines: ["Super Sneakers!", "Half price today!", "Buy now"],
          },
        },
        answer: "To sell you something",
        distractors: [
          "To teach you facts",
          "To keep you safe",
          "To fix the page",
        ],
        whyRight:
          "Companies pay to show adverts because they want you to buy things. Words such as half price and buy now try to make you decide quickly.",
        whyNot:
          "An advert may mention a fact, but its main job is not teaching. It does not keep you safe or fix the page either, so look for facts somewhere that is not selling to you.",
      },
      {
        ask: "Which is a clue that a page might not be reliable?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: [
              "www.dino-truth.example",
              "dinosaurs is still alive",
              "i seen won!!!",
            ],
          },
        },
        answer: "Lots of spelling mistakes",
        distractors: [
          "It has a date on it",
          "It names an expert",
          "It lists its sources",
        ],
        hint: "Look closely at how the page is written.",
        whyRight:
          "Careful writers check their work before they share it. Lots of mistakes, such as i seen won, suggest that nobody checked the page, so its facts may be wrong too.",
        whyNot:
          "The other choices are good signs. A date shows how new the information is, an expert knows the subject well, and a list of sources lets you check where the facts came from.",
      },
      {
        ask: "What should you do before you believe this post?",
        scene: {
          kind: "tablet-screen",
          title: "Friends feed",
          screen: {
            app: "social",
            lines: ["Carrots let you see", "in the dark!!!", "SHARE NOW!!!"],
          },
        },
        answer: "Check other trusted sites",
        distractors: [
          "Share it straight away",
          "Believe it, it is online",
          "Add more exclamation marks",
        ],
        hint: "One post is not enough. What could you compare it with?",
        whyRight:
          "Anyone can write a post, and capital letters do not make it true. Comparing it with websites you trust shows whether experts agree with it.",
        whyNot:
          "Sharing it first could spread something untrue. Being online does not prove that a post is right, and extra exclamation marks only make it look more exciting.",
      },
      {
        ask: "Which website is most likely to be reliable about space?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: { app: "browser", lines: ["Search: facts about Mars"] },
        },
        answer: "A space science centre",
        distractors: [
          "An advert for telescopes",
          "A stranger's comment",
          "A joke video",
        ],
        hint: "Who knows the most about space and wants to teach it?",
        whyRight:
          "A space science centre has experts who study space, and part of its job is to teach people. It has good reasons to check that its facts are correct.",
        whyNot:
          "An advert for telescopes mainly wants to sell you one. You cannot tell what a stranger knows about space, and a joke video is made to be funny, not accurate.",
      },
      {
        ask: "This page was last updated in 2009. Why might that matter?",
        scene: {
          kind: "tablet-screen",
          title: "Phone Facts",
          screen: {
            app: "browser",
            lines: ["www.tech-facts.example", "Newest phones", "Updated 2009"],
          },
        },
        answer: "It may be out of date",
        distractors: [
          "Old pages are always right",
          "It must be an advert",
          "Dates never matter",
        ],
        whyRight:
          "New phones come out every year, so the newest phones of 2009 are very old now. Checking the date helps you decide whether information is still useful.",
        whyNot:
          "An old page may once have been right, but facts can change, so dates do matter. A page's age does not make it an advert either, as an advert is there to sell something.",
      },
      {
        ask: "Why is this page more trustworthy?",
        scene: {
          kind: "tablet-screen",
          title: "Ocean Life",
          screen: {
            app: "browser",
            lines: [
              "www.ocean-lab.example",
              "Written by Dr Lee,",
              "ocean scientist",
              "Sources listed below",
            ],
          },
        },
        answer: "An expert wrote it",
        distractors: [
          "It has bright colours",
          "It has lots of adverts",
          "It has a pop-up",
        ],
        whyRight:
          "Dr Lee is an ocean scientist, so she or he has studied this subject. The page also lists its sources, which means you can check where the facts came from.",
        whyNot:
          "Bright colours only change how a page looks. Adverts and pop-ups are usually there to sell things or grab attention, so they do not show that the facts are right.",
      },
      {
        ask: "A video shows a cat flying a plane. What is it most likely to be?",
        scene: {
          kind: "tablet-screen",
          title: "Videos",
          screen: { app: "video", lines: ["Cat flies a plane!", "1M views"] },
        },
        answer: "Edited or fake",
        distractors: ["Real news", "A science fact", "A live report"],
        hint: "Could this really happen?",
        whyRight:
          "A cat cannot learn to fly a real plane, so the video must have been made with editing or special effects. If something seems impossible, stop and question it.",
        whyNot:
          "Real news, science facts and live reports are all supposed to show things that are true. Having a million views only means that lots of people watched, not that it really happened.",
      },
      {
        ask: "What does sponsored mean on a post?",
        scene: {
          kind: "tablet-screen",
          title: "Friends feed",
          screen: {
            app: "social",
            lines: ["Sponsored", "Try Crunch Bars today!"],
          },
        },
        answer: "Someone paid for it",
        distractors: [
          "It is a true fact",
          "A teacher checked it",
          "It is very old",
        ],
        whyRight:
          "Sponsored means a company gave money so that its post would be seen. It is a kind of advert, and this one wants you to buy Crunch Bars.",
        whyNot:
          "Paying for a post does not make it true, and it does not mean a teacher has checked it. The word tells you nothing about how old the post is either.",
      },
      {
        ask: "Is everything on the internet true?",
        scene: {
          kind: "tablet-screen",
          title: "Friends feed",
          screen: {
            app: "social",
            lines: ["Fish can climb trees!", "Posted by Fun4U"],
          },
        },
        answer: "No, anyone can post",
        distractors: [
          "Yes, it is all checked",
          "Yes, if it is popular",
          "Yes, if it has a photo",
        ],
        whyRight:
          "Almost anybody can put words, pictures and videos online, and nobody checks them all first. This post says fish can climb trees, but being online does not make that a fact.",
        whyNot:
          "There is far too much online for it all to be checked. Popular posts can still be wrong, because people share things for fun, and photos can be edited or used with untrue words.",
      },
      {
        ask: "Two sites say one thing and a third says another. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Browser",
          screen: {
            app: "browser",
            lines: ["Search: tallest animal", "3 results"],
          },
        },
        answer: "Check more trusted sources",
        distractors: [
          "Believe the odd one out",
          "Pick the funniest one",
          "Stop looking at once",
        ],
        hint: "The more good sources agree, the more sure you can be.",
        whyRight:
          "When websites disagree, at least one of them must be wrong. Looking at more sources you trust helps you see which answer the experts agree on.",
        whyNot:
          "The odd one out could be right, but you should not believe it without checking. Being funny does not make an answer true, and stopping now would leave you not knowing.",
      },
      {
        ask: "Which clue shows this headline is fake?",
        scene: {
          kind: "tablet-screen",
          title: "News?",
          screen: {
            app: "browser",
            lines: ["www.wow-news.example", "Chocolate makes", "you fly!"],
          },
        },
        answer: "It claims the impossible",
        distractors: ["It is about chocolate", "It has a title", "It is short"],
        whyRight:
          "Eating chocolate cannot make a person fly. When a headline promises something that could never happen, that is a strong clue that it is made up.",
        whyNot:
          "There are plenty of true stories about chocolate. Real news has titles too, and real headlines are often short, so none of those things tells you that a story is fake.",
      },
    ],
  },
});

const footprintFinder = defineComputingGame({
  gameType: "footprint-finder",
  title: "Footprint Finder",
  skillId: "computing.digital-footprint",
  instruction: "Choose the wise thing to post or share.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "What is a digital footprint?",
        scene: {
          kind: "tablet-screen",
          title: "My profile",
          screen: {
            app: "social",
            lines: ["Posts: 12", "Photos: 5", "Comments: 30"],
          },
        },
        answer: "What you leave online",
        distractors: ["A muddy shoe print", "A type of virus", "Your password"],
        hint: "Think of everything you post, like, and share.",
        whyRight:
          "Everything you post, like, comment on or share leaves a trail behind you. We call it a digital footprint because, like footprints in sand, it shows where you have been.",
        whyNot:
          "A muddy shoe print is a real footprint on the ground. A virus is a harmful program, and a password is a secret that protects your account, so you should not be leaving it for others to find.",
      },
      {
        ask: "Is it OK to post this?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: {
            app: "social",
            lines: ["My new house!", "12 Elm Road"],
          },
        },
        answer: "No, it shows your address",
        distractors: [
          "Yes, anyone can see it",
          "Yes, it is a nice house",
          "Yes, add your phone number",
        ],
        hint: "Would you want a stranger to know where you live?",
        whyRight:
          "12 Elm Road is a home address, and that is private information. Once it is posted, people you do not know could find out where you live.",
        whyNot:
          "Anyone being able to see it is the problem, not a reason to post. It may be a lovely house, but the address still gives you away, and a phone number would share even more private details.",
      },
      {
        ask: "Is it OK to post this?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: { app: "social", lines: ["I scored a goal today!"] },
        },
        answer: "Yes, it shares nothing private",
        distractors: [
          "No, never post anything",
          "Only with your address",
          "Only with your password",
        ],
        whyRight:
          "This post tells people about something fun without saying who you are, where you live or which team you play for. Sharing happy news like this is fine.",
        whyNot:
          "You do not have to stop posting altogether, only to think first. Your address and your password are private, so adding either of them would turn a safe post into an unsafe one.",
      },
      {
        ask: "You delete a post. Is it gone for ever?",
        scene: {
          kind: "tablet-screen",
          title: "Delete post?",
          screen: { app: "pop-up", lines: ["Delete this post?", "Yes   No"] },
        },
        answer: "Not always, it may be saved",
        distractors: [
          "Yes, completely",
          "Yes, after one minute",
          "Only if nobody liked it",
        ],
        hint: "Someone may have copied it before you deleted it.",
        whyRight:
          "Deleting takes the post off your page, but other people may have saved a copy or taken a screenshot. The website may keep a copy too, so think before you post.",
        whyNot:
          "Pressing delete does not reach the copies other people have, however long you wait. Somebody can also save a post without liking it, so having no likes does not mean it is gone.",
      },
      {
        ask: "Who can see a public post?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: { app: "social", lines: ["Public", "Look at my drawing!"] },
        },
        answer: "Anyone online",
        distractors: ["Only you", "Only your family", "Only your teacher"],
        whyRight:
          "Public means open to everybody. Friends, strangers and people in other countries could all look at the post, so only make something public if you are happy with that.",
        whyNot:
          "If only you could see it, it would be private. Sharing with just your family or your teacher needs a setting that limits who can look, and public does the opposite.",
      },
      {
        ask: "Your friend shares your post. What can happen?",
        scene: {
          kind: "tablet-screen",
          title: "Friends feed",
          screen: {
            app: "social",
            lines: ["Ava shared your post", "Shared 40 times"],
          },
        },
        answer: "Many more people see it",
        distractors: [
          "It disappears",
          "Only Ava can see it",
          "It turns private",
        ],
        whyRight:
          "When Ava shares your post, all of her friends can see it, and they can share it too. After 40 shares, it has reached lots of people you have never met.",
        whyNot:
          "Sharing makes more copies, so the post does not disappear. It is not just for Ava, because sharing shows it to others, and it becomes less private rather than more.",
      },
      {
        ask: "Before you post, what should you ask yourself?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: { app: "social", lines: ["What's on your mind?"] },
        },
        answer: "Would I mind everyone seeing?",
        distractors: [
          "Will it get lots of likes?",
          "Is it really long?",
          "Is it all in capitals?",
        ],
        whyRight:
          "A post can spread to anybody, including your teachers, your family and strangers. If you would mind some of them seeing it, that is a good sign not to post it.",
        whyNot:
          "Likes, length and capital letters only change how popular a post is or how it looks. They do not tell you whether it is safe, kind or private enough to share.",
      },
      {
        ask: "This photo shows your school badge. Why is that a problem?",
        scene: {
          kind: "tablet-screen",
          title: "New post",
          screen: {
            app: "social",
            lines: ["Photo: me in uniform", "Badge: Oak Hill School"],
          },
        },
        answer: "Strangers could find you",
        distractors: [
          "The photo is too bright",
          "Badges are not allowed",
          "Nothing at all",
        ],
        whyRight:
          "The badge gives the name of your school. Somebody you do not know could use it to work out where you are on school days.",
        whyNot:
          "How bright the photo is does not affect your safety. Badges are fine to wear at school, but showing one online gives away private information, so there really is something to worry about.",
      },
      {
        ask: "Which is the safest username?",
        scene: {
          kind: "tablet-screen",
          title: "Sign up",
          screen: { app: "login", lines: ["Choose a username", "________"] },
        },
        answer: "A made-up nickname",
        distractors: ["Your full name", "Your school and age", "Your birthday"],
        hint: "A good username does not tell people who you are.",
        whyRight:
          "A made-up nickname lets people know which player or user you are without giving away who you are in real life. That keeps your private details private.",
        whyNot:
          "Your full name tells strangers exactly who you are. Your school and age, or your birthday, are clues that could help somebody find you or pretend to be you.",
      },
      {
        ask: "Someone posted an embarrassing photo of you. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Friends feed",
          screen: {
            app: "social",
            lines: ["Look at this LOL", "Photo of you"],
          },
        },
        answer: "Tell a trusted adult",
        distractors: [
          "Post one of them back",
          "Keep it a secret",
          "Share it even more",
        ],
        hint: "You do not have to sort this out alone.",
        whyRight:
          "An adult you trust can help to get the photo taken down and can look after you. It is not your fault, and you do not have to deal with it alone.",
        whyNot:
          "Posting a photo of them would upset somebody else and make the problem bigger. Keeping it secret means nobody can help, and sharing it more would let even more people see it.",
      },
      {
        ask: "You posted something unkind and feel bad. What is best?",
        scene: {
          kind: "tablet-screen",
          title: "My posts",
          screen: {
            app: "social",
            lines: ["Your post", "That game is rubbish"],
          },
        },
        answer: "Delete it and say sorry",
        distractors: [
          "Post something worse",
          "Pretend it was not you",
          "Hide it from adults",
        ],
        hint: "Everyone makes mistakes. Putting it right is brave.",
        whyRight:
          "Deleting the post stops more people from reading it, and saying sorry helps the person you hurt. Everybody makes mistakes, and putting them right is part of being kind.",
        whyNot:
          "Posting something worse would hurt people more. Pretending it was not you is not honest, and hiding it from adults means they cannot help you to put things right.",
      },
      {
        ask: "Why does your digital footprint matter later on?",
        scene: {
          kind: "tablet-screen",
          title: "Search",
          screen: { app: "browser", lines: ["Search your name", "8 results"] },
        },
        answer: "People may see it years on",
        distractors: [
          "It vanishes at age 11",
          "Nobody ever looks",
          "It only lasts a day",
        ],
        whyRight:
          "Posts, photos and comments can stay online for many years. A future friend, school or employer might search for your name, so a kind and careful footprint is good for you.",
        whyNot:
          "Nothing is wiped away when you turn 11, and posts do not vanish after a day. People do look each other up online, so what you leave behind can be seen.",
      },
      {
        ask: "Someone online asks for a photo of you. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Pal_77", text: "Send me a photo of you" }],
          },
        },
        answer: "Don't send it, tell an adult",
        distractors: [
          "Send one quickly",
          "Send a friend's photo",
          "Keep it a secret",
        ],
        whyRight:
          "You cannot be sure who Pal_77 really is, and a photo shows what you look like. An adult you trust can help you to block and report the person.",
        whyNot:
          "A photo cannot be taken back, however quickly you send it. Sending a friend's photo puts your friend at risk instead, and keeping it secret means that nobody can help you.",
      },
    ],
  },
});

export const yearFourComputingGames = [
  packetPath,
  webWonders,
  soundStudio,
  turtleShapesGame,
  loopLegends,
  dataLogger,
  photoFixer,
  fixTheLoop,
  factOrFake,
  footprintFinder,
] as const;
