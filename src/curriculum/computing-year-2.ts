import {
  buildNumberDistractors,
  buildRandomPath,
  defineComputingGame,
  describeArrows,
  directions,
  followPath,
  isInsideGrid,
  isSameCell,
  moveCell,
  photoSubjects,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type ComputingDifficulty,
  type ComputingQuestion,
  type Direction,
  type GridCell,
  type PhotoFrameScene,
  type PixelGridScene,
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

const pickCell = (
  columns: number,
  rows: number,
  random: () => number,
): GridCell => ({
  column: pickWholeNumber(0, columns - 1, random),
  row: pickWholeNumber(0, rows - 1, random),
});

const listAllPaths = (length: number): Direction[][] =>
  length === 0
    ? [[]]
    : listAllPaths(length - 1).flatMap((path) =>
        directions.map((direction) => [...path, direction]),
      );

const findEnd = (start: GridCell, path: readonly Direction[]): GridCell =>
  followPath(start, path).at(-1) ?? start;

const wordList = new Intl.ListFormat("en-GB", { type: "conjunction" });

const listWords = (words: readonly string[]): string => wordList.format(words);

const countSquares = (count: number, direction: string): string =>
  `${String(count)} ${count === 1 ? "square" : "squares"} ${direction}`;

const describeOffset = (from: GridCell, to: GridCell): string => {
  const down = to.row - from.row;
  const right = to.column - from.column;
  return listWords([
    ...(down === 0
      ? []
      : [countSquares(Math.abs(down), down > 0 ? "down" : "up")]),
    ...(right === 0
      ? []
      : [countSquares(Math.abs(right), right > 0 ? "right" : "left")]),
  ]);
};

const spellOutPath = (path: readonly Direction[]): string => path.join(", ");

interface LandingSpot {
  cell: GridCell;
  text: string;
}

const explainOtherLandings = (
  others: readonly LandingSpot[],
  robot: GridCell,
  path: readonly Direction[],
): string => {
  const visited = followPath(robot, path);
  const tooFar = moveCell(findEnd(robot, path), path.at(-1) ?? "up");
  const isPassed = ({ cell }: LandingSpot): boolean =>
    visited.some((other) => isSameCell(other, cell));
  const isTooFar = (spot: LandingSpot): boolean =>
    !isPassed(spot) && isSameCell(spot.cell, tooFar);
  const listNames = (spots: readonly LandingSpot[]): string =>
    listWords(spots.map(({ text }) => text));
  const passed = others.filter(isPassed);
  const overshot = others.filter(isTooFar);
  const missed = others.filter((spot) => !isPassed(spot) && !isTooFar(spot));
  return [
    ...(passed.length === 0
      ? []
      : [
          `Bolt goes over ${listNames(passed)}, but there are still arrows left to follow.`,
        ]),
    ...(overshot.length === 0
      ? []
      : [
          `${listNames(overshot)} is one square too far, because the arrows have run out by then.`,
        ]),
    ...(missed.length === 0
      ? []
      : [
          `${listNames(missed)} ${missed.length === 1 ? "is" : "are"} not on the path the arrows make.`,
        ]),
  ].join(" ");
};

const isCellInList = (cell: GridCell, cells: readonly GridCell[]): boolean =>
  cells.some((other) => isSameCell(other, cell));

const findStepDistance = (first: GridCell, second: GridCell): number =>
  Math.abs(first.column - second.column) + Math.abs(first.row - second.row);

const pickFreeCells = (
  count: number,
  columns: number,
  rows: number,
  takenCells: readonly GridCell[],
  random: () => number,
): GridCell[] => {
  const freeCells = Array.from({ length: columns * rows }, (_, index) => ({
    column: index % columns,
    row: Math.floor(index / columns),
  })).filter((cell) => !isCellInList(cell, takenCells));
  return shuffleValues(freeCells, random).slice(0, count);
};

const techDetective = defineComputingGame({
  gameType: "tech-detective",
  title: "Tech Detective",
  skillId: "computing.technology-beyond-school",
  instruction: "Where is this technology used, and how does it help?",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Where would you find this?",
        scene: { kind: "device", device: "traffic-lights" },
        answer: "On a road",
        distractors: ["In a bathroom", "In a classroom", "In a fridge"],
        hint: "Think about where cars stop and go.",
        whyRight:
          "Traffic lights tell cars when to stop and when to go. Cars drive on roads, so that is where the lights are needed.",
        whyNot:
          "There are no cars to stop in a bathroom, a classroom or a fridge. Traffic lights would have no job to do there.",
      },
      {
        ask: "Where would you find this?",
        scene: { kind: "device", device: "barcode-scanner" },
        answer: "At a shop till",
        distractors: ["On a road", "In a bedroom", "In a garden"],
        hint: "Think about where you pay for things.",
        whyRight:
          "A barcode scanner reads the stripes on a packet. Shops use it at the till, where you pay.",
        whyNot:
          "Nobody pays for shopping on a road, in a bedroom or in a garden. There are no packets to scan there.",
      },
      {
        ask: "Where would you find this?",
        scene: { kind: "device", device: "washing-machine" },
        answer: "At home",
        distractors: ["On a road", "At a shop till", "In a park"],
        hint: "Think about where your clothes get washed.",
        whyRight:
          "A washing machine cleans clothes. Lots of families have one at home, because it needs water and electricity.",
        whyNot:
          "A road and a park have no taps or plugs for a washing machine. A shop till is where you pay, not where you wash clothes.",
      },
      {
        ask: "Where would you find this?",
        scene: { kind: "device", device: "microwave" },
        answer: "In a kitchen",
        distractors: ["On a road", "In a bathroom", "In a park"],
        hint: "Think about where food gets cooked.",
        whyRight:
          "A microwave heats up food. We keep and cook our food in the kitchen, so it is handy there.",
        whyNot:
          "Roads and parks have no plug sockets for a microwave. A bathroom is for washing, and water near electricity is dangerous.",
      },
      {
        ask: "How do traffic lights help us?",
        scene: { kind: "device", device: "traffic-lights" },
        answer: "Keep roads safe",
        distractors: ["Wash clothes", "Heat up food", "Play music"],
        whyRight:
          "Red means stop and green means go. Cars and people take turns, so they do not bump into each other.",
        whyNot:
          "A washing machine washes clothes. A microwave heats up food. A speaker plays music.",
      },
      {
        ask: "How does a barcode scanner help?",
        scene: { kind: "device", device: "barcode-scanner" },
        answer: "Reads the price",
        distractors: ["Cooks dinner", "Takes photos", "Keeps roads safe"],
        hint: "It beeps when it reads the stripes on a packet.",
        whyRight:
          "The scanner reads the stripes, called a barcode. The till then knows what the item is and shows its price.",
        whyNot:
          "A cooker cooks dinner. A camera takes photos. Traffic lights keep roads safe.",
      },
      {
        ask: "What does this help us do?",
        scene: { kind: "device", device: "washing-machine" },
        answer: "Wash clothes",
        distractors: ["Heat up food", "Print pictures", "Tell the time"],
        whyRight:
          "This is a washing machine. It spins clothes round with water and soap until they are clean.",
        whyNot:
          "A microwave heats up food. A printer prints pictures. A clock tells the time.",
      },
      {
        ask: "What does this help us do?",
        scene: { kind: "device", device: "microwave" },
        answer: "Heat up food",
        distractors: ["Wash clothes", "Keep roads safe", "Read prices"],
        whyRight:
          "This is a microwave. You put cold food inside, set the time, and it makes the food hot.",
        whyNot:
          "A washing machine washes clothes. Traffic lights keep roads safe. A barcode scanner reads prices.",
      },
      {
        ask: "What does a thermometer help us do?",
        scene: { kind: "device", device: "thermometer" },
        answer: "Check how hot it is",
        distractors: ["Play music", "Wash dishes", "Make phone calls"],
        whyRight:
          "A thermometer measures temperature. That means how hot or cold something is, like you when you feel poorly.",
        whyNot:
          "A speaker plays music. A dishwasher washes dishes. A phone makes phone calls.",
      },
      {
        ask: "What can a smart watch do?",
        scene: { kind: "device", device: "smart-watch" },
        answer: "Tell the time",
        distractors: ["Wash clothes", "Cook food", "Print paper"],
        whyRight:
          "A smart watch is a small computer you wear on your wrist. Like any watch, it shows you the time.",
        whyNot:
          "A watch is much too small to wash clothes, cook food or print paper. Bigger machines do those jobs.",
      },
      {
        ask: "What can a smart speaker do when you ask?",
        scene: { kind: "device", device: "smart-speaker" },
        answer: "Play music",
        distractors: ["Wash clothes", "Cook toast", "Mend a bike"],
        whyRight:
          "A smart speaker listens to your voice and answers with sound. You can ask it for a song.",
        whyNot:
          "A speaker only listens and makes sounds. It has no drum to wash clothes, no heat to cook toast and no hands to mend a bike.",
      },
      {
        ask: "Which of these uses a computer inside?",
        scene: { kind: "device", device: "washing-machine" },
        answer: "A washing machine",
        distractors: ["A wooden spoon", "A paper book", "A pencil"],
        hint: "Look for the thing with buttons and a screen.",
        whyRight:
          "A washing machine has a small computer inside. You press the buttons, and the computer runs the wash.",
        whyNot:
          "A wooden spoon, a paper book and a pencil have no electric parts. They work without any computer.",
      },
      {
        ask: "Which of these is technology?",
        scene: { kind: "device", device: "traffic-lights" },
        answer: "Traffic lights",
        distractors: ["A tree", "A puddle", "A rock"],
        hint: "Technology is made by people to help us. It often has a computer inside.",
        whyRight:
          "Technology is something people make to help us. People built traffic lights, and a computer changes the colours.",
        whyNot:
          "A tree, a puddle and a rock are all part of nature. People did not make them.",
      },
    ],
  },
});

