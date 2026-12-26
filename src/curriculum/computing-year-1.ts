import {
  buildRandomPath,
  defineComputingGame,
  describeArrows,
  directions,
  followPath,
  isInsideGrid,
  isSameCell,
  moveCell,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type CodeBlock,
  type ComputingDifficulty,
  type ComputingQuestion,
  type Direction,
  type GridCell,
  type ItemColour,
  type ItemShape,
  type SortItem,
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
      : [`Bolt goes over ${listNames(passed)} but does not stop there.`]),
    ...(overshot.length === 0
      ? []
      : [`${listNames(overshot)} is 1 square too far.`]),
    ...(missed.length === 0
      ? []
      : [
          `${listNames(missed)} ${missed.length === 1 ? "is" : "are"} not on the path the arrows make.`,
        ]),
  ].join(" ");
};

const robotStepsSizes: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 5,
  3: 5,
};

const robotStepsLengths: Record<ComputingDifficulty, number> = {
  1: 1,
  2: 2,
  3: 3,
};

const starPlaces: Record<Direction, string> = {
  up: "above",
  down: "below",
  left: "to the left of",
  right: "to the right of",
};

const buildRobotStepsQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const size = robotStepsSizes[difficulty];
  const robot = pickCell(size, size, random);
  const path = buildRandomPath(
    robot,
    robotStepsLengths[difficulty],
    size,
    size,
    random,
  );
  if (path.length < robotStepsLengths[difficulty]) {
    return undefined;
  }
  const goal = findEnd(robot, path);
  const stepsToGoal =
    Math.abs(goal.column - robot.column) + Math.abs(goal.row - robot.row);
  if (stepsToGoal !== path.length) {
    return undefined;
  }
  const distractors = listAllPaths(path.length)
    .filter((candidate) => !isSameCell(findEnd(robot, candidate), goal))
    .filter((candidate) =>
      followPath(robot, candidate).every((cell) =>
        isInsideGrid(cell, size, size),
      ),
    )
    .map(describeArrows);
  if (distractors.length < 3) {
    return undefined;
  }
  return {
    ask:
      path.length === 1
        ? "Which arrow moves Bolt onto the star?"
        : "Which arrows take Bolt to the star?",
    scene: { kind: "robot-grid", columns: size, rows: size, robot, goal },
    answer: describeArrows(path),
    distractors: shuffleValues(distractors, random).slice(0, 6),
    hint: "Count the squares between Bolt and the star, then try again.",
    whyRight: `Count from Bolt. The star is ${describeOffset(robot, goal)}. Each arrow moves Bolt 1 square. Go ${spellOutPath(path)} and you land on it.`,
    whyNot:
      path.length === 1
        ? `The star is ${starPlaces[path[0]]} Bolt. The other arrows, ${listWords(directions.filter((direction) => direction !== path[0]))}, take Bolt to an empty square.`
        : `The star is ${describeOffset(robot, goal)} from Bolt. The other choices have a wrong arrow in them. Bolt would stop on a different square.`,
  };
};

const robotSteps = defineComputingGame({
  gameType: "robot-steps",
  title: "Robot Steps",
  skillId: "computing.single-step-instructions",
  instruction: "Tap the arrows that take Bolt to the star.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildRobotStepsQuestion(difficulty, random)),
  },
});

const techSpotter = defineComputingGame({
  gameType: "tech-spotter",
  title: "Tech Spotter",
  skillId: "computing.name-technology",
  instruction: "Look at the technology, then tap its name.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "laptop" },
        answer: "Laptop",
        distractors: ["Printer", "Keyboard", "Speaker", "Microwave"],
        whyRight:
          "A laptop is a computer that folds. It has a screen and keys in one piece.",
        whyNot:
          "A printer puts ink on paper. A keyboard is just keys. A speaker plays sound. A microwave heats food.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "tablet" },
        answer: "Tablet",
        distractors: ["Mouse", "Headphones", "Printer", "Microphone"],
        whyRight:
          "A tablet is flat, like a slate. You tap its screen with your finger.",
        whyNot:
          "A mouse is small and fits in your hand. Headphones go on your ears. A printer uses paper. A microphone picks up your voice.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "mouse" },
        answer: "Mouse",
        distractors: ["Keyboard", "Tablet", "Speaker", "Camera"],
        whyRight:
          "This is a mouse. You slide it with your hand and click its buttons.",
        whyNot:
          "A keyboard has lots of keys. A tablet has a big screen. A speaker plays sound. A camera takes photos.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "keyboard" },
        answer: "Keyboard",
        distractors: ["Mouse", "Printer", "Laptop", "Speaker"],
        whyRight:
          "A keyboard has lots of keys. You press them to type letters and numbers.",
        whyNot:
          "A mouse has just a few buttons. A printer uses paper. A laptop has a screen too. A speaker plays sound.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "printer" },
        answer: "Printer",
        distractors: ["Tablet", "Microwave", "Mouse", "Headphones"],
        whyRight:
          "A printer puts words and pictures on paper. The paper comes out of it.",
        whyNot:
          "A tablet has a screen to tap. A microwave heats food. A mouse is for clicking. Headphones go on your ears.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "headphones" },
        answer: "Headphones",
        distractors: ["Microphone", "Keyboard", "Camera", "Mouse"],
        whyRight: "Headphones go over your ears. Then you can hear the sound.",
        whyNot:
          "A microphone picks up your voice. A keyboard is for typing. A camera takes photos. A mouse is for clicking.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "desktop-computer" },
        answer: "Computer",
        distractors: ["Printer", "Washing machine", "Speaker", "Phone"],
        whyRight:
          "This is a computer. It has a big screen and it sits on a desk.",
        whyNot:
          "A printer uses paper. A washing machine cleans clothes. A speaker plays sound. A phone is small and fits in your hand.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "digital-camera" },
        answer: "Camera",
        distractors: ["Speaker", "Printer", "Keyboard", "Tablet"],
        whyRight:
          "A camera takes photos. The round part at the front is the lens. It looks at things for you.",
        whyNot:
          "A speaker plays sound. A printer uses paper. A keyboard has keys to press. A tablet is flat with a big screen.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "smartphone" },
        answer: "Mobile phone",
        distractors: ["Printer", "Keyboard", "Mouse", "Microwave"],
        whyRight:
          "A mobile phone is small. You can carry it and call people with it.",
        whyNot:
          "A printer uses paper. A keyboard is just keys. A mouse is for clicking. A microwave heats food.",
      },
      {
        ask: "What do we use this to do?",
        scene: { kind: "device", device: "printer" },
        answer: "Print on paper",
        distractors: ["Take photos", "Play music", "Cook food"],
        whyRight:
          "This is a printer. It puts ink on paper, so you can hold your picture.",
        whyNot:
          "A camera takes photos. A speaker plays music. A cooker or microwave heats food.",
      },
      {
        ask: "What do we use this to do?",
        scene: { kind: "device", device: "headphones" },
        answer: "Listen to sounds",
        distractors: ["Type words", "Print on paper", "Take photos"],
        whyRight:
          "These are headphones. They go on your ears and play sounds to you.",
        whyNot:
          "You type words on a keyboard. You print with a printer. You take photos with a camera.",
      },
      {
        ask: "What do we use this to do?",
        scene: { kind: "device", device: "keyboard" },
        answer: "Type letters",
        distractors: ["Listen to music", "Take photos", "Wash clothes"],
        whyRight:
          "This is a keyboard. Each key you press puts a letter on the screen.",
        whyNot:
          "Headphones let you listen to music. A camera takes photos. A washing machine washes clothes.",
      },
      {
        ask: "What is this called?",
        scene: { kind: "device", device: "floor-robot" },
        answer: "Floor robot",
        distractors: ["Printer", "Tablet", "Headphones", "Keyboard"],
        whyRight:
          "This robot rolls along the floor. You press its buttons to tell it where to go.",
        whyNot:
          "A printer uses paper. A tablet has a screen to tap. Headphones go on your ears. A keyboard is for typing.",
      },
    ],
  },
});