type PhotoAskStyle =
  "orientation" | "light" | "focus" | "tilt" | "fix" | "shot";

const photoAskStyles: Record<ComputingDifficulty, readonly PhotoAskStyle[]> = {
  1: ["orientation", "light"],
  2: ["orientation", "light", "focus", "tilt"],
  3: ["fix", "shot", "focus", "tilt"],
};

const buildGoodPhoto = (random: () => number): PhotoFrameScene => ({
  kind: "photo-frame",
  subject: pickOne(photoSubjects, random),
  orientation: random() < 0.5 ? "landscape" : "portrait",
  light: "good",
  focus: "sharp",
  tilt: "level",
  shot: pickOne(["wide", "medium", "close-up"] as const, random),
});

const photoLightAnswers: Record<PhotoFrameScene["light"], string> = {
  dark: "Too dark",
  bright: "Too bright",
  good: "Just right",
};

const photoFixes = [
  { problem: "dark", fix: "Turn on more light" },
  { problem: "bright", fix: "Move out of bright sun" },
  { problem: "blurry", fix: "Hold the camera still" },
  { problem: "crooked", fix: "Hold the camera straight" },
  { problem: "none", fix: "Nothing needs fixing" },
] as const;

const buildPhotoFixScene = (
  problem: (typeof photoFixes)[number]["problem"],
  goodPhoto: PhotoFrameScene,
): PhotoFrameScene => {
  switch (problem) {
    case "dark":
      return { ...goodPhoto, light: "dark" };
    case "bright":
      return { ...goodPhoto, light: "bright" };
    case "blurry":
      return { ...goodPhoto, focus: "blurry" };
    case "crooked":
      return { ...goodPhoto, tilt: "crooked" };
    case "none":
      return goodPhoto;
  }
};

const photoLightReasons: Record<PhotoFrameScene["light"], string> = {
  dark: "The photo is full of shadows, so things are hard to see. The camera did not get enough light.",
  bright:
    "The photo looks pale and glary, so things are hard to see. The camera got too much light.",
  good: "You can see everything clearly. It is not too shadowy and not too glary, so the light is good.",
};

const photoLightMeanings: Record<PhotoFrameScene["light"], string> = {
  dark: "A photo that is too dark is full of shadows.",
  bright: "A photo that is too bright looks pale and glary.",
  good: "Just right means there is not too much light or too little.",
};

const photoFixReasons: Record<(typeof photoFixes)[number]["problem"], string> =
  {
    dark: "This photo is dark and full of shadows. More light helps the camera see things clearly.",
    bright:
      "This photo has too much light, so it looks pale and glary. Away from the bright sun, the colours show up better.",
    blurry:
      "This photo is blurry, which means the edges look fuzzy. That often happens when the camera moves, so keep it still.",
    crooked:
      "This photo is crooked, so everything slopes. If you hold the camera straight, the picture comes out level.",
    none: "This photo is clear and level, and the light is good. It does not need to change.",
  };

const photoFixUses: Record<(typeof photoFixes)[number]["problem"], string> = {
  dark: "More light helps a dark photo.",
  bright: "Moving out of the sun helps a photo that is too bright.",
  blurry: "Holding the camera still helps a blurry photo.",
  crooked: "Holding it straight helps a crooked photo.",
  none: "A photo only needs no fixing when it has no problems.",
};

const buildPhotoStudioQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const goodPhoto = buildGoodPhoto(random);
  const style = pickOne(photoAskStyles[difficulty], random);
  if (style === "orientation") {
    const answer =
      goodPhoto.orientation === "landscape" ? "Landscape" : "Portrait";
    return {
      ask: "Is this photo landscape or portrait?",
      scene: goodPhoto,
      answer,
      distractors: [
        answer === "Landscape" ? "Portrait" : "Landscape",
        "Upside down",
        "Back to front",
      ],
      hint: "Landscape is wider than it is tall. Portrait is taller than it is wide.",
      whyRight:
        answer === "Landscape"
          ? "This photo is wider than it is tall. We call that shape landscape, like a wide view of hills."
          : "This photo is taller than it is wide. We call that shape portrait, like a picture of a person standing up.",
      whyNot: `${
        answer === "Landscape"
          ? "Portrait photos are taller than they are wide."
          : "Landscape photos are wider than they are tall."
      } Upside down and back to front tell you which way a picture faces, not what shape it is.`,
    };
  }
  if (style === "light") {
    const light = pickOne(["dark", "good", "bright"] as const, random);
    const answer = photoLightAnswers[light];
    return {
      ask: "Is this photo too dark, too bright or just right?",
      scene: { ...goodPhoto, light },
      answer,
      distractors: [
        ...Object.values(photoLightAnswers).filter(
          (choice) => choice !== answer,
        ),
        "Blurry",
      ],
      hint: "Can you see everything clearly, or is it too shadowy or too glary?",
      whyRight: photoLightReasons[light],
      whyNot: `${(["dark", "bright", "good"] as const)
        .filter((other) => other !== light)
        .map((other) => photoLightMeanings[other])
        .join(
          " ",
        )} Blurry means the edges look fuzzy, but the edges here are clear.`,
    };
  }
  if (style === "focus") {
    const focus = random() < 0.5 ? "sharp" : "blurry";
    const answer = focus === "sharp" ? "Sharp" : "Blurry";
    return {
      ask: "Is this photo sharp or blurry?",
      scene: { ...goodPhoto, focus },
      answer,
      distractors: [
        answer === "Sharp" ? "Blurry" : "Sharp",
        "Too dark",
        "Too bright",
      ],
      hint: "Look at the edges. Are they clear or fuzzy?",
      whyRight:
        answer === "Sharp"
          ? "The edges in this photo are clear and neat. That is what sharp means. The camera was held still."
          : "The edges in this photo look soft and fuzzy. That is what blurry means. It can happen when the camera moves.",
      whyNot: `${
        answer === "Sharp"
          ? "A blurry photo has fuzzy edges."
          : "A sharp photo has clear, neat edges."
      } Too dark and too bright are about light, and the light in this photo is fine.`,
    };
  }
  if (style === "tilt") {
    const tilt = random() < 0.5 ? "level" : "crooked";
    const answer = tilt === "level" ? "Straight" : "Crooked";
    return {
      ask: "Is this photo straight or crooked?",
      scene: { ...goodPhoto, tilt },
      answer,
      distractors: [
        answer === "Straight" ? "Crooked" : "Straight",
        "Too dark",
        "Blurry",
      ],
      hint: "Look at the bottom of the photo. Is it flat or sloping?",
      whyRight:
        answer === "Straight"
          ? "The bottom of this photo is flat, not sloping. The camera was held level."
          : "This photo slopes to one side. That happens when the camera is tipped.",
      whyNot: `${
        answer === "Straight"
          ? "A crooked photo slopes to one side."
          : "A straight photo is level, with no slope."
      } The light in this photo is fine, so it is not too dark. The edges are clear, so it is not blurry.`,
    };
  }
  if (style === "shot") {
    const shot = random() < 0.5 ? "wide" : "close-up";
    const answer = shot === "wide" ? "Wide shot" : "Close-up";
    return {
      ask: "Is this a close-up or a wide shot?",
      scene: { ...goodPhoto, shot },
      answer,
      distractors: [
        answer === "Wide shot" ? "Close-up" : "Wide shot",
        "Too dark",
        "Blurry",
      ],
      hint: "A close-up fills the photo with the subject. A wide shot shows lots around it.",
      whyRight:
        answer === "Wide shot"
          ? "The main thing looks small, and you can see lots of space around it. That is what a wide shot shows."
          : "The main thing is so big that it fills the photo. That is what a close-up shows.",
      whyNot: `${
        answer === "Wide shot"
          ? "In a close-up, the main thing fills the photo."
          : "A wide shot shows lots of space around the main thing."
      } The light in this photo is fine, so it is not too dark. The edges are clear, so it is not blurry.`,
    };
  }
  const chosen = pickOne(photoFixes, random);
  return {
    ask: "How can you make this photo better?",
    scene: buildPhotoFixScene(chosen.problem, goodPhoto),
    answer: chosen.fix,
    distractors: photoFixes
      .filter(({ fix }) => fix !== chosen.fix)
      .map(({ fix }) => fix),
    hint: "Is it too dark, too bright, blurry or crooked? Or is it already good?",
    whyRight: photoFixReasons[chosen.problem],
    whyNot: photoFixes
      .filter(({ problem }) => problem !== chosen.problem)
      .map(({ problem }) => photoFixUses[problem])
      .join(" "),
  };
};