const pixelPainter = defineComputingGame({
  gameType: "pixel-painter",
  title: "Pixel Painter",
  skillId: "computing.digital-painting",
  instruction: "Pick the colour or tool to finish the picture.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which colour finishes the strawberry?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              "..ggg..",
              ".ggggg.",
              ".rrrrr.",
              "rrr?rrr",
              "rrrrr?r",
              ".rr?rr.",
              "..rrr..",
            ],
          ],
        },
        answer: "Red",
        distractors: ["Blue", "Green", "Yellow", "Purple"],
        hint: "Look at the colour all around the gaps.",
        whyRight:
          "The squares next to the gaps are red. Ripe strawberries are red too.",
        whyNot:
          "Green is just for the leaves on top. There is no blue, yellow or purple in this strawberry.",
      },
      {
        ask: "Which colour finishes the sun?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              "y..y..y",
              ".yyyyy.",
              ".yy?yy.",
              "yyyyy?y",
              ".y?yyy.",
              ".yyyyy.",
              "y..y..y",
            ],
          ],
        },
        answer: "Yellow",
        distractors: ["Blue", "Black", "Green", "Purple"],
        hint: "Look at the colour all around the gaps.",
        whyRight:
          "The squares next to the gaps are yellow. We often paint the sun yellow.",
        whyNot:
          "There is no blue, black, green or purple in this sun. Those colours would make odd spots.",
      },
      {
        ask: "Which colour finishes the tree's leaves?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              "..ggg..",
              ".gg?gg.",
              "ggggg?g",
              ".g?ggg.",
              "...n...",
              "...n...",
              "..nnn..",
            ],
          ],
        },
        answer: "Green",
        distractors: ["Red", "Yellow", "Blue", "Purple"],
        hint: "Look at the colour all around the gaps.",
        whyRight:
          "The squares next to the gaps are green. This tree has green leaves.",
        whyNot:
          "Some leaves turn red or yellow in autumn, but these are green. There is no blue or purple in this tree.",
      },
      {
        ask: "Which colour finishes the fish?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              ".......",
              "..ooo.o",
              ".oko?oo",
              "o?oooo.",
              ".oooo?o",
              "..ooo.o",
              ".......",
            ],
          ],
        },
        answer: "Orange",
        distractors: ["Green", "Blue", "Black", "Purple"],
        hint: "Look at the colour all around the gaps.",
        whyRight:
          "The squares next to the gaps are orange. The whole body is orange.",
        whyNot:
          "Black is just for the eye. There is no green, blue or purple on this fish.",
      },
      {
        ask: "Which colour finishes the heart?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              ".pp.pp.",
              "ppp?ppp",
              "ppppp?p",
              ".p?ppp.",
              "..ppp..",
              "...p...",
              ".......",
            ],
          ],
        },
        answer: "Purple",
        distractors: ["Yellow", "Green", "Orange", "Black"],
        hint: "Look at the colour all around the gaps.",
        whyRight:
          "The squares next to the gaps are purple. The whole heart is purple.",
        whyNot:
          "There is no yellow, green, orange or black in this heart. Those colours would make odd spots.",
      },
      {
        ask: "Which colour finishes the sea?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              "wwwwwww",
              "wwwywww",
              "wwwwwww",
              "bbb?bbb",
              "b?bbbbb",
              "bbbbb?b",
              "nnnnnnn",
            ],
          ],
        },
        answer: "Blue",
        distractors: ["Red", "Yellow", "Brown", "Purple"],
        hint: "Look at the colour all around the gaps.",
        whyRight:
          "The squares next to the gaps are blue. We often paint the sea blue.",
        whyNot:
          "Yellow is up in the sky. Brown is at the very bottom. There is no red or purple in this picture.",
      },
      {
        ask: "Which tool fills a whole space with one colour?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              ".kkkkk.",
              "k?????k",
              "k?????k",
              "k?????k",
              "k?????k",
              "k?????k",
              ".kkkkk.",
            ],
          ],
        },
        answer: "Fill",
        distractors: ["Eraser", "Undo", "Save"],
        hint: "This tool pours colour into a space, like paint from a pot.",
        whyRight:
          "Fill pours one colour into a whole space. It is like tipping out a pot of paint.",
        whyNot:
          "An eraser rubs colour out. Undo takes back your last change. Save keeps your picture.",
      },
      {
        ask: "Oops! Which button takes back your last change?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              "..ggg..",
              ".ggggg.",
              "kkkkkkk",
              "...n...",
              "...n...",
              "...n...",
              "..nnn..",
            ],
          ],
        },
        answer: "Undo",
        distractors: ["Fill", "Print", "Save"],
        hint: "This button goes back one step.",
        whyRight:
          "Undo goes back one step. It takes away the last thing you did.",
        whyNot:
          "Fill adds more colour. Print puts the picture on paper. Save keeps the picture, even the oops!",
      },
      {
        ask: "Which tool rubs out a square of colour?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              ".......",
              ".bbbbb.",
              ".bbbbb.",
              ".bbrbb.",
              ".bbbbb.",
              ".bbbbb.",
              ".......",
            ],
          ],
        },
        answer: "Eraser",
        distractors: ["Fill", "Pencil", "Print"],
        hint: "Think of the tool that is like a rubber.",
        whyRight: "An eraser is like a rubber. It rubs colour away.",
        whyNot:
          "Fill pours colour in. A pencil draws new marks. Print puts your picture on paper.",
      },
      {
        ask: "Which button keeps your picture so you can finish it later?",
        scene: {
          kind: "pixel-grid",
          frames: [
            [
              "y..y..y",
              ".yyyyy.",
              ".yyyyy.",
              "yyyyyyy",
              ".yyyyy.",
              ".yyyyy.",
              "y..y..y",
            ],
          ],
        },
        answer: "Save",
        distractors: ["Undo", "Eraser", "Fill"],
        hint: "This button stores your work on the computer.",
        whyRight:
          "Save keeps your picture safe on the computer. You can open it another day.",
        whyNot:
          "Undo takes back your last change. An eraser rubs colour out. Fill pours colour in.",
      },
    ],
  },
});

const sortColourNames: Record<ItemColour, string> = {
  red: "Red",
  blue: "Blue",
  green: "Green",
  yellow: "Yellow",
  purple: "Purple",
  orange: "Orange",
};

const sortShapeNames: Record<ItemShape, string> = {
  circle: "Circles",
  square: "Squares",
  triangle: "Triangles",
  star: "Stars",
  heart: "Hearts",
};

const sortColours: readonly ItemColour[] = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
];
const sortShapes: readonly ItemShape[] = [
  "circle",
  "square",
  "triangle",
  "star",
  "heart",
];

const sortShapeFacts: Record<ItemShape, string> = {
  circle: "Circles are round.",
  square: "Squares have 4 sides the same.",
  triangle: "Triangles have 3 sides.",
  star: "Stars have lots of points.",
  heart: "Hearts have 2 bumps at the top.",
};

const buildSortItem = (random: () => number): SortItem => ({
  shape: pickOne(sortShapes, random),
  colour: pickOne(sortColours, random),
  size: random() < 0.5 ? "small" : "big",
});

const describeSizeAndColour = ({ size, colour }: SortItem): string =>
  `${size === "big" ? "Big" : "Small"} and ${sortColourNames[colour].toLowerCase()}`;

const buildSortQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const item = buildSortItem(random);
  if (difficulty === 1) {
    const answer = sortColourNames[item.colour];
    const others = shuffleValues(
      sortColours.filter((colour) => colour !== item.colour),
      random,
    )
      .slice(0, 3)
      .map((colour) => sortColourNames[colour]);
    return {
      ask: "Sort by colour. Which box should it go in?",
      scene: {
        kind: "sort-machine",
        item,
        bins: shuffleValues([answer, ...others], random),
      },
      answer,
      distractors: others,
      hint: "Look at the colour of the shape on the belt.",
      whyRight: `This ${item.shape} is ${item.colour}. We are sorting by colour, so it goes with the other ${item.colour} things.`,
      whyNot: `The ${listWords(others)} boxes are for other colours. This ${item.shape} is ${item.colour}, so it does not match them.`,
    };
  }
  if (difficulty === 2) {
    const answer = sortShapeNames[item.shape];
    const otherShapes = shuffleValues(
      sortShapes.filter((shape) => shape !== item.shape),
      random,
    ).slice(0, 3);
    const others = otherShapes.map((shape) => sortShapeNames[shape]);
    return {
      ask: "Sort by shape. Which box should it go in?",
      scene: {
        kind: "sort-machine",
        item,
        bins: shuffleValues([answer, ...others], random),
      },
      answer,
      distractors: others,
      hint: "Look at the shape on the belt. How many sides or points does it have?",
      whyRight: `This shape is a ${item.shape}. ${sortShapeFacts[item.shape]} We are sorting by shape, so the colour does not matter.`,
      whyNot: `${otherShapes.map((shape) => sortShapeFacts[shape]).join(" ")} The shape on the belt is not like that.`,
    };
  }
  const otherColour = pickOne(
    sortColours.filter((colour) => colour !== item.colour),
    random,
  );
  const otherSize = item.size === "big" ? "small" : "big";
  const answer = describeSizeAndColour(item);
  const wrongSize = describeSizeAndColour({ ...item, size: otherSize });
  const wrongColour = describeSizeAndColour({ ...item, colour: otherColour });
  const wrongBoth = describeSizeAndColour({
    ...item,
    size: otherSize,
    colour: otherColour,
  });
  const others = [wrongSize, wrongColour, wrongBoth];
  return {
    ask: "Sort by size and colour. Which box should it go in?",
    scene: {
      kind: "sort-machine",
      item,
      bins: shuffleValues([answer, ...others], random),
    },
    answer,
    distractors: others,
    hint: "Check two things: is it big or small, and what colour is it?",
    whyRight: `Check two things. This ${item.shape} is ${item.size}. It is also ${item.colour}. Both words on the box match.`,
    whyNot: `"${wrongSize}" has the wrong size. "${wrongColour}" has the wrong colour. "${wrongBoth}" has both wrong.`,
  };
};

const sortItOut = defineComputingGame({
  gameType: "sort-it-out",
  title: "Sort It Out",
  skillId: "computing.group-objects",
  instruction: "Sort each shape into the right box.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildSortQuestion(difficulty, random),
      ),
  },
});

const stepByStep = defineComputingGame({
  gameType: "step-by-step",
  title: "Step by Step",
  skillId: "computing.everyday-algorithms",
  instruction: "Find the missing step in the algorithm.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Brushing teeth: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Wet the brush", "Add toothpaste", "Brush teeth", "Rinse"],
          missingIndex: 1,
        },
        answer: "Add toothpaste",
        distractors: ["Put on shoes", "Eat breakfast", "Open the door"],
        whyRight:
          "The brush is wet and ready. You need toothpaste on it before you brush.",
        whyNot:
          "You put on shoes to go out. Eating breakfast and opening a door do not clean your teeth.",
      },
      {
        ask: "Making toast: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: [
            "Get the bread",
            "Put it in the toaster",
            "Wait",
            "Spread butter",
          ],
          missingIndex: 2,
        },
        answer: "Wait",
        distractors: ["Brush teeth", "Wash your hands", "Go to sleep"],
        whyRight:
          "The toaster needs time to get hot. You wait while the bread turns to toast.",
        whyNot:
          "Brushing teeth and going to sleep do not make toast. You wash your hands before you start.",
      },
      {
        ask: "Planting a seed: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: [
            "Fill a pot with soil",
            "Push in a seed",
            "Water it",
            "Watch it grow",
          ],
          missingIndex: 1,
        },
        answer: "Push in a seed",
        distractors: ["Eat the seed", "Put on a coat", "Turn on the TV"],
        whyRight:
          "The soil is in the pot. Now the seed goes in, so it can grow.",
        whyNot:
          "If you eat the seed, it cannot grow. A coat and the TV do not help a plant.",
      },
      {
        ask: "Washing hands: what is the first step?",
        scene: {
          kind: "story-cards",
          cards: ["Turn on the tap", "Add soap", "Rub hands", "Rinse and dry"],
          missingIndex: 0,
        },
        answer: "Turn on the tap",
        distractors: ["Dry your hands", "Eat lunch", "Put on gloves"],
        whyRight: "You need water to wash. So the tap goes on before the soap.",
        whyNot:
          "You dry your hands at the end. Eating lunch comes after washing. Gloves would stop you washing your hands.",
      },
      {
        ask: "Getting dressed: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Pants on", "Trousers on", "Socks on", "Shoes on"],
          missingIndex: 2,
        },
        answer: "Socks on",
        distractors: ["Hat off", "Pyjamas on", "Shoes off"],
        whyRight: "Socks go on your feet before shoes. Shoes go over the top.",
        whyNot:
          "Taking a hat off or shoes off is getting undressed. Pyjamas are for bed.",
      },
      {
        ask: "Making a sandwich: what is the last step?",
        scene: {
          kind: "story-cards",
          cards: [
            "Get two slices",
            "Spread butter",
            "Add the filling",
            "Put the top on",
          ],
          missingIndex: 3,
        },
        answer: "Put the top on",
        distractors: ["Get two slices", "Wash the plate", "Open the fridge"],
        whyRight:
          "The filling is in. The top slice goes on last to close the sandwich.",
        whyNot:
          "You get two slices at the very start. You open the fridge before you add the filling. You wash the plate after you eat.",
      },
      {
        ask: "Feeding a pet: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: [
            "Get the bowl",
            "Add the food",
            "Put the bowl down",
            "Pet eats",
          ],
          missingIndex: 1,
        },
        answer: "Add the food",
        distractors: ["Wash the car", "Pet goes to sleep", "Close the bowl"],
        whyRight:
          "The bowl is empty at first. You add the food before you put it down.",
        whyNot:
          "Washing the car does not feed a pet. A pet sleeps later. A closed bowl would keep the food in.",
      },
      {
        ask: "Drawing a face: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Draw a circle", "Add two eyes", "Add a nose", "Add a smile"],
          missingIndex: 2,
        },
        answer: "Add a nose",
        distractors: ["Draw a house", "Add a tail", "Rub it all out"],
        whyRight: "The face has eyes. The nose goes next, before the smile.",
        whyNot:
          "A house is a different picture. Faces do not have tails. Rubbing it out would leave no face.",
      },
      {
        ask: "Making a drink: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Get a cup", "Pour in squash", "Add water", "Drink it"],
          missingIndex: 2,
        },
        answer: "Add water",
        distractors: ["Wash the cup", "Drop the cup", "Get a plate"],
        whyRight:
          "Squash is very strong on its own. You add water before you drink it.",
        whyNot:
          "You wash the cup after your drink. If you drop the cup, it spills. A plate cannot hold a drink.",
      },
      {
        ask: "Going outside to play: which step is missing?",
        scene: {
          kind: "story-cards",
          cards: [
            "Put on a coat",
            "Put on shoes",
            "Open the door",
            "Go and play",
          ],
          missingIndex: 1,
        },
        answer: "Put on shoes",
        distractors: ["Take off your coat", "Go to bed", "Close the door"],
        whyRight:
          "Shoes keep your feet safe and dry. You put them on before you go out.",
        whyNot:
          "You need your coat on, not off. Bed is for night time. You cannot go out if the door is closed.",
      },
    ],
  },
});