const photoStudio = defineComputingGame({
  gameType: "photo-studio",
  title: "Photo Studio",
  skillId: "computing.taking-photos",
  instruction: "Look at the photo, then choose the best answer.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildPhotoStudioQuestion(difficulty, random),
      ),
  },
});

const robotRouteSizes: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 5,
  3: 6,
};

const robotRouteLengths: Record<ComputingDifficulty, readonly number[]> = {
  1: [2],
  2: [3],
  3: [4, 5],
};

const robotRouteObstacleCounts: Record<ComputingDifficulty, number> = {
  1: 1,
  2: 2,
  3: 4,
};

const countDifferentSteps = (
  first: readonly Direction[],
  second: readonly Direction[],
): number =>
  first.filter((direction, index) => direction !== second[index]).length;

const isBacktracking = (
  start: GridCell,
  path: readonly Direction[],
): boolean => {
  const visited = followPath(start, path);
  return visited.some((cell, index) =>
    isCellInList(cell, visited.slice(0, index)),
  );
};

const buildRobotRouteQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const size = robotRouteSizes[difficulty];
  const stepCount = pickOne(robotRouteLengths[difficulty], random);
  const robot = pickCell(size, size, random);
  const path = buildRandomPath(robot, stepCount, size, size, random);
  const goal = findEnd(robot, path);
  if (path.length < stepCount || findStepDistance(robot, goal) !== stepCount) {
    return undefined;
  }
  const obstacles = pickFreeCells(
    robotRouteObstacleCounts[difficulty],
    size,
    size,
    followPath(robot, path),
    random,
  );
  const isSafeAndMissesStar = (candidate: readonly Direction[]): boolean => {
    const visited = followPath(robot, candidate);
    return visited.every(
      (cell, index) =>
        isInsideGrid(cell, size, size) &&
        !isCellInList(cell, obstacles) &&
        (index === 0 || !isSameCell(cell, goal)),
    );
  };
  const scoreCandidate = (candidate: readonly Direction[]): number => {
    const backtrackPenalty = isBacktracking(robot, candidate) ? stepCount : 0;
    return countDifferentSteps(candidate, path) + backtrackPenalty;
  };
  const nearMisses = shuffleValues(
    listAllPaths(stepCount).filter(isSafeAndMissesStar),
    random,
  ).toSorted((first, second) => scoreCandidate(first) - scoreCandidate(second));
  if (nearMisses.length < 3) {
    return undefined;
  }
  return {
    ask: "Which program takes Bolt to the star without hitting a rock?",
    scene: {
      kind: "robot-grid",
      columns: size,
      rows: size,
      robot,
      goal,
      obstacles,
    },
    answer: describeArrows(path),
    distractors: shuffleValues(nearMisses.slice(0, 5), random).map(
      describeArrows,
    ),
    hint: "Try each arrow with your finger, one square at a time. Do you land on the star?",
    whyRight: `The star is ${describeOffset(robot, goal)} from Bolt. Go one square for each arrow: ${spellOutPath(path)}. Bolt lands on the star and does not touch a rock.`,
    whyNot:
      "The other programs miss the rocks, but they miss the star too. At least one arrow points the wrong way, so Bolt stops on a different square.",
  };
};

const robotRoute = defineComputingGame({
  gameType: "robot-route",
  title: "Robot Route",
  skillId: "computing.plan-a-route",
  instruction: "Pick the arrows that reach the star and miss the rocks.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildRobotRouteQuestion(difficulty, random)),
  },
});

const pictogramTopics = [
  {
    title: "Favourite fruit",
    noun: "fruit",
    labels: ["Apple", "Banana", "Grape", "Orange", "Pear"],
  },
  {
    title: "Favourite pets",
    noun: "pet",
    labels: ["Cat", "Dog", "Fish", "Rabbit", "Hamster"],
  },
  {
    title: "Favourite colours",
    noun: "colour",
    labels: ["Red", "Blue", "Green", "Yellow", "Purple"],
  },
  {
    title: "Favourite sports",
    noun: "sport",
    labels: ["Football", "Swimming", "Tennis", "Netball", "Running"],
  },
] as const;

const pictogramRanges: Record<ComputingDifficulty, [number, number]> = {
  1: [1, 6],
  2: [1, 10],
  3: [2, 12],
};

type PictogramAskStyle = "most" | "least" | "count" | "more" | "together";

const pictogramAskStyles: Record<
  ComputingDifficulty,
  readonly PictogramAskStyle[]
> = {
  1: ["most", "least", "count"],
  2: ["most", "least", "count", "more"],
  3: ["more", "together", "least", "count"],
};

interface PictogramRow {
  label: string;
  value: number;
}

const describePictures = (count: number): string =>
  `${String(count)} ${count === 1 ? "picture" : "pictures"}`;

const describeRows = (rows: readonly PictogramRow[]): string =>
  listWords(rows.map(({ label, value }) => `${label} has ${String(value)}`));

const buildPictogramQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const topic = pickOne(pictogramTopics, random);
  const [smallest, largest] = pictogramRanges[difficulty];
  const allValues = Array.from(
    { length: largest - smallest + 1 },
    (_, index) => smallest + index,
  );
  const values = shuffleValues(allValues, random).slice(0, 4);
  const labels = shuffleValues(topic.labels, random).slice(0, 4);
  const bars = labels.map((label, index) => ({ label, value: values[index] }));
  const scene = {
    kind: "bar-chart",
    title: topic.title,
    style: "pictogram",
    bars,
  } as const;
  const byValue = bars.toSorted((first, second) => second.value - first.value);
  const style = pickOne(pictogramAskStyles[difficulty], random);
  if (style === "most" || style === "least") {
    const chosen = style === "most" ? byValue[0] : byValue[byValue.length - 1];
    return {
      ask: `Which ${topic.noun} is the ${style} popular?`,
      scene,
      answer: chosen.label,
      distractors: labels.filter((label) => label !== chosen.label),
      hint:
        style === "most"
          ? "Find the row with the most pictures."
          : "Find the row with the fewest pictures.",
      whyRight: `Each picture is one child. The ${chosen.label} row has ${describePictures(chosen.value)}, and that is ${style === "most" ? "more" : "fewer"} than any other row.`,
      whyNot: `Count the other rows. ${describeRows(bars.filter(({ label }) => label !== chosen.label))}. Those are all ${style === "most" ? "fewer" : "more"} than ${String(chosen.value)}.`,
    };
  }
  if (style === "count") {
    const chosen = pickOne(bars, random);
    return {
      ask: `How many children chose ${chosen.label}?`,
      scene,
      answer: String(chosen.value),
      distractors: buildNumberDistractors(chosen.value, 0),
      hint: "Each picture is one child. Count the pictures carefully.",
      whyRight: `Each picture is one child. The ${chosen.label} row has ${describePictures(chosen.value)}, so count ${String(chosen.value)}.`,
      whyNot: `A smaller number misses some pictures out. A bigger number counts a picture twice or counts another row. Only the ${chosen.label} row matters here.`,
    };
  }
  const [first, second] = shuffleValues(bars, random);
  if (style === "together") {
    const total = first.value + second.value;
    return {
      ask: `How many children chose ${first.label} or ${second.label} altogether?`,
      scene,
      answer: String(total),
      distractors: buildNumberDistractors(total, 0),
      hint: "Count both rows, then add them together.",
      whyRight: `${describeRows([first, second])}. Altogether means add them up. ${String(first.value)} + ${String(second.value)} = ${String(total)}.`,
      whyNot:
        "The other numbers are a little too big or too small. That happens if you miss a picture, count one twice or slip up when adding.",
    };
  }
  const [bigger, smaller] =
    first.value > second.value ? [first, second] : [second, first];
  const difference = bigger.value - smaller.value;
  return {
    ask: `How many more children chose ${bigger.label} than ${smaller.label}?`,
    scene,
    answer: String(difference),
    distractors: buildNumberDistractors(difference, 0),
    hint: "Count both rows. How many extra pictures does the longer row have?",
    whyRight: `${describeRows([bigger, smaller])}. To find how many more, take away. ${String(bigger.value)} − ${String(smaller.value)} = ${String(difference)}.`,
    whyNot: `The other numbers do not fit. You can check by adding: ${String(smaller.value)} and ${String(difference)} more makes ${String(bigger.value)}. No other number does that.`,
  };
};

const pictogramParty = defineComputingGame({
  gameType: "pictogram-party",
  title: "Pictogram Party",
  skillId: "computing.pictograms",
  instruction: "Read the pictogram to find the answer.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildPictogramQuestion(difficulty, random),
      ),
  },
});

const musicInstruments = [
  { name: "Drum", code: "r" },
  { name: "Clap", code: "y" },
  { name: "Bell", code: "b" },
  { name: "Shaker", code: "g" },
] as const;

const musicBeatCounts: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 6,
  3: 8,
};

type MusicAskStyle =
  | "count-instrument"
  | "who-on-beat"
  | "busiest-beat"
  | "count-beat"
  | "busiest-instrument";

const musicAskStyles: Record<ComputingDifficulty, readonly MusicAskStyle[]> = {
  1: ["count-instrument", "who-on-beat"],
  2: ["count-instrument", "who-on-beat", "busiest-beat", "count-beat"],
  3: ["count-instrument", "busiest-beat", "count-beat", "busiest-instrument"],
};

const describeBeat = (beatIndex: number): string =>
  `Beat ${String(beatIndex + 1)}`;

const describeSoundCount = (count: number): string => {
  if (count === 0) {
    return "no sounds";
  }
  return `${String(count)} ${count === 1 ? "sound" : "sounds"}`;
};

const describePlayCount = (count: number): string => {
  if (count === 0) {
    return "never plays";
  }
  return `plays ${String(count)} ${count === 1 ? "time" : "times"}`;
};

const explainInstrumentCount = (
  name: string,
  playedBeats: readonly number[],
): string => {
  if (playedBeats.length === 0) {
    return `A coloured square means a sound. The ${name} row has no coloured squares, so the ${name} stays quiet and the count is 0.`;
  }
  const beats = listWords(playedBeats.map((beat) => String(beat + 1)));
  return `A coloured square means a sound. The ${name} row has ${playedBeats.length === 1 ? "a coloured square on beat" : "coloured squares on beats"} ${beats}. That makes ${String(playedBeats.length)}.`;
};

const explainBeatCount = (
  beatIndex: number,
  players: readonly string[],
): string => {
  const beatName = `beat ${String(beatIndex + 1)}`;
  return players.length === 0
    ? `Go across to ${beatName} and look down the column. There are no coloured squares, so it is a quiet beat and the count is 0.`
    : `Go across to ${beatName} and look down the column. ${players.length === 1 ? "The only coloured square is" : "The coloured squares are"} for ${listWords(players)}. That makes ${String(players.length)}.`;
};

const findOnlyLargest = (values: readonly number[]): number | undefined => {
  const largest = Math.max(...values);
  const largestIndexes = values.flatMap((value, index) =>
    value === largest ? [index] : [],
  );
  return largestIndexes.length === 1 ? largestIndexes[0] : undefined;
};

const buildMusicMakerQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const beatCount = musicBeatCounts[difficulty];
  const beatIndexes = Array.from({ length: beatCount }, (_, index) => index);
  const plays = musicInstruments.map(() =>
    beatIndexes.map(() => random() < 0.45),
  );
  const rows = musicInstruments.map(({ code }, rowIndex) =>
    plays[rowIndex].map((isPlaying) => (isPlaying ? code : ".")).join(""),
  );
  const scene: PixelGridScene = {
    kind: "pixel-grid",
    frames: [rows],
    rowLabels: musicInstruments.map(({ name }) => name),
  };
  const instrumentNames = musicInstruments.map(({ name }) => name);
  const instrumentTotals = plays.map(
    (row) => row.filter((isPlaying) => isPlaying).length,
  );
  const beatTotals = beatIndexes.map(
    (beatIndex) => plays.filter((row) => row[beatIndex]).length,
  );
  const beatNames = beatIndexes.map(describeBeat);
  const style = pickOne(musicAskStyles[difficulty], random);
  if (style === "count-instrument") {
    const rowIndex = pickWholeNumber(0, musicInstruments.length - 1, random);
    const total = instrumentTotals[rowIndex];
    return {
      ask: `How many times does the ${instrumentNames[rowIndex]} play?`,
      scene,
      answer: String(total),
      distractors: buildNumberDistractors(total, 0),
      hint: "Follow that row and count the coloured squares.",
      whyRight: explainInstrumentCount(
        instrumentNames[rowIndex],
        beatIndexes.filter((beatIndex) => plays[rowIndex][beatIndex]),
      ),
      whyNot: `The other numbers come from missing a square, counting one twice or looking at a different row. Empty squares are quiet, so they do not count.`,
    };
  }
  if (style === "count-beat") {
    const beatIndex = pickOne(beatIndexes, random);
    const total = beatTotals[beatIndex];
    return {
      ask: `How many sounds play on beat ${String(beatIndex + 1)}?`,
      scene,
      answer: String(total),
      distractors: buildNumberDistractors(total, 0),
      hint: "Count the columns from the left, then count the coloured squares going down.",
      whyRight: explainBeatCount(
        beatIndex,
        instrumentNames.filter((_, rowIndex) => plays[rowIndex][beatIndex]),
      ),
      whyNot: `The other numbers come from looking at a different column or counting an empty square. Only coloured squares under beat ${String(beatIndex + 1)} make a sound then.`,
    };
  }
  if (style === "who-on-beat") {
    const soloBeats = beatIndexes.filter(
      (beatIndex) => beatTotals[beatIndex] === 1,
    );
    if (soloBeats.length === 0) {
      return undefined;
    }
    const beatIndex = pickOne(soloBeats, random);
    const playerIndex = plays.findIndex((row) => row[beatIndex]);
    const answer = instrumentNames[playerIndex];
    const quietNames = instrumentNames.filter((name) => name !== answer);
    return {
      ask: `Which instrument plays on beat ${String(beatIndex + 1)}?`,
      scene,
      answer,
      distractors: quietNames,
      hint: "Count the columns from the left. Which row has a coloured square there?",
      whyRight: `Go across to beat ${String(beatIndex + 1)} and look down the column. The only coloured square is in the ${answer} row.`,
      whyNot: `${listWords(quietNames)} have empty squares on beat ${String(beatIndex + 1)}. An empty square means the instrument is quiet.`,
    };
  }
  if (style === "busiest-beat") {
    const busiestIndex = findOnlyLargest(beatTotals);
    if (busiestIndex === undefined) {
      return undefined;
    }
    const otherBeats = shuffleValues(
      beatIndexes.filter((beatIndex) => beatIndex !== busiestIndex),
      random,
    ).slice(0, 4);
    return {
      ask: "Which beat has the most sounds playing at once?",
      scene,
      answer: beatNames[busiestIndex],
      distractors: otherBeats.map(describeBeat),
      hint: "Look down each column. Which one has the most coloured squares?",
      whyRight: `Look down the column for beat ${String(busiestIndex + 1)}. It has ${describeSoundCount(beatTotals[busiestIndex])}: ${listWords(instrumentNames.filter((_, rowIndex) => plays[rowIndex][busiestIndex]))}. No other beat has that many.`,
      whyNot: `${listWords(
        otherBeats
          .toSorted((first, second) => first - second)
          .map(
            (beatIndex) =>
              `${describeBeat(beatIndex)} has ${describeSoundCount(beatTotals[beatIndex])}`,
          ),
      )}. Those are all fewer than ${String(beatTotals[busiestIndex])}.`,
    };
  }
  const busiestIndex = findOnlyLargest(instrumentTotals);
  if (busiestIndex === undefined) {
    return undefined;
  }
  return {
    ask: "Which instrument plays the most times?",
    scene,
    answer: instrumentNames[busiestIndex],
    distractors: instrumentNames.filter((_, index) => index !== busiestIndex),
    hint: "Count the coloured squares in each row.",
    whyRight: `Count the coloured squares in each row. The ${instrumentNames[busiestIndex]} row has ${String(instrumentTotals[busiestIndex])}, and that is more than any other row.`,
    whyNot: `${listWords(
      instrumentNames.flatMap((name, index) =>
        index === busiestIndex
          ? []
          : [`${name} ${describePlayCount(instrumentTotals[index])}`],
      ),
    )}. Those are all fewer than ${String(instrumentTotals[busiestIndex])}.`,
  };
};