const bugCatcherLengths: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 5,
  3: 6,
};

const bugCatcherSize = 6;

const findFixableSteps = (
  robot: GridCell,
  route: readonly Direction[],
  goal: GridCell,
): number[] =>
  route.flatMap((current, index) =>
    directions.some(
      (direction) =>
        direction !== current &&
        isSameCell(findEnd(robot, route.with(index, direction)), goal),
    )
      ? [index]
      : [],
  );

const buildBugCatcherQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const stepCount = bugCatcherLengths[difficulty];
  const robot = pickCell(bugCatcherSize, bugCatcherSize, random);
  const intended = buildRandomPath(
    robot,
    stepCount,
    bugCatcherSize,
    bugCatcherSize,
    random,
  );
  if (intended.length < stepCount) {
    return undefined;
  }
  const goal = findEnd(robot, intended);
  const bugIndex = pickWholeNumber(0, stepCount - 1, random);
  const wrongDirection = pickOne(
    directions.filter((direction) => direction !== intended[bugIndex]),
    random,
  );
  const route = intended.with(bugIndex, wrongDirection);
  const visited = followPath(robot, route);
  const isRouteClear =
    visited.every((cell) =>
      isInsideGrid(cell, bugCatcherSize, bugCatcherSize),
    ) &&
    visited.every(
      (cell, index) =>
        visited.findIndex((other) => isSameCell(other, cell)) === index,
    );
  const fixableSteps = findFixableSteps(robot, route, goal);
  if (
    !isRouteClear ||
    fixableSteps.length !== 1 ||
    fixableSteps[0] !== bugIndex
  ) {
    return undefined;
  }
  const stepNames = route.map((_, index) => `Step ${String(index + 1)}`);
  const otherSteps = stepNames.filter((_, index) => index !== bugIndex);
  return {
    ask: "Bolt should land on the star. Which step is the bug?",
    scene: {
      kind: "robot-grid",
      columns: bugCatcherSize,
      rows: bugCatcherSize,
      robot,
      goal,
      path: route,
    },
    answer: stepNames[bugIndex],
    distractors: otherSteps,
    hint: "Follow the arrows one at a time. Where does Bolt go the wrong way?",
    whyRight: `${stepNames[bugIndex]} sends Bolt ${wrongDirection}. It should send Bolt ${intended[bugIndex]}. Then Bolt lands on the star.`,
    whyNot: `${listWords(otherSteps)} do not need to change. Mend just ${stepNames[bugIndex]} and Bolt gets to the star.`,
  };
};

const bugCatcher = defineComputingGame({
  gameType: "bug-catcher",
  title: "Bug Catcher",
  skillId: "computing.debug-a-route",
  instruction: "Find the step that sends Bolt the wrong way.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildBugCatcherQuestion(difficulty, random)),
  },
});

const predictLengths: Record<ComputingDifficulty, number> = {
  1: 2,
  2: 3,
  3: 4,
};

const predictSize = 5;
const landingLetters = ["A", "B", "C", "D"];

const buildWhereWillBoltGoQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const stepCount = predictLengths[difficulty];
  const robot = pickCell(predictSize, predictSize, random);
  const path = buildRandomPath(
    robot,
    stepCount,
    predictSize,
    predictSize,
    random,
  );
  if (path.length < stepCount) {
    return undefined;
  }
  const end = findEnd(robot, path);
  const slips = [
    findEnd(robot, path.slice(0, -1)),
    moveCell(end, path.at(-1) ?? "up"),
    findEnd(robot, path.with(0, pickOne(directions, random))),
    pickCell(predictSize, predictSize, random),
    pickCell(predictSize, predictSize, random),
    pickCell(predictSize, predictSize, random),
  ];
  const landingCells = [end];
  for (const slip of slips) {
    if (
      landingCells.length < landingLetters.length &&
      isInsideGrid(slip, predictSize, predictSize) &&
      !isSameCell(slip, robot) &&
      !landingCells.some((cell) => isSameCell(cell, slip))
    ) {
      landingCells.push(slip);
    }
  }
  if (landingCells.length < landingLetters.length) {
    return undefined;
  }
  const shuffledCells = shuffleValues(landingCells, random);
  const answerIndex = shuffledCells.findIndex((cell) => isSameCell(cell, end));
  const labels = shuffledCells.map((cell, index) => ({
    cell,
    text: landingLetters[index],
  }));
  return {
    ask: `Bolt follows ${describeArrows(path)}. Where will Bolt stop?`,
    scene: {
      kind: "robot-grid",
      columns: predictSize,
      rows: predictSize,
      robot,
      labels,
    },
    answer: landingLetters[answerIndex],
    distractors: landingLetters.filter((_, index) => index !== answerIndex),
    hint: "Move your finger one square for each arrow.",
    whyRight: `Start at Bolt. Move 1 square for each arrow. Go ${spellOutPath(path)}. That takes you to ${landingLetters[answerIndex]}.`,
    whyNot: explainOtherLandings(
      labels.filter((_, index) => index !== answerIndex),
      robot,
      path,
    ),
  };
};

const whereWillBoltGo = defineComputingGame({
  gameType: "where-will-bolt-go",
  title: "Where Will Bolt Go?",
  skillId: "computing.predict-a-route",
  instruction: "Read the program. Where will Bolt stop?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildWhereWillBoltGoQuestion(difficulty, random)),
  },
});

const safeSurfer = defineComputingGame({
  gameType: "safe-surfer",
  title: "Safe Surfer",
  skillId: "computing.ask-for-help-online",
  instruction: "Choose the safe thing to do.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "A pop-up says you have won a prize. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "You won!",
          screen: {
            app: "pop-up",
            lines: ["You won a prize!", "Click here now!"],
          },
        },
        answer: "Tell a grown-up",
        distractors: ["Click it quickly", "Type your name", "Keep it a secret"],
        whyRight:
          "Prize pop-ups are often tricks. A grown-up can close it and keep you safe.",
        whyNot:
          "A click could open something bad. Your name is private. A secret means nobody can help you.",
      },
      {
        ask: "Someone you don't know asks where you live. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Gamer99", text: "Where do you live?" }],
          },
        },
        answer: "Don't answer, tell an adult",
        distractors: [
          "Tell them your street",
          "Send a photo",
          "Ask them to visit",
        ],
        whyRight:
          "Where you live is private. A stranger should not know it. An adult can help you.",
        whyNot:
          "Your street or a photo could help a stranger find you. It is not safe to ask a stranger to visit.",
      },
      {
        ask: "A video makes you feel scared. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Videos",
          screen: { app: "video", lines: ["Scary video", "Keep watching?"] },
        },
        answer: "Stop and tell an adult",
        distractors: [
          "Keep watching it",
          "Show your little brother",
          "Hide the tablet",
        ],
        whyRight:
          "When you stop, the scary video goes away. An adult can help you feel better.",
        whyNot:
          "If you keep watching, you may feel worse. It could scare your brother too. Hiding the tablet does not get you help.",
      },
      {
        ask: "Which of these is a trusted adult you can tell?",
        scene: {
          kind: "tablet-screen",
          title: "Who can help?",
          screen: {
            app: "document",
            lines: ["Who can help me", "when I'm worried?"],
          },
        },
        answer: "Your teacher",
        distractors: [
          "A stranger in a game",
          "A pop-up message",
          "Someone online",
        ],
        whyRight:
          "You know your teacher in real life. It is their job to help keep you safe.",
        whyNot:
          "You do not really know a stranger in a game or someone online. A pop-up is just a message. It cannot help you.",
      },
      {
        ask: "A game asks for your full name. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Super Game",
          screen: { app: "game", lines: ["Type your", "full name:"] },
        },
        answer: "Ask a grown-up first",
        distractors: ["Type it in", "Type a friend's name", "Shout it out"],
        whyRight:
          "Your full name is private. A grown-up can check if the game is safe.",
        whyNot:
          "If you type it in, strangers might see it. A friend's name is private too. Shouting it out tells everyone.",
      },
      {
        ask: "You want to share a photo of your friend. What should you do first?",
        scene: {
          kind: "tablet-screen",
          title: "Photos",
          screen: { app: "social", lines: ["Share this photo?", "Yes   No"] },
        },
        answer: "Ask your friend",
        distractors: [
          "Share it straight away",
          "Share it with everyone",
          "Change their face",
        ],
        whyRight: "It is a photo of your friend. They get to say yes or no.",
        whyNot:
          "If you share it straight away or with everyone, your friend may be sad. Changing their face could upset them too.",
      },
      {
        ask: "Something online makes you feel worried. Who can you tell?",
        scene: {
          kind: "tablet-screen",
          title: "Uh oh",
          screen: {
            app: "browser",
            lines: ["Something here", "feels wrong..."],
          },
        },
        answer: "A trusted adult",
        distractors: ["Nobody at all", "A stranger online", "The pop-up"],
        whyRight:
          "A trusted adult is a grown-up you know well. They can listen and help you.",
        whyNot:
          "If you tell nobody, you are left with the worry. A stranger may not be safe. A pop-up cannot help you.",
      },
      {
        ask: "A message says 'Don't tell your parents'. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "NewFriend", text: "Don't tell your parents!" }],
          },
        },
        answer: "Tell a grown-up",
        distractors: ["Keep the secret", "Reply 'OK'", "Delete the game"],
        whyRight:
          "Safe people do not ask you to keep secrets from your family. A grown-up will know what to do.",
        whyNot:
          "If you keep the secret or reply 'OK', nobody can help you. If you delete the game, the grown-up cannot see the message.",
      },
      {
        ask: "Where is a safe place to watch videos?",
        scene: {
          kind: "tablet-screen",
          title: "Videos",
          screen: { app: "video", lines: ["Which video", "app is safe?"] },
        },
        answer: "An app a grown-up chose",
        distractors: ["Any pop-up", "A stranger's link", "A random website"],
        whyRight:
          "A grown-up has checked the app. They know it is good for children.",
        whyNot:
          "A pop-up can be a trick. A stranger's link could go anywhere. A random website may show scary things.",
      },
      {
        ask: "Someone online asks you to send a photo of yourself. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Stranger", text: "Send me a photo!" }],
          },
        },
        answer: "Say no and tell an adult",
        distractors: ["Send a photo", "Send a friend's photo", "Keep chatting"],
        whyRight:
          "Photos of you are private. You can always say no. An adult can stop the messages.",
        whyNot:
          "A stranger could share your photo. Your friend's photo is private too. If you keep chatting, they may ask again.",
      },
    ],
  },
});

const wordWizard = defineComputingGame({
  gameType: "word-wizard",
  title: "Word Wizard",
  skillId: "computing.keyboard-keys",
  instruction: "Pick the key or button that does the job.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which key makes a space between words?",
        scene: { kind: "device", device: "keyboard" },
        answer: "Space bar",
        distractors: ["Enter", "Shift", "Backspace"],
        whyRight:
          "The space bar is the long key at the bottom. It puts a gap between words.",
        whyNot:
          "Enter starts a new line. Shift helps make a capital letter. Backspace rubs a letter out.",
      },
      {
        ask: "Which key starts a new line?",
        scene: { kind: "device", device: "keyboard" },
        answer: "Enter",
        distractors: ["Space bar", "Shift", "Backspace"],
        whyRight:
          "Enter moves you down to a new line. Then you can type there.",
        whyNot:
          "The space bar makes a small gap. Shift helps make a capital letter. Backspace rubs a letter out.",
      },
      {
        ask: "Which key takes away the last letter you typed?",
        scene: { kind: "device", device: "keyboard" },
        answer: "Backspace",
        distractors: ["Enter", "Space bar", "Shift"],
        whyRight:
          "Backspace goes back one space. It rubs out the letter it finds there.",
        whyNot:
          "Enter starts a new line. The space bar adds a gap. Shift helps make a capital letter.",
      },
      {
        ask: "Hold this key to type one capital letter.",
        scene: { kind: "device", device: "keyboard" },
        answer: "Shift",
        distractors: ["Space bar", "Enter", "Backspace"],
        whyRight:
          "Hold Shift and press a letter. That letter comes out as a capital.",
        whyNot:
          "The space bar makes a gap. Enter starts a new line. Backspace rubs a letter out.",
      },
      {
        ask: "Which key turns on capitals for every letter?",
        scene: { kind: "device", device: "keyboard" },
        answer: "Caps Lock",
        distractors: ["Space bar", "Enter", "Backspace"],
        whyRight:
          "Caps is short for capitals. Lock means they stay on. You press it again to stop.",
        whyNot:
          "The space bar makes a gap. Enter starts a new line. Backspace rubs a letter out.",
      },
      {
        ask: "Which button makes your words bold?",
        scene: {
          kind: "tablet-screen",
          title: "My story",
          screen: { app: "document", lines: ["B   I   U", "The cat sat."] },
        },
        answer: "B",
        distractors: ["I", "U", "Undo"],
        whyRight: "B is for bold. Bold words look thick and dark.",
        whyNot:
          "I makes words lean over. U draws a line under words. Undo takes back your last change.",
      },
      {
        ask: "Which button makes your words lean over, like this: italic?",
        scene: {
          kind: "tablet-screen",
          title: "My story",
          screen: { app: "document", lines: ["B   I   U", "I like dogs."] },
        },
        answer: "I",
        distractors: ["B", "U", "Undo"],
        whyRight: "I is for italic. Italic words lean over to one side.",
        whyNot:
          "B makes words thick and dark. U draws a line under words. Undo takes back your last change.",
      },
      {
        ask: "Which button draws a line under your words?",
        scene: {
          kind: "tablet-screen",
          title: "My story",
          screen: { app: "document", lines: ["B   I   U", "We went out."] },
        },
        answer: "U",
        distractors: ["B", "I", "Save"],
        whyRight: "U is for underline. That means a line under the words.",
        whyNot:
          "B makes words thick and dark. I makes words lean over. Save keeps your work.",
      },
      {
        ask: "Which part of the computer do you click with?",
        scene: { kind: "device", device: "mouse" },
        answer: "Mouse",
        distractors: ["Speaker", "Printer", "Headphones"],
        whyRight:
          "A mouse has buttons. You press one with your finger and it clicks.",
        whyNot:
          "A speaker plays sound. A printer puts ink on paper. Headphones go on your ears.",
      },
      {
        ask: "You typed 'catt'. Which key fixes it?",
        scene: {
          kind: "tablet-screen",
          title: "My story",
          screen: { app: "document", lines: ["B   I   U", "My catt"] },
        },
        answer: "Backspace",
        distractors: ["Enter", "Caps Lock", "Space bar"],
        whyRight:
          "There is one 't' too many at the end. Backspace rubs out the last letter. Then it says 'cat'.",
        whyNot:
          "Enter starts a new line. Caps Lock makes capitals. The space bar adds a gap. The extra 't' would still be there.",
      },
    ],
  },
});