const musicMaker = defineComputingGame({
  gameType: "music-maker",
  title: "Music Maker",
  skillId: "computing.digital-music",
  instruction: "Read the beat grid to find the answer.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildMusicMakerQuestion(difficulty, random)),
  },
});

const quizCoder = defineComputingGame({
  gameType: "quiz-coder",
  title: "Quiz Coder",
  skillId: "computing.program-a-quiz",
  instruction: "Read the blocks. How does the program start?",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which block starts this program?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say What is 2 + 2?", category: "looks" },
            { text: "Wait 3", category: "control" },
            { text: "Say It is 4!", category: "looks" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "When Bolt is tapped",
        distractors: ["Say What is 2 + 2?", "Wait 3", "Say It is 4!"],
        hint: "A start block sits at the very top of the program.",
        whyRight:
          "The top block is a start block. It waits until you tap Bolt, and then the rest of the program runs.",
        whyNot:
          "The two Say blocks and Wait 3 are lower down. They only run after the program has started.",
      },
      {
        ask: "What does Bolt do first when it is tapped?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say What is 2 + 2?", category: "looks" },
            { text: "Wait 3", category: "control" },
            { text: "Say It is 4!", category: "looks" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "Says What is 2 + 2?",
        distractors: ["Says It is 4!", "Waits 3", "Jumps up"],
        hint: "Read the block just under the start block.",
        whyRight:
          "Blocks run from top to bottom. The block just under the start block says What is 2 + 2?",
        whyNot:
          "Bolt waits next, and says It is 4! at the end. There is no jump block, so Bolt never jumps up.",
      },
      {
        ask: "What does Bolt say last?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say What is 2 + 2?", category: "looks" },
            { text: "Wait 3", category: "control" },
            { text: "Say It is 4!", category: "looks" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "It is 4!",
        distractors: ["What is 2 + 2?", "Hello!", "Wait 3"],
        hint: "The block at the bottom happens last.",
        whyRight:
          "Blocks run from top to bottom. The last block is a Say block, and it says It is 4!",
        whyNot:
          "What is 2 + 2? is said first. Hello! is not in this program. Wait 3 makes Bolt pause, so nothing is said.",
      },
      {
        ask: "Why does Bolt wait before giving the answer?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say Which is a fruit?", category: "looks" },
            { text: "Wait 3", category: "control", isHighlighted: true },
            { text: "Say An apple!", category: "looks" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "So you can think",
        distractors: ["So Bolt can sleep", "To end the quiz", "To start again"],
        hint: "What do you need time to do when someone asks a quiz question?",
        whyRight:
          "The wait comes between the question and the answer. It gives you time to work it out yourself.",
        whyNot:
          "Bolt is only pausing, not sleeping. The quiz does not end or start again, because one more Say block still has to run.",
      },
      {
        ask: "What kind of block is glowing?",
        scene: {
          kind: "code-stack",
          blocks: [
            {
              text: "When green flag clicked",
              category: "event",
              isHighlighted: true,
            },
            { text: "Say Hello!", category: "looks" },
            { text: "Move right 2", category: "motion" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "A start block",
        distractors: ["A move block", "A sound block", "A wait block"],
        hint: "This block is at the top. It waits for something to happen.",
        whyRight:
          "The glowing block says When green flag clicked. It waits for the click and then starts the program.",
        whyNot:
          "A move block says how far to go. A sound block plays a noise. A wait block makes a pause. None of them can start a program.",
      },
      {
        ask: "What makes this program start?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When green flag clicked", category: "event" },
            { text: "Say Hello!", category: "looks" },
            { text: "Move right 2", category: "motion" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "Clicking the green flag",
        distractors: ["Tapping Bolt", "Shouting at it", "Turning it over"],
        hint: "Read the top block carefully.",
        whyRight:
          "The top block says When green flag clicked. That tells you what the program is waiting for.",
        whyNot:
          "Tapping Bolt would need a block that says When Bolt is tapped. There are no blocks for shouting or for turning Bolt over.",
      },
      {
        ask: "What happens after Bolt says Hello?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When green flag clicked", category: "event" },
            { text: "Say Hello!", category: "looks" },
            { text: "Move right 2", category: "motion" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "Bolt moves right 2",
        distractors: ["Bolt says Goodbye", "Bolt moves left 2", "Nothing"],
        hint: "Find the Say Hello block, then read the next block down.",
        whyRight:
          "Blocks run in order, one after another. Under Say Hello! the next block is Move right 2.",
        whyNot:
          "There is no Goodbye block. The move block says right, not left. There is still a block to run, so something does happen.",
      },
      {
        ask: "Bolt should say the answer when tapped. Which block goes on top?",
        scene: {
          kind: "code-stack",
          blocks: [{ text: "Say The answer is 6!", category: "looks" }],
          gadget: { kind: "robot" },
        },
        answer: "When Bolt is tapped",
        distractors: ["Wait 3", "Move right 1", "Play a beep"],
        hint: "You need a start block that listens for a tap.",
        whyRight:
          "The program needs a start block on top. This one listens for a tap, then the Say block runs.",
        whyNot:
          "Wait 3, Move right 1 and Play a beep are things Bolt does. They do not listen for a tap, so they cannot start the program.",
      },
      {
        ask: "Which block plays a sound?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say Well done!", category: "looks" },
            { text: "Play a cheer", category: "sound" },
            { text: "Jump", category: "motion" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "Play a cheer",
        distractors: ["When Bolt is tapped", "Say Well done!", "Jump"],
        hint: "Look for the block about something you can hear.",
        whyRight:
          "A cheer is something you hear. The Play block tells Bolt to make that sound.",
        whyNot:
          "When Bolt is tapped starts the program. Say Well done! shows words. Jump makes Bolt move.",
      },
      {
        ask: "What does Bolt do after the cheer?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say Well done!", category: "looks" },
            { text: "Play a cheer", category: "sound" },
            { text: "Jump", category: "motion" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "Jump",
        distractors: ["Say Well done!", "Spin round", "Start again"],
        hint: "Find the cheer block, then look just below it.",
        whyRight:
          "Blocks run from top to bottom. The Jump block is just below the cheer, so it runs next.",
        whyNot:
          "Say Well done! comes before the cheer. There is no spin block. There is nothing to tell Bolt to start again.",
      },
      {
        ask: "Bolt never moves. What is missing from the top?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "Move right 3", category: "motion" },
            { text: "Say I made it!", category: "looks" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "A start block",
        distractors: ["A second move block", "A sound block", "A wait block"],
        hint: "Every program needs something at the top that tells it when to begin.",
        whyRight:
          "A program needs a start block at the top. Without one, Bolt does not know when to begin, so nothing runs.",
        whyNot:
          "Another move block, a sound block or a wait block would just sit there too. None of them can start the program.",
      },
      {
        ask: "How many questions does Bolt ask in this quiz?",
        scene: {
          kind: "code-stack",
          blocks: [
            { text: "When Bolt is tapped", category: "event" },
            { text: "Say What is 5 + 1?", category: "looks" },
            { text: "Wait 3", category: "control" },
            { text: "Say What colour is grass?", category: "looks" },
            { text: "Wait 3", category: "control" },
          ],
          gadget: { kind: "robot" },
        },
        answer: "2",
        distractors: ["1", "3", "4", "5"],
        hint: "Count the blocks that end with a question mark.",
        whyRight:
          "Bolt asks What is 5 + 1? and What colour is grass? Those are the only blocks with a question mark, so that makes 2.",
        whyNot:
          "1 misses out a question. 3, 4 and 5 count other blocks too, like the start block or the waits, which do not ask anything.",
      },
    ],
  },
});

const debugTheDance = defineComputingGame({
  gameType: "debug-the-dance",
  title: "Debug the Dance",
  skillId: "computing.debug-an-algorithm",
  instruction: "Find the card that does not match the plan.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "The dance should be: clap, jump, clap, jump. Which card is the bug?",
        scene: { kind: "story-cards", cards: ["Clap", "Jump", "Clap", "Spin"] },
        answer: "Card 4",
        distractors: ["Card 1", "Card 2", "Card 3"],
        hint: "Check each card against the plan, one at a time.",
        whyRight:
          "The plan ends with jump, but the last card says Spin. A card that does not match the plan is a bug.",
        whyNot:
          "Card 1 is clap, Card 2 is jump and Card 3 is clap. They all match the plan.",
      },
      {
        ask: "The dance should be: hop, hop, spin, wave. Which card is the bug?",
        scene: { kind: "story-cards", cards: ["Hop", "Clap", "Spin", "Wave"] },
        answer: "Card 2",
        distractors: ["Card 1", "Card 3", "Card 4"],
        hint: "Check each card against the plan, one at a time.",
        whyRight:
          "The plan says hop, hop. The second card says Clap, so it does not match.",
        whyNot:
          "Card 1 is hop, Card 3 is spin and Card 4 is wave. They are all in the right place.",
      },
      {
        ask: "The dance should be: stamp, clap, stamp, clap. Which card is the bug?",
        scene: {
          kind: "story-cards",
          cards: ["Clap", "Clap", "Stamp", "Clap"],
        },
        answer: "Card 1",
        distractors: ["Card 2", "Card 3", "Card 4"],
        hint: "Start with the very first card.",
        whyRight:
          "The plan starts with stamp, but the first card says Clap. The very first step is wrong.",
        whyNot:
          "Card 2 is clap, Card 3 is stamp and Card 4 is clap. They all match the plan.",
      },
      {
        ask: "The dance should be: wave, spin, jump, bow. Which card is the bug?",
        scene: {
          kind: "story-cards",
          cards: ["Wave", "Spin", "Hop", "Bow"],
        },
        answer: "Card 3",
        distractors: ["Card 1", "Card 2", "Card 4"],
        hint: "Check each card against the plan, one at a time.",
        whyRight:
          "The third step in the plan is jump. The third card says Hop, which is a different move.",
        whyNot:
          "Card 1 is wave, Card 2 is spin and Card 4 is bow. They all match the plan.",
      },
      {
        ask: "The dance should be: clap, jump, clap, jump. What should the glowing card say?",
        scene: {
          kind: "story-cards",
          cards: ["Clap", "Jump", "Wave", "Jump"],
          highlightIndex: 2,
        },
        answer: "Clap",
        distractors: ["Jump", "Wave", "Spin"],
        hint: "Count along the plan to the same place as the glowing card.",
        whyRight:
          "The glowing card is third. Count along the plan: clap, jump, clap. The third step is clap.",
        whyNot:
          "Jump is the second and fourth step. Wave is the mistake on the card now. Spin is not in this dance.",
      },
      {
        ask: "The dance should be: spin, wave, spin, wave. What should the glowing card say?",
        scene: {
          kind: "story-cards",
          cards: ["Spin", "Hop", "Spin", "Wave"],
          highlightIndex: 1,
        },
        answer: "Wave",
        distractors: ["Spin", "Hop", "Clap"],
        hint: "Count along the plan to the same place as the glowing card.",
        whyRight:
          "The glowing card is second. Count along the plan: spin, wave. The second step is wave.",
        whyNot:
          "Spin is the first and third step. Hop is the mistake on the card now. Clap is not in this dance.",
      },
      {
        ask: "The dance should be: hop, clap, hop, clap, bow. What goes in the gap?",
        scene: {
          kind: "story-cards",
          cards: ["Hop", "Clap", "Hop", "Clap", "Bow"],
          missingIndex: 3,
        },
        answer: "Clap",
        distractors: ["Hop", "Bow", "Spin"],
        hint: "Count along the plan to the gap.",
        whyRight:
          "The gap is fourth. Count along the plan: hop, clap, hop, clap. The fourth step is clap.",
        whyNot:
          "Hop is the first and third step. Bow comes right at the end. Spin is not in this dance.",
      },
      {
        ask: "To brush teeth: wet brush, add paste, brush, rinse. Which card is the bug?",
        scene: {
          kind: "story-cards",
          cards: ["Wet the brush", "Add shampoo", "Brush teeth", "Rinse"],
        },
        answer: "Card 2",
        distractors: ["Card 1", "Card 3", "Card 4"],
        hint: "Read each card carefully. Would you put that in your mouth?",
        whyRight:
          "The plan says to add toothpaste. This card says shampoo, which is for washing hair, not teeth.",
        whyNot:
          "Card 1 wets the brush, Card 3 brushes and Card 4 rinses. Those steps all match the plan.",
      },
      {
        ask: "Making toast: bread in, wait, take out, add butter. What should the glowing card say?",
        scene: {
          kind: "story-cards",
          cards: ["Put bread in", "Wait", "Add butter", "Add butter"],
          highlightIndex: 2,
        },
        answer: "Take the toast out",
        distractors: ["Put bread in", "Wait", "Eat the plate"],
        hint: "What do you do with the toast before you butter it?",
        whyRight:
          "The plan says bread in, wait, take out, add butter. The glowing card is third, so the toast comes out here.",
        whyNot:
          "Put bread in is the first step. Wait is the second step. Eat the plate is not in the plan, and plates are not food!",
      },
      {
        ask: "Bolt's plan: forward, forward, turn, forward. Which card is the bug?",
        scene: {
          kind: "story-cards",
          cards: ["Forward", "Back", "Turn", "Forward"],
        },
        answer: "Card 2",
        distractors: ["Card 1", "Card 3", "Card 4"],
        hint: "Check each card against the plan, one at a time.",
        whyRight:
          "The plan starts forward, forward. The second card says Back, so Bolt would go the wrong way.",
        whyNot:
          "Card 1 is forward, Card 3 is turn and Card 4 is forward. They all match the plan.",
      },
      {
        ask: "The dance should be: jump, spin, jump, spin, bow. Which card is the bug?",
        scene: {
          kind: "story-cards",
          cards: ["Jump", "Spin", "Jump", "Spin", "Wave"],
        },
        answer: "Card 5",
        distractors: ["Card 2", "Card 3", "Card 4"],
        hint: "Check right to the end of the dance.",
        whyRight:
          "The plan ends with a bow. The fifth card says Wave, so the bug is right at the end.",
        whyNot:
          "Card 2 is spin, Card 3 is jump and Card 4 is spin. They all match the plan.",
      },
      {
        ask: "What do we call a mistake in an algorithm?",
        scene: {
          kind: "story-cards",
          cards: ["Clap", "Jump", "Clap", "Spin"],
          highlightIndex: 3,
        },
        answer: "A bug",
        distractors: ["A beetle", "A loop", "A robot"],
        hint: "Finding and fixing it is called debugging.",
        whyRight:
          "An algorithm is a list of steps. A mistake in the steps is called a bug, and fixing it is called debugging.",
        whyNot:
          "A beetle is a real insect. A loop is when steps repeat. A robot is a machine that follows steps.",
      },
    ],
  },
});