const jumpAndGoMoves = [
  { text: "Move right 2", steps: 2 },
  { text: "Move right 3", steps: 3 },
  { text: "Move right 1", steps: 1 },
  { text: "Jump", steps: 0 },
  { text: "Spin", steps: 0 },
  { text: "Say hello", steps: 0 },
  { text: "Grow bigger", steps: 0 },
] as const;

const jumpAndGoStarts = ["Start on green flag", "Start on tap"] as const;

const findJumpAndGoCategory = (text: string): CodeBlock["category"] =>
  text === "Say hello" || text === "Grow bigger" ? "looks" : "motion";

interface JumpAndGoMove {
  text: string;
  steps: number;
}

const explainTotalSteps = (
  moves: readonly JumpAndGoMove[],
  totalSteps: number,
): string => {
  if (moves.length === 0) {
    return "Look for blocks that say Move right. There are none here. So Bolt moves 0 steps right.";
  }
  if (moves.length === 1) {
    return `Only one block moves Bolt right. It says "${moves[0].text}". That makes ${String(totalSteps)} ${totalSteps === 1 ? "step" : "steps"}.`;
  }
  const sum = moves.map(({ steps }) => String(steps)).join(" + ");
  return `Find the blocks that say Move right. Add up their numbers. ${sum} = ${String(totalSteps)}.`;
};

const buildJumpAndGoQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const actionCount = difficulty + 1;
  const actions = shuffleValues(jumpAndGoMoves, random).slice(0, actionCount);
  const start = pickOne(jumpAndGoStarts, random);
  const blocks: CodeBlock[] = [
    { text: start, category: "event" },
    ...actions.map(({ text }) => ({
      text,
      category: findJumpAndGoCategory(text),
    })),
  ];
  const scene = {
    kind: "code-stack" as const,
    blocks,
    gadget: { kind: "robot" as const },
  };
  const otherActions = jumpAndGoMoves
    .map(({ text }) => text)
    .filter((text) => !actions.some((chosen) => chosen.text === text));
  const kindOfAsk = pickWholeNumber(0, difficulty === 1 ? 1 : 3, random);
  if (kindOfAsk === 0) {
    return {
      ask: "What does Bolt do first?",
      scene,
      answer: actions[0].text,
      distractors: [
        ...actions.slice(1).map(({ text }) => text),
        ...otherActions,
      ],
      hint: "Read the blocks from the top. The first block after the start block happens first.",
      whyRight: `Read the blocks from the top. "${start}" gets Bolt going. "${actions[0].text}" is the next block down.`,
      whyNot:
        "Blocks lower down happen later. Blocks that are not in the program do not happen at all.",
    };
  }
  if (kindOfAsk === 1) {
    return {
      ask: "What does Bolt do last?",
      scene,
      answer: actions[actions.length - 1].text,
      distractors: [
        ...actions.slice(0, -1).map(({ text }) => text),
        ...otherActions,
      ],
      hint: "The block at the bottom happens last.",
      whyRight: `Bolt reads the blocks from top to bottom. "${actions[actions.length - 1].text}" is at the very bottom, so Bolt stops after it.`,
      whyNot:
        "Blocks higher up happen sooner. Blocks that are not in the program do not happen at all.",
    };
  }
  if (kindOfAsk === 2) {
    const otherStarts = jumpAndGoStarts.filter((other) => other !== start);
    return {
      ask: "Which block starts this program?",
      scene,
      answer: start,
      distractors: [...otherStarts, ...actions.map(({ text }) => text)],
      hint: "Start blocks are at the very top of the program.",
      whyRight: `"${start}" is at the very top. It tells Bolt when to begin.`,
      whyNot: `"${listWords(otherStarts)}" is not in this program. The blocks lower down are things Bolt does after the start.`,
    };
  }
  const totalSteps = actions.reduce((total, { steps }) => total + steps, 0);
  const moves = actions.filter(({ steps }) => steps > 0);
  return {
    ask: "How many steps right does Bolt move in total?",
    scene,
    answer: String(totalSteps),
    distractors: [
      totalSteps + 1,
      totalSteps + 2,
      totalSteps + 3,
      totalSteps - 1,
    ]
      .filter((candidate) => candidate >= 0)
      .map(String),
    hint: "Add up the numbers on the move blocks.",
    whyRight: explainTotalSteps(moves, totalSteps),
    whyNot:
      moves.length === 0
        ? "The other numbers are too big. There is no Move right block, so there is nothing to count."
        : "The other numbers are too big or too small. Count each Move right block once. The other blocks do not move Bolt right.",
  };
};

const jumpAndGo = defineComputingGame({
  gameType: "jump-and-go",
  title: "Jump and Go",
  skillId: "computing.animation-programs",
  instruction: "Read the blocks. What will Bolt do?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildJumpAndGoQuestion(difficulty, random),
      ),
  },
});

export const yearOneComputingGames = [
  robotSteps,
  techSpotter,
  pixelPainter,
  sortItOut,
  stepByStep,
  bugCatcher,
  whereWillBoltGo,
  safeSurfer,
  wordWizard,
  jumpAndGo,
] as const;