const predictPathSizes: Record<ComputingDifficulty, number> = {
  1: 5,
  2: 6,
  3: 6,
};

const predictPathLengths: Record<ComputingDifficulty, readonly number[]> = {
  1: [3],
  2: [4, 5],
  3: [6],
};

const predictPathObstacleCounts: Record<ComputingDifficulty, number> = {
  1: 1,
  2: 2,
  3: 3,
};

const predictLetters = ["A", "B", "C", "D"];

const buildPredictThePathQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const size = predictPathSizes[difficulty];
  const stepCount = pickOne(predictPathLengths[difficulty], random);
  const robot = pickCell(size, size, random);
  const path = buildRandomPath(robot, stepCount, size, size, random);
  if (path.length < stepCount) {
    return undefined;
  }
  const visited = followPath(robot, path);
  const end = findEnd(robot, path);
  const lastDirection = path.at(-1) ?? "up";
  const slips = [
    findEnd(robot, path.slice(0, -1)),
    moveCell(end, lastDirection),
    findEnd(robot, path.with(0, pickOne(directions, random))),
    findEnd(robot, path.with(-1, pickOne(directions, random))),
    pickCell(size, size, random),
    pickCell(size, size, random),
  ];
  const landingCells = [end];
  for (const slip of slips) {
    if (
      landingCells.length < predictLetters.length &&
      isInsideGrid(slip, size, size) &&
      !isSameCell(slip, robot) &&
      !isCellInList(slip, landingCells)
    ) {
      landingCells.push(slip);
    }
  }
  if (landingCells.length < predictLetters.length) {
    return undefined;
  }
  const obstacles = pickFreeCells(
    predictPathObstacleCounts[difficulty],
    size,
    size,
    [...visited, ...landingCells],
    random,
  );
  const shuffledCells = shuffleValues(landingCells, random);
  const answerIndex = shuffledCells.findIndex((cell) => isSameCell(cell, end));
  const labels = shuffledCells.map((cell, index) => ({
    cell,
    text: predictLetters[index],
  }));
  return {
    ask: `Bolt follows ${describeArrows(path)}. Where will Bolt stop?`,
    scene: {
      kind: "robot-grid",
      columns: size,
      rows: size,
      robot,
      obstacles,
      labels,
    },
    answer: predictLetters[answerIndex],
    distractors: predictLetters.filter((_, index) => index !== answerIndex),
    hint: "Move your finger one square for each arrow. Keep count as you go.",
    whyRight: `Go one square for each arrow: ${spellOutPath(path)}. After ${String(path.length)} moves Bolt is ${describeOffset(robot, end)} from the start, and that square is ${predictLetters[answerIndex]}.`,
    whyNot: explainOtherLandings(
      labels.filter((_, index) => index !== answerIndex),
      robot,
      path,
    ),
  };
};

const predictThePath = defineComputingGame({
  gameType: "predict-the-path",
  title: "Predict the Path",
  skillId: "computing.predict-longer-programs",
  instruction: "Read the program. Where will Bolt stop?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildPredictThePathQuestion(difficulty, random)),
  },
});

const privatePals = defineComputingGame({
  gameType: "private-pals",
  title: "Private Pals",
  skillId: "computing.keep-information-private",
  instruction: "Choose what to keep private and what to share.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which of these is private?",
        scene: {
          kind: "tablet-screen",
          title: "All about me",
          screen: { app: "game", lines: ["Tell us about you!"] },
        },
        answer: "Your home address",
        distractors: [
          "Your favourite colour",
          "Your favourite food",
          "You like dogs",
          "Your favourite song",
        ],
        hint: "Private information could help a stranger find you.",
        whyRight:
          "Your address tells people where you live. A stranger could use it to find you, so keep it private.",
        whyNot:
          "Lots of people like the same colour, food, animal or song. Knowing what you like does not tell a stranger where you are.",
      },
      {
        ask: "Which of these is OK to share in a game?",
        scene: {
          kind: "tablet-screen",
          title: "Make a player",
          screen: {
            app: "game",
            lines: ["Pick a player name", "and a colour"],
          },
        },
        answer: "Your favourite colour",
        distractors: [
          "Your home address",
          "Your password",
          "Your school's name",
          "Your full name",
        ],
        hint: "Pick the one that could not help a stranger find you.",
        whyRight:
          "Lots of people like the same colour. It does not tell anyone who you are or where you live.",
        whyNot:
          "Your address and your school's name show where you can be found. Your full name shows who you are. A password lets people into your account.",
      },
      {
        ask: "A game asks for your password. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Free coins!",
          screen: {
            app: "pop-up",
            lines: ["Type your password", "for coins!"],
          },
        },
        answer: "Say no, tell an adult",
        distractors: ["Type it in", "Give a friend's", "Share it with all"],
        hint: "Passwords are secret. Only you and your grown-ups should know them.",
        whyRight:
          "A password is like a key to your game. The free coins are a trick to get it, and an adult can help you.",
        whyNot:
          "Typing it in or sharing it lets other people use your account. A friend's password is private too, so it is not yours to give.",
      },
      {
        ask: "Who can you tell your password to?",
        scene: {
          kind: "tablet-screen",
          title: "Log in",
          screen: { app: "login", lines: ["Name: Sam", "Password: ****"] },
        },
        answer: "Your parent or carer",
        distractors: [
          "A new online friend",
          "Everyone in the game",
          "A pop-up message",
        ],
        whyRight:
          "Your parent or carer looks after you. They can keep your password safe and help if something goes wrong.",
        whyNot:
          "A new online friend is really a stranger. Everyone in the game means lots of strangers. A pop-up message could be a trick.",
      },
      {
        ask: "Someone online asks which school you go to. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Player7", text: "Which school do you go to?" }],
          },
        },
        answer: "Don't say, tell an adult",
        distractors: [
          "Tell them the name",
          "Send a photo of it",
          "Tell them your class",
        ],
        hint: "Your school's name could help someone find you.",
        whyRight:
          "Your school is a place where someone could find you. Keep it private, and an adult can deal with the message.",
        whyNot:
          "The name, a photo or your class would all help a stranger work out where you are each day.",
      },
      {
        ask: "Which is the safest name to use in a game?",
        scene: {
          kind: "tablet-screen",
          title: "Pick a name",
          screen: { app: "game", lines: ["Choose your", "player name:"] },
        },
        answer: "SpeedyStar",
        distractors: ["Amy Jones", "Amy Jones age 7", "Amy at Oak School"],
        hint: "A made-up name keeps your real name private.",
        whyRight:
          "SpeedyStar is made up. It is fun, but it does not tell anyone who you really are.",
        whyNot:
          "Amy Jones is a real name. Adding her age or her school tells strangers even more about her.",
      },
      {
        ask: "Which of these should you keep private?",
        scene: {
          kind: "tablet-screen",
          title: "My page",
          screen: { app: "social", lines: ["Write something", "about you!"] },
        },
        answer: "Your birthday",
        distractors: [
          "Your favourite animal",
          "You like football",
          "Your favourite book",
        ],
        hint: "Which one is about the real, personal you?",
        whyRight:
          "Your birthday is a fact about the real you. Someone could use it to pretend to be you.",
        whyNot:
          "Lots of children like the same animal, sport or book. Those things do not show who you are.",
      },
      {
        ask: "Which of these is OK to share?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Friend", text: "Do you have a pet?" }],
          },
        },
        answer: "I have a pet cat",
        distractors: [
          "I live at 5 Elm Road",
          "My password is cat1",
          "My phone number",
        ],
        hint: "Pick the one that could not help a stranger find you.",
        whyRight:
          "Lots of people have a cat. It is friendly to share, and it does not show who you are or where you live.",
        whyNot:
          "A road and house number show where you live. A password opens your account. A phone number lets strangers call you.",
      },
      {
        ask: "A website asks for your full name. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Sign up",
          screen: { app: "login", lines: ["First name:", "Last name:"] },
        },
        answer: "Ask a grown-up first",
        distractors: ["Type it in", "Make up a friend's", "Type your address"],
        whyRight:
          "Your full name is private information. A grown-up can check if the website is safe and really needs it.",
        whyNot:
          "If you type it in, you may not know who sees it. A friend's name is private too. Your address is even more private.",
      },
      {
        ask: "Why should you keep your address private?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Stranger", text: "What is your address?" }],
          },
        },
        answer: "Strangers could find you",
        distractors: [
          "It is too long",
          "It is boring",
          "It will break the tablet",
        ],
        whyRight:
          "An address is like a map to your home. You only want people you trust to know the way.",
        whyNot:
          "Long or boring facts can still be private. Typing an address cannot break a tablet, but it can tell strangers where you live.",
      },
      {
        ask: "You told someone your password by mistake. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Log in",
          screen: { app: "login", lines: ["Name: Ben", "Password: ****"] },
        },
        answer: "Tell a trusted adult",
        distractors: ["Keep it a secret", "Tell more people", "Do nothing"],
        hint: "It's OK to make a mistake. A grown-up can help you change it.",
        whyRight:
          "Everyone makes mistakes. A trusted adult can help you make a new password, so the old one stops working.",
        whyNot:
          "If you keep it a secret or do nothing, someone could still use it. Telling more people makes it even less safe.",
      },
      {
        ask: "Which of these is private information?",
        scene: {
          kind: "tablet-screen",
          title: "About me",
          screen: { app: "document", lines: ["Private or", "OK to share?"] },
        },
        answer: "Your phone number",
        distractors: [
          "Your favourite colour",
          "Your favourite game",
          "You like pizza",
        ],
        whyRight:
          "With your number, a stranger could call or message you. That is why it is private.",
        whyNot:
          "A favourite colour, a favourite game or liking pizza is true for lots of people. It does not help a stranger reach you.",
      },
    ],
  },
});

const kindClicks = defineComputingGame({
  gameType: "kind-clicks",
  title: "Kind Clicks",
  skillId: "computing.be-kind-online",
  instruction: "Choose the kind thing to say or do.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Mia shared her painting. Which reply is kind?",
        scene: {
          kind: "tablet-screen",
          title: "Class chat",
          screen: {
            app: "chat",
            messages: [{ from: "Mia", text: "Here is my painting!" }],
          },
        },
        answer: "I love the colours!",
        distractors: ["That looks silly", "Mine is better", "Boring"],
        hint: "How would you like someone to reply to you?",
        whyRight:
          "It says something nice about Mia's painting. Kind words help her feel proud of her work.",
        whyNot:
          "Silly and boring are hurtful words. Saying yours is better turns it into a contest and could make Mia sad.",
      },
      {
        ask: "Leo got a sum wrong. Which reply is kind?",
        scene: {
          kind: "tablet-screen",
          title: "Class chat",
          screen: {
            app: "chat",
            messages: [{ from: "Leo", text: "I got 5 + 3 wrong" }],
          },
        },
        answer: "Good try, keep going!",
        distractors: ["Ha ha, you got it wrong", "That's easy!", "Silly you"],
        whyRight:
          "It praises Leo for trying. Everyone gets sums wrong sometimes, and kind words help us try again.",
        whyNot:
          "Laughing at Leo or calling him silly is hurtful. Saying it is easy could make him feel worse about his mistake.",
      },
      {
        ask: "Someone sends you an unkind message. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Player3", text: "You are rubbish!" }],
          },
        },
        answer: "Tell a trusted adult",
        distractors: [
          "Send a mean reply",
          "Keep it a secret",
          "Share it with all",
        ],
        hint: "You don't have to deal with it on your own.",
        whyRight:
          "You do not have to fix it alone. A trusted adult can help you and stop the messages.",
        whyNot:
          "A mean reply can make the quarrel bigger. If you keep it a secret, nobody can help. Sharing it spreads the unkind words.",
      },
      {
        ask: "You see unkind messages sent to your friend. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Game chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Player9", text: "Go away, Sam!" },
              { from: "Player4", text: "Nobody wants you here" },
            ],
          },
        },
        answer: "Tell a trusted adult",
        distractors: ["Join in", "Laugh at it", "Send it to others"],
        hint: "How can you help your friend stay safe?",
        whyRight:
          "Your friend needs help. An adult can stop the messages and make sure Sam is all right.",
        whyNot:
          "Joining in or laughing makes Sam feel worse. Sending it to others means more people see the unkind words.",
      },
      {
        ask: "Which message is kind?",
        scene: {
          kind: "tablet-screen",
          title: "Game chat",
          screen: {
            app: "chat",
            messages: [{ from: "Zara", text: "I lost the race" }],
          },
        },
        answer: "Well played, Zara!",
        distractors: ["You're so slow!", "I always win", "Don't play again"],
        whyRight:
          "Zara lost, so she may feel sad. These words tell her she did well by joining in and trying.",
        whyNot:
          "Calling Zara slow is hurtful. Saying you always win is showing off. Telling her not to play again leaves her out.",
      },
      {
        ask: "Before you send a message, what should you ask yourself?",
        scene: {
          kind: "tablet-screen",
          title: "New message",
          screen: { app: "email", lines: ["To: Jack", "Your message..."] },
        },
        answer: "Is it kind?",
        distractors: [
          "Is it long?",
          "Is it funny to me?",
          "Is it in capitals?",
        ],
        hint: "Think about how the other person will feel.",
        whyRight:
          "Your words can make someone happy or sad. Checking they are kind stops you hurting somebody.",
        whyNot:
          "Long messages and capitals do not tell you how someone will feel. Something funny to you might not be funny to Jack.",
      },
      {
        ask: "Someone online is unkind to you. How might you feel?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Player2", text: "Your drawing is ugly" }],
          },
        },
        answer: "Sad or upset",
        distractors: ["Very proud", "Sleepy", "Hungry"],
        hint: "Unkind words online can hurt just as much as in real life.",
        whyRight:
          "Unkind words can hurt your feelings, even on a screen. It is fine to feel sad, and good to tell an adult.",
        whyNot:
          "People feel proud when they hear nice things. We feel sleepy when we need rest and hungry when we need food.",
      },
      {
        ask: "Ella wasn't picked for the team. Which reply is kind?",
        scene: {
          kind: "tablet-screen",
          title: "Class chat",
          screen: {
            app: "chat",
            messages: [{ from: "Ella", text: "I wasn't picked today" }],
          },
        },
        answer: "Play with us next time!",
        distractors: ["Too bad!", "You're not good enough", "So what?"],
        whyRight:
          "It invites Ella to join in. That helps her feel wanted when she is sad about not being picked.",
        whyNot:
          "Too bad! and So what? show you do not care how Ella feels. Saying she is not good enough would hurt her.",
      },
      {
        ask: "A friend sends a photo you think is funny. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Photos",
          screen: {
            app: "social",
            lines: ["Share this photo", "with everyone?"],
          },
        },
        answer: "Ask before you share",
        distractors: [
          "Share it with everyone",
          "Laugh and send it on",
          "Draw on it and share",
        ],
        hint: "Would your friend be happy for everyone to see it?",
        whyRight:
          "The photo belongs to your friend. They may not want others to see it, so let them choose.",
        whyNot:
          "Sharing it, sending it on or drawing on it without asking could make your friend feel sad or laughed at.",
      },
      {
        ask: "An unkind message keeps coming back. What can a grown-up help you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Player5", text: "You are silly" },
              { from: "Player5", text: "Silly silly silly" },
            ],
          },
        },
        answer: "Block and report it",
        distractors: [
          "Send it to friends",
          "Write a mean reply",
          "Keep reading it",
        ],
        whyRight:
          "Block stops the person sending you messages. Report tells the people who run the app, so they can sort it out.",
        whyNot:
          "Sending it to friends spreads the unkind words. A mean reply can make things worse. Reading it again and again will keep upsetting you.",
      },
      {
        ask: "Which is a kind thing to do online?",
        scene: {
          kind: "tablet-screen",
          title: "Class chat",
          screen: {
            app: "chat",
            messages: [{ from: "Kai", text: "Can I play too?" }],
          },
        },
        answer: "Let Kai join in",
        distractors: ["Ignore Kai", "Tell Kai to go away", "Laugh at Kai"],
        whyRight:
          "Kai asked to play. Saying yes makes Kai feel welcome, and that is kind online and in real life.",
        whyNot:
          "Ignoring Kai, telling Kai to go away or laughing would all make Kai feel left out.",
      },
    ],
  },
});

export const yearTwoComputingGames = [
  techDetective,
  photoStudio,
  robotRoute,
  pictogramParty,
  musicMaker,
  quizCoder,
  debugTheDance,
  predictThePath,
  privatePals,
  kindClicks,
] as const;
