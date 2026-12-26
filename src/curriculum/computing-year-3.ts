import {
  buildNumberDistractors,
  defineComputingGame,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type CodeBlock,
  type CodeCategory,
  type ComputingDifficulty,
  type ComputingQuestion,
  type GridCell,
  type NetworkDevice,
  type NetworkNode,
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

const listWords = (words: readonly string[]): string => wordList.format(words);

const quoteWords = (words: readonly string[]): string =>
  listWords(words.map((word) => `"${word}"`));

const isInOrder = (order: readonly number[]): boolean =>
  order.every((value, index) => value === index);

const findFixableSpots = (order: readonly number[]): number[] =>
  order.flatMap((value, index) => {
    const without = order.toSpliced(index, 1);
    const isFixedByMoving = order.some((_, spot) =>
      isInOrder(without.toSpliced(spot, 0, value)),
    );
    return isFixedByMoving ? [index] : [];
  });

const buildDisplacedOrder = (
  length: number,
  random: () => number,
): number[] | undefined => {
  const from = pickWholeNumber(0, length - 1, random);
  const to = pickWholeNumber(0, length - 1, random);
  if (Math.abs(from - to) < 2) {
    return undefined;
  }
  const inOrder = Array.from({ length }, (_, index) => index);
  const order = inOrder.toSpliced(from, 1).toSpliced(to, 0, from);
  const fixableSpots = findFixableSpots(order);
  return fixableSpots.length === 1 ? order : undefined;
};

const buildNetworkNode = (
  id: string,
  device: NetworkDevice,
  label: string,
  column: number,
  row: number,
): NetworkNode => ({ id, device, label, column, row });

const networkBuilder = defineComputingGame({
  gameType: "network-builder",
  title: "Network Builder",
  skillId: "computing.connect-computers",
  instruction: "Look at the network, then answer the question.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which device joins these computers into one network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("a", "computer", "Ali", 0, 0),
            buildNetworkNode("b", "computer", "Bea", 0, 2),
            buildNetworkNode("c", "computer", "Cal", 4, 0),
            buildNetworkNode("d", "computer", "Dev", 4, 2),
            buildNetworkNode("hub", "switch", "?", 2, 1),
          ],
          links: [
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
            ["d", "hub"],
          ],
        },
        answer: "A switch",
        distractors: ["A printer", "A speaker", "A webcam", "A keyboard"],
        hint: "Look at the box in the middle that every cable goes to.",
        whyRight:
          "Every cable goes to the box in the middle. That box is a switch, and it passes messages between the computers on a network.",
        whyNot:
          "A printer puts work on paper, a speaker plays sound, a webcam sends pictures and a keyboard is for typing. None of them can join computers together.",
      },
      {
        ask: "What job does the router do?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("router", "router", "Router", 2, 0),
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "Ali", 0, 1),
            buildNetworkNode("b", "computer", "Bea", 4, 1),
            buildNetworkNode("c", "laptop", "Cal", 2, 2),
          ],
          links: [
            ["router", "hub"],
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
          ],
        },
        answer: "Links us to the internet",
        distractors: [
          "Prints our work",
          "Types the letters",
          "Plays the music",
          "Takes photos",
        ],
        hint: "The router connects our network to other networks far away.",
        whyRight:
          "A router joins one network to other networks. That is how the computers here can reach websites on the internet.",
        whyNot:
          "A printer prints work, a keyboard types letters, a speaker plays music and a camera takes photos. A router only passes information along.",
      },
      {
        ask: "How many computers are on this network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("print", "printer", "Printer", 2, 0),
            buildNetworkNode("a", "computer", "Ali", 0, 0),
            buildNetworkNode("b", "computer", "Bea", 0, 2),
            buildNetworkNode("c", "computer", "Cal", 4, 0),
            buildNetworkNode("d", "computer", "Dev", 4, 2),
            buildNetworkNode("e", "computer", "Eve", 2, 2),
          ],
          links: [
            ["print", "hub"],
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
            ["d", "hub"],
            ["e", "hub"],
          ],
        },
        answer: "5",
        distractors: ["4", "6", "7", "3"],
        hint: "Count only the computers, not the printer or the switch.",
        whyRight:
          "Ali, Bea, Cal, Dev and Eve each have a computer. That makes 5.",
        whyNot:
          "6 or 7 counts the printer or the switch as well, and they are not computers. 3 or 4 misses some of the computers out.",
      },
      {
        ask: "Which computer is not connected to the network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "A", 0, 0),
            buildNetworkNode("b", "computer", "B", 4, 0),
            buildNetworkNode("c", "computer", "C", 0, 2),
            buildNetworkNode("d", "computer", "D", 4, 2),
          ],
          links: [
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
          ],
        },
        answer: "Computer D",
        distractors: ["Computer A", "Computer B", "Computer C"],
        hint: "Follow each cable. Which computer has no cable at all?",
        whyRight:
          "A computer needs a link to join a network. Computer D has no cable going to the switch, so it is on its own.",
        whyNot:
          "Computers A, B and C each have a cable to the switch. That means they can all send messages to each other.",
      },
      {
        ask: "Ali sends a message to Bea. Which device does it pass through?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("router", "router", "Router", 2, 0),
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "Ali", 0, 1),
            buildNetworkNode("b", "computer", "Bea", 4, 1),
            buildNetworkNode("c", "computer", "Cal", 1, 2),
            buildNetworkNode("print", "printer", "Printer", 3, 2),
          ],
          links: [
            ["router", "hub"],
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
            ["print", "hub"],
          ],
          route: ["a", "hub", "b"],
        },
        answer: "The switch",
        distractors: ["The printer", "The router", "Cal's computer"],
        hint: "Watch the moving message. Where does it stop on the way?",
        whyRight:
          "Follow the cables from Ali to Bea. Both cables go to the switch, so the message goes in and the switch sends it on to Bea.",
        whyNot:
          "The printer, the router and Cal's computer are on different cables. The switch sends the message only where it needs to go, so it does not visit them.",
      },
      {
        ask: "The cable to the router is cut. What can the computers no longer reach?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("router", "router", "Router", 2, 0),
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "Ali", 0, 1),
            buildNetworkNode("b", "computer", "Bea", 4, 1),
            buildNetworkNode("c", "computer", "Cal", 2, 2),
          ],
          links: [
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
          ],
        },
        answer: "The internet",
        distractors: ["Each other", "The switch", "Their keyboards"],
        hint: "The computers are still joined to the switch. What does the router give them?",
        whyRight:
          "The router is the way out to the internet. With its cable cut, messages cannot get from the switch to the router.",
        whyNot:
          "All the computers are still joined to the switch, so they can still reach it and each other. Their keyboards do not use the router at all.",
      },
      {
        ask: "Which device is not joined to the network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("router", "router", "Router", 0, 0),
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "A", 0, 2),
            buildNetworkNode("b", "laptop", "B", 2, 2),
            buildNetworkNode("print", "printer", "Printer", 4, 0),
          ],
          links: [
            ["router", "hub"],
            ["a", "hub"],
            ["b", "hub"],
          ],
        },
        answer: "The printer",
        distractors: ["The switch", "Computer A", "The router", "Laptop B"],
        hint: "Look for a device with no line going to it.",
        whyRight:
          "A device joins a network through a link. The printer has no line to the switch, so nobody can send work to it.",
        whyNot:
          "The router, Computer A and Laptop B each have a line to the switch. The switch is what joins them all, so it is part of the network too.",
      },
      {
        ask: "What is a computer network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "Ali", 0, 1),
            buildNetworkNode("b", "laptop", "Bea", 4, 1),
            buildNetworkNode("c", "tablet", "Cal", 2, 0),
          ],
          links: [
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
          ],
        },
        answer: "Computers joined together",
        distractors: [
          "One computer on its own",
          "A cable for charging",
          "A kind of computer game",
        ],
        hint: "Look at all the lines between the devices.",
        whyRight:
          "A network is a group of devices that are linked so they can share information. Here the lines join them all to a switch.",
        whyNot:
          "One computer on its own has nothing to share with. A charging cable only carries power. A game is something you can play on a computer, not a way to join them.",
      },
      {
        ask: "Why do schools join their computers in a network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("print", "printer", "Printer", 2, 0),
            buildNetworkNode("serve", "server", "Files", 2, 2),
            buildNetworkNode("a", "computer", "Class 3", 0, 1),
            buildNetworkNode("b", "computer", "Class 4", 4, 1),
          ],
          links: [
            ["print", "hub"],
            ["serve", "hub"],
            ["a", "hub"],
            ["b", "hub"],
          ],
        },
        answer: "To share files and printers",
        distractors: [
          "To make them lighter",
          "To charge their batteries",
          "To keep them cool",
        ],
        hint: "Both classes can reach the printer and the files.",
        whyRight:
          "The lines show that both classes can reach the same printer and the same files. Sharing means each class does not need its own.",
        whyNot:
          "Joining computers does not change how heavy they are, charge their batteries or cool them down. A network carries information.",
      },
      {
        ask: "The tablet joins the router with no cable. How does it do that?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("router", "router", "Router", 2, 1),
            buildNetworkNode("t", "tablet", "Tablet", 4, 1),
            buildNetworkNode("a", "computer", "Ali", 0, 1),
          ],
          links: [
            ["router", "t"],
            ["router", "a"],
          ],
        },
        answer: "Wirelessly, using Wi-Fi",
        distractors: [
          "It cannot join at all",
          "Through the printer",
          "By plugging in a mouse",
        ],
        hint: "Some devices join a network through the air, with no wires.",
        whyRight:
          "Wi-Fi sends information through the air using radio waves. The tablet and the router can talk without a cable.",
        whyNot:
          "The tablet can join, as the link to the router shows. There is no printer on this network, and a mouse only moves the pointer.",
      },
      {
        ask: "What job does the server do on this network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("serve", "server", "Server", 2, 0),
            buildNetworkNode("a", "computer", "Ali", 0, 1),
            buildNetworkNode("b", "computer", "Bea", 4, 1),
            buildNetworkNode("c", "laptop", "Cal", 2, 2),
          ],
          links: [
            ["serve", "hub"],
            ["a", "hub"],
            ["b", "hub"],
            ["c", "hub"],
          ],
        },
        answer: "Stores and shares files",
        distractors: ["Prints pictures", "Plays sounds aloud", "Takes photos"],
        hint: "Every computer can reach the server to get its work.",
        whyRight:
          "A server is a computer that looks after files for the whole network. Ali, Bea and Cal can all open their work from it.",
        whyNot:
          "A printer prints pictures, a speaker plays sounds and a camera takes photos. A server does its job quietly in the background.",
      },
      {
        ask: "Which new link would join computer B to the network?",
        scene: {
          kind: "network-map",
          nodes: [
            buildNetworkNode("hub", "switch", "Switch", 2, 1),
            buildNetworkNode("a", "computer", "A", 0, 0),
            buildNetworkNode("b", "computer", "B", 4, 0),
            buildNetworkNode("c", "computer", "C", 0, 2),
            buildNetworkNode("print", "printer", "Printer", 4, 2),
          ],
          links: [
            ["a", "hub"],
            ["c", "hub"],
            ["print", "hub"],
          ],
        },
        answer: "B to the switch",
        distractors: [
          "A to the switch",
          "Printer to the switch",
          "C to the switch",
        ],
        hint: "Those other links are already there. Which one is missing?",
        whyRight:
          "The switch joins everything on this network. Computer B is the only one with no line to it, so that is the link to add.",
        whyNot:
          "Computer A, Computer C and the printer are already linked to the switch. Adding those links again would leave B on its own.",
      },
    ],
  },
});

interface FrameMotion {
  columnStep: number;
  rowStep: number;
}

const frameColumns = 8;
const frameRows = 5;
const frameCount = 4;

const frameMotions: Record<ComputingDifficulty, readonly FrameMotion[]> = {
  1: [
    { columnStep: 1, rowStep: 0 },
    { columnStep: -1, rowStep: 0 },
    { columnStep: 0, rowStep: 1 },
    { columnStep: 0, rowStep: -1 },
  ],
  2: [
    { columnStep: 1, rowStep: 0 },
    { columnStep: -1, rowStep: 0 },
    { columnStep: 2, rowStep: 0 },
    { columnStep: -2, rowStep: 0 },
    { columnStep: 0, rowStep: 1 },
    { columnStep: 0, rowStep: -1 },
  ],
  3: [
    { columnStep: 2, rowStep: 0 },
    { columnStep: -2, rowStep: 0 },
    { columnStep: 1, rowStep: 1 },
    { columnStep: -1, rowStep: 1 },
    { columnStep: 1, rowStep: -1 },
    { columnStep: -1, rowStep: -1 },
    { columnStep: 0, rowStep: 1 },
  ],
};

const frameBallSizes: Record<ComputingDifficulty, number> = {
  1: 1,
  2: 2,
  3: 2,
};

const frameBallColours = ["r", "b", "g", "p", "o"] as const;

const buildAnimationFrame = (
  spot: GridCell,
  size: number,
  colour: string,
): string[] =>
  Array.from({ length: frameRows }, (_, row) =>
    Array.from({ length: frameColumns }, (_, column) => {
      const isBall =
        column >= spot.column &&
        column < spot.column + size &&
        row >= spot.row &&
        row < spot.row + size;
      return isBall ? colour : ".";
    }).join(""),
  );

const buildQuestionFrame = (): string[] =>
  Array.from({ length: frameRows }, () => "?".repeat(frameColumns));

const isBallInsideFrame = (spot: GridCell, size: number): boolean =>
  spot.column >= 0 &&
  spot.row >= 0 &&
  spot.column + size <= frameColumns &&
  spot.row + size <= frameRows;

const describeSteps = (count: number, word: string): string =>
  `${String(count)} ${count === 1 ? "square" : "squares"} ${word}`;

const describeFrameMotion = ({ columnStep, rowStep }: FrameMotion): string => {
  const across = columnStep > 0 ? "right" : "left";
  const upDown = rowStep > 0 ? "down" : "up";
  if (columnStep === 0 && rowStep === 0) {
    return "Stays still";
  }
  if (rowStep === 0) {
    return describeSteps(Math.abs(columnStep), across);
  }
  if (columnStep === 0) {
    return describeSteps(Math.abs(rowStep), upDown);
  }
  return `${String(Math.abs(columnStep))} ${across} and ${String(Math.abs(rowStep))} ${upDown}`;
};

const directionNames = ["Right", "Left", "Down", "Up"] as const;

const findMotionDirectionName = ({
  columnStep,
  rowStep,
}: FrameMotion): string => {
  if (columnStep > 0) {
    return "Right";
  }
  if (columnStep < 0) {
    return "Left";
  }
  return rowStep > 0 ? "Down" : "Up";
};

const listMotionDistractors = (
  motion: FrameMotion,
  random: () => number,
): string[] => {
  const answer = describeFrameMotion(motion);
  const opposite = describeFrameMotion({
    columnStep: -motion.columnStep,
    rowStep: -motion.rowStep,
  });
  const everyMotion = [-2, -1, 0, 1, 2].flatMap((columnStep) =>
    [-1, 0, 1].map((rowStep) => describeFrameMotion({ columnStep, rowStep })),
  );
  const others = shuffleValues(
    everyMotion.filter(
      (description) => description !== answer && description !== opposite,
    ),
    random,
  );
  return [opposite, ...others.slice(0, 3)];
};

const oppositeDirectionNames: Record<string, string> = {
  Right: "Left",
  Left: "Right",
  Down: "Up",
  Up: "Down",
};

const describeBallTrack = (
  spots: readonly GridCell[],
  { columnStep }: FrameMotion,
): string => {
  const isAcross = columnStep !== 0;
  const places = spots
    .slice(0, 3)
    .map(({ column, row }) => String((isAcross ? column : row) + 1))
    .join(", then ");
  return isAcross
    ? `Count the squares from the left edge. The left side of the ball is in square ${places}.`
    : `Count the squares from the top edge. The top of the ball is in square ${places}.`;
};

const explainOtherMotions = ([
  opposite,
  ...others
]: readonly string[]): string =>
  `"${opposite}" would send the ball back the way it came. ${quoteWords(others)} would suddenly change its speed or its direction, so the animation would look jumpy.`;

const buildFrameByFrameQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const motion = pickOne(frameMotions[difficulty], random);
  const size = frameBallSizes[difficulty];
  const colour = pickOne(frameBallColours, random);
  const start = {
    column: pickWholeNumber(0, frameColumns - size, random),
    row: pickWholeNumber(0, frameRows - size, random),
  };
  const spots = Array.from({ length: frameCount }, (_, index) => ({
    column: start.column + index * motion.columnStep,
    row: start.row + index * motion.rowStep,
  }));
  if (!spots.every((spot) => isBallInsideFrame(spot, size))) {
    return undefined;
  }
  const frames = spots.map((spot) => buildAnimationFrame(spot, size, colour));
  const isStraight = motion.columnStep === 0 || motion.rowStep === 0;
  const askStyles =
    difficulty === 1
      ? ["next", "direction"]
      : isStraight
        ? ["next", "order", "distance"]
        : ["next", "order"];
  const askStyle = pickOne(askStyles, random);
  if (askStyle === "direction") {
    const answer = findMotionDirectionName(motion);
    const opposite = oppositeDirectionNames[answer];
    const sideways = directionNames.filter(
      (name) => name !== answer && name !== opposite,
    );
    return {
      ask: "Which way is the ball moving?",
      scene: { kind: "pixel-grid", frames: frames.slice(0, 3) },
      answer,
      distractors: directionNames.filter((name) => name !== answer),
      hint: "Look at frame 1, then frame 2, then frame 3. Where does the ball go?",
      whyRight: `${describeBallTrack(spots, motion)} It gets further ${answer.toLowerCase()} in every frame.`,
      whyNot: `${opposite} is the opposite way, as if you played the frames backwards. ${listWords(sideways)} do not fit, because the ball stays in the same ${motion.columnStep === 0 ? "column" : "row"} all the time.`,
    };
  }
  if (askStyle === "distance") {
    const distance = Math.abs(motion.columnStep + motion.rowStep);
    return {
      ask: "How many squares does the ball move each frame?",
      scene: { kind: "pixel-grid", frames: frames.slice(0, 3) },
      answer: String(distance),
      distractors: buildNumberDistractors(distance, 0),
      hint: "Count the squares between the ball in frame 1 and frame 2.",
      whyRight: `${describeBallTrack(spots, motion)} That is a change of ${String(distance)} each time.`,
      whyNot:
        "The other numbers come from a counting mix-up. It is easy to count the square the ball starts in, or the squares the ball covers. Only count how far one side of the ball moves.",
    };
  }
  if (askStyle === "order") {
    const order = buildDisplacedOrder(frameCount, random);
    if (order === undefined) {
      return undefined;
    }
    const [wrongSpot] = findFixableSpots(order);
    const frameNames = order.map((_, index) => `Frame ${String(index + 1)}`);
    const otherFrames = frameNames.filter((_, index) => index !== wrongSpot);
    return {
      ask: "One frame is in the wrong place. Which one?",
      scene: {
        kind: "pixel-grid",
        frames: order.map((position) => frames[position]),
      },
      answer: frameNames[wrongSpot],
      distractors: otherFrames,
      hint: "The ball should move the same small amount each frame. Which frame jumps?",
      whyRight: `In a smooth animation the ball makes the same small move every frame. ${frameNames[wrongSpot]} breaks the pattern. It should be number ${String(order[wrongSpot] + 1)} in the line.`,
      whyNot: `Imagine taking ${frameNames[wrongSpot]} out. ${listWords(otherFrames)} already show the ball moving along in the right order, so they do not need to swap places.`,
    };
  }
  const otherMotions = listMotionDistractors(motion, random);
  return {
    ask: "How will the ball move in the next frame?",
    scene: {
      kind: "pixel-grid",
      frames: [...frames.slice(0, 3), buildQuestionFrame()],
    },
    answer: describeFrameMotion(motion),
    distractors: otherMotions,
    hint: "Smooth animations make the same small change every frame.",
    whyRight: `Compare frame 1 with frame 2, then frame 2 with frame 3. The ball moves ${describeFrameMotion(motion)} both times. A smooth animation keeps making the same small change.`,
    whyNot: explainOtherMotions(otherMotions),
  };
};

const frameByFrame = defineComputingGame({
  gameType: "frame-by-frame",
  title: "Frame by Frame",
  skillId: "computing.stop-frame-animation",
  instruction: "Look at the frames. How does the ball move?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildFrameByFrameQuestion(difficulty, random)),
  },
});

type SoundStep =
  { kind: "sound"; name: string } | { kind: "wait"; seconds: number };

const soundNames = ["Drum", "Bell", "Clap", "Guitar", "Whistle", "Piano"];
const ordinalWords = ["first", "second", "third", "fourth", "fifth", "sixth"];

const describeSeconds = (seconds: number): string =>
  `${String(seconds)} ${seconds === 1 ? "second" : "seconds"}`;

const buildSoundBlock = (step: SoundStep, depth: number): CodeBlock =>
  step.kind === "sound"
    ? { text: `Play ${step.name.toLowerCase()}`, category: "sound", depth }
    : {
        text: `Wait ${describeSeconds(step.seconds)}`,
        category: "control",
        depth,
      };

const pickWaitStep = (random: () => number): SoundStep => ({
  kind: "wait",
  seconds: pickWholeNumber(1, 3, random),
});

interface SoundProgram {
  blocks: CodeBlock[];
  steps: SoundStep[];
}

const buildPlainSoundProgram = (
  soundCount: number,
  waitCount: number,
  random: () => number,
): SoundProgram => {
  const sounds = shuffleValues(soundNames, random)
    .slice(0, soundCount)
    .map((name): SoundStep => ({ kind: "sound", name }));
  const steps = [...sounds];
  for (let waitIndex = 0; waitIndex < waitCount; waitIndex++) {
    const spot = pickWholeNumber(1, steps.length - 1, random);
    steps.splice(spot, 0, pickWaitStep(random));
  }
  return {
    blocks: [
      { text: "When flag clicked", category: "event" },
      ...steps.map((step) => buildSoundBlock(step, 0)),
    ],
    steps,
  };
};

const buildRepeatSoundProgram = (random: () => number): SoundProgram => {
  const [before, inside, after] = shuffleValues(soundNames, random)
    .slice(0, 3)
    .map((name): SoundStep => ({ kind: "sound", name }));
  const wait = pickWaitStep(random);
  const repeatCount = pickWholeNumber(2, 3, random);
  const loop = Array.from({ length: repeatCount }, () => [inside, wait]).flat();
  return {
    blocks: [
      { text: "When flag clicked", category: "event" },
      buildSoundBlock(before, 0),
      { text: `Repeat ${String(repeatCount)}`, category: "control" },
      buildSoundBlock(inside, 1),
      buildSoundBlock(wait, 1),
      buildSoundBlock(after, 0),
    ],
    steps: [before, ...loop, after],
  };
};

const buildSoundProgram = (
  difficulty: ComputingDifficulty,
  random: () => number,
): SoundProgram => {
  if (difficulty === 1) {
    return buildPlainSoundProgram(3, pickWholeNumber(0, 1, random), random);
  }
  if (difficulty === 2) {
    return buildPlainSoundProgram(pickWholeNumber(3, 4, random), 2, random);
  }
  return random() < 0.7
    ? buildRepeatSoundProgram(random)
    : buildPlainSoundProgram(4, 2, random);
};

const listPlayedSounds = (steps: readonly SoundStep[]): string[] =>
  steps.flatMap((step) => (step.kind === "sound" ? [step.name] : []));

const addUpWaiting = (steps: readonly SoundStep[]): number =>
  steps.reduce(
    (total, step) => (step.kind === "wait" ? total + step.seconds : total),
    0,
  );

const explainSoundCount = (played: readonly string[]): string => {
  const names = [...new Set(played)];
  const counts = names.map(
    (name) => played.filter((other) => other === name).length,
  );
  if (counts.every((count) => count === 1)) {
    return `Count the blocks that say Play. They are for ${listWords(names)}, and each one plays once. That makes ${String(played.length)}.`;
  }
  const parts = names.map(
    (name, index) =>
      `${name} plays ${counts[index] === 1 ? "once" : `${String(counts[index])} times`}`,
  );
  return `${listWords(parts)}, because a repeat runs the blocks inside it again. ${counts.map(String).join(" + ")} = ${String(played.length)}.`;
};

const listWaits = (steps: readonly SoundStep[]): number[] =>
  steps.flatMap((step) => (step.kind === "wait" ? [step.seconds] : []));

const explainOtherSounds = (
  others: readonly string[],
  played: readonly string[],
): string => {
  const early = others.filter((name) => played.includes(name));
  const absent = others.filter((name) => !played.includes(name));
  return [
    `${listWords(early)} ${early.length === 1 ? "plays" : "play"} at a different point in the program.`,
    ...(absent.length === 0
      ? []
      : [
          `${listWords(absent)} ${absent.length === 1 ? "is" : "are"} not in this program, so you would not hear ${absent.length === 1 ? "it" : "them"} at all.`,
        ]),
  ].join(" ");
};

const buildSoundSequencerQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const { blocks, steps } = buildSoundProgram(difficulty, random);
  const scene = { kind: "code-stack" as const, blocks };
  const played = listPlayedSounds(steps);
  const totalWait = addUpWaiting(steps);
  const hasRepeat = blocks.some(({ text }) => text.startsWith("Repeat"));
  const askStyles = [
    "order",
    "last",
    ...(difficulty === 1 ? [] : ["count"]),
    ...(totalWait > 0 && difficulty > 1 ? ["wait"] : []),
  ];
  const askStyle = pickOne(askStyles, random);
  if (askStyle === "count") {
    return {
      ask: "How many sounds play altogether?",
      scene,
      answer: String(played.length),
      distractors: buildNumberDistractors(played.length, 1),
      hint: "Count the sound blocks. Sounds inside a repeat play more than once.",
      whyRight: explainSoundCount(played),
      whyNot: hasRepeat
        ? "The other numbers come from a counting mix-up. A sound inside the repeat counts every time round, not just once. Wait blocks are quiet, so they do not count."
        : "The other numbers come from missing a sound or counting blocks that are quiet. The event block and the wait blocks do not play anything.",
    };
  }
  if (askStyle === "wait") {
    return {
      ask: "How long does the program wait altogether?",
      scene,
      answer: describeSeconds(totalWait),
      distractors: buildNumberDistractors(totalWait, 1)
        .map(Number)
        .map(describeSeconds),
      hint: "Add up every wait. A wait inside a repeat happens each time round.",
      whyRight: `${hasRepeat ? "The wait is inside the repeat, so it happens every time round." : "Find every block that says Wait and add the seconds."} ${listWaits(steps).map(String).join(" + ")} = ${String(totalWait)}, so that is ${describeSeconds(totalWait)} of waiting.`,
      whyNot: hasRepeat
        ? "The other times do not match the waits. It is easy to count the wait only once, or to add the number on the repeat block instead of using it to count the turns."
        : "The other times do not match the waits. It is easy to miss a wait block or slip up when adding. Sound blocks do not count as waiting.",
    };
  }
  const position =
    askStyle === "last"
      ? played.length - 1
      : pickWholeNumber(0, Math.min(played.length, 4) - 1, random);
  const answer = played[position];
  const inProgram = played.filter((name) => name !== answer);
  const notInProgram = soundNames.filter(
    (name) => name !== answer && !inProgram.includes(name),
  );
  const distractors = [...new Set([...inProgram, ...notInProgram])].slice(0, 4);
  return {
    ask:
      askStyle === "last"
        ? "Which sound plays last?"
        : `Which sound plays ${ordinalWords[position]}?`,
    scene,
    answer,
    distractors,
    hint: "Start at the top and say each sound in order. Waits do not make a sound.",
    whyRight: `Blocks run from top to bottom${hasRepeat ? ", and a repeat plays its sound again" : ""}. The sounds play in this order: ${played.join(", ")}. ${
      askStyle === "last"
        ? `Nothing plays after ${answer}.`
        : position === 0
          ? `Nothing plays before ${answer}.`
          : `Count along to number ${String(position + 1)}.`
    }`,
    whyNot: explainOtherSounds(distractors, played),
  };
};

const soundSequencer = defineComputingGame({
  gameType: "sound-sequencer",
  title: "Sound Sequencer",
  skillId: "computing.sequence-sounds",
  instruction: "Read the sound program from the top.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildSoundSequencerQuestion(difficulty, random),
      ),
  },
});

const animalTree = {
  question: "Does it have feathers?",
  yes: {
    question: "Can it fly?",
    yes: { leaf: "Eagle" },
    no: { leaf: "Penguin" },
  },
  no: {
    question: "Does it live in water?",
    yes: { leaf: "Shark" },
    no: { leaf: "Lion" },
  },
};

const fruitTree = {
  question: "Is it yellow?",
  yes: {
    question: "Is it long and curved?",
    yes: { leaf: "Banana" },
    no: { leaf: "Lemon" },
  },
  no: {
    question: "Does it grow in bunches?",
    yes: { leaf: "Grapes" },
    no: { leaf: "Apple" },
  },
};

const shapeTree = {
  question: "Does it have corners?",
  yes: {
    question: "Does it have 3 sides?",
    yes: { leaf: "Triangle" },
    no: { leaf: "Square" },
  },
  no: {
    question: "Is it 3D?",
    yes: { leaf: "Sphere" },
    no: { leaf: "Circle" },
  },
};

const minibeastTree = {
  question: "Does it have 6 legs?",
  yes: {
    question: "Can it fly?",
    yes: { leaf: "Bee" },
    no: { leaf: "Ant" },
  },
  no: {
    question: "Does it have 8 legs?",
    yes: { leaf: "Spider" },
    no: { leaf: "Snail" },
  },
};

const branchExplorer = defineComputingGame({
  gameType: "branch-explorer",
  title: "Branch Explorer",
  skillId: "computing.branching-databases",
  instruction: "Follow the yes and no branches.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which animal has feathers but cannot fly?",
        scene: { kind: "branch-tree", root: animalTree },
        answer: "Penguin",
        distractors: ["Eagle", "Shark", "Lion"],
        hint: "Go yes at the first question, then no at the next one.",
        whyRight:
          "The first question is about feathers, so go yes. The next asks if it can fly, so go no. That branch ends at the penguin.",
        whyNot:
          "The eagle has feathers but it can fly. The shark and the lion have no feathers, so they are on the other side of the tree.",
      },
      {
        ask: "Answer no, then yes. Which animal do you reach?",
        scene: { kind: "branch-tree", root: animalTree },
        answer: "Shark",
        distractors: ["Eagle", "Penguin", "Lion"],
        hint: "Start at the top. Follow the no branch first.",
        whyRight:
          "No to feathers takes you to the water question. Yes to living in water takes you to the shark.",
        whyNot:
          "Yes then yes reaches the eagle, and yes then no reaches the penguin. No then no reaches the lion.",
      },
      {
        ask: "Which question would split the shark from the lion?",
        scene: {
          kind: "branch-tree",
          root: {
            question: "Does it have feathers?",
            yes: {
              question: "Can it fly?",
              yes: { leaf: "Eagle" },
              no: { leaf: "Penguin" },
            },
            no: { question: "?", yes: { leaf: "Shark" }, no: { leaf: "Lion" } },
          },
        },
        answer: "Does it live in water?",
        distractors: [
          "Does it have feathers?",
          "Is it an animal?",
          "Does it have eyes?",
          "Is it alive?",
        ],
        hint: "The question needs a yes for one animal and a no for the other.",
        whyRight:
          "A shark lives in water, so it goes yes. A lion lives on land, so it goes no. The question sends them down different branches.",
        whyNot:
          "Neither animal has feathers, so that gets two no answers. Both are animals, both have eyes and both are alive, so those get two yes answers. They would stay together.",
      },
      {
        ask: "Which is a good yes or no question for a branching database?",
        scene: { kind: "branch-tree", root: animalTree },
        answer: "Does it have four legs?",
        distractors: [
          "What colour is it?",
          "Is it nice?",
          "How big is it?",
          "Where does it live?",
        ],
        hint: "A good question can only be answered yes or no, and everyone agrees.",
        whyRight:
          "This can only be answered yes or no, and you can check it by counting. A branching database needs questions like that.",
        whyNot:
          "Asking what colour, how big or where it lives can have many answers, not just yes or no. People may not agree about whether an animal is nice.",
      },
      {
        ask: "Which fruit is yellow but not long and curved?",
        scene: { kind: "branch-tree", root: fruitTree },
        answer: "Lemon",
        distractors: ["Banana", "Grapes", "Apple"],
        hint: "Go yes at the top, then no.",
        whyRight:
          "It is yellow, so go yes. It is not long and curved, so go no. That branch ends at the lemon.",
        whyNot:
          "A banana is yellow, but it is long and curved. Grapes and Apple are on the no side of the yellow question in this tree.",
      },
      {
        ask: "How many questions do you answer to reach Grapes?",
        scene: {
          kind: "branch-tree",
          root: fruitTree,
          highlightLeaf: "Grapes",
        },
        answer: "2",
        distractors: ["1", "3", "4"],
        hint: "Count the question boxes on the path from the top to Grapes.",
        whyRight:
          "First you answer Is it yellow? with no. Then you answer Does it grow in bunches? with yes. That is 2 questions.",
        whyNot:
          "1 stops before the end of the branch. 3 or 4 counts questions that are not on the way to Grapes, or counts Grapes as a question.",
      },
      {
        ask: "A shape with corners and 4 equal sides goes down this tree. Where does it end up?",
        scene: { kind: "branch-tree", root: shapeTree },
        answer: "Square",
        distractors: ["Triangle", "Sphere", "Circle"],
        hint: "This shape has corners and 4 sides. Answer each question for it.",
        whyRight:
          "It has corners, so go yes. It has 4 sides, not 3, so go no. That branch ends at the square.",
        whyNot:
          "A triangle has only 3 sides. A sphere and a circle have no corners, so they are on the other side of the tree.",
      },
      {
        ask: "A football goes down this tree. Where does it end up?",
        scene: { kind: "branch-tree", root: shapeTree },
        answer: "Sphere",
        distractors: ["Triangle", "Square", "Circle"],
        hint: "A football has no corners, and you can hold it in your hands.",
        whyRight:
          "A football has no corners, so go no. It is 3D, which means solid and not flat, so go yes. That leads to the sphere.",
        whyNot:
          "Triangles and squares have corners. A circle is round too, but it is flat like a drawing, so you could not kick it.",
      },
      {
        ask: "A minibeast has 6 legs and can fly. Where does it end up?",
        scene: { kind: "branch-tree", root: minibeastTree },
        answer: "Bee",
        distractors: ["Ant", "Spider", "Snail"],
        hint: "Answer the first question, then the next one, for this minibeast.",
        whyRight:
          "It has 6 legs, so go yes. It can fly, so go yes again. That leads to the bee.",
        whyNot:
          "The ant is at the end of the branch for 6 legs but no flying. The spider has 8 legs. The snail has no legs at all.",
      },
      {
        ask: "Which question would split the cat from the fish?",
        scene: {
          kind: "branch-tree",
          root: { question: "?", yes: { leaf: "Cat" }, no: { leaf: "Fish" } },
        },
        answer: "Does it have fur?",
        distractors: [
          "Is it an animal?",
          "Is it alive?",
          "Does it have eyes?",
          "Is it cute?",
        ],
        hint: "The cat must answer yes and the fish must answer no.",
        whyRight:
          "A cat has fur, so it goes yes. A fish has scales and no fur, so it goes no. That puts them on different branches.",
        whyNot:
          "Both are animals, both are alive and both have eyes, so both would go yes. Is it cute? depends on who you ask, so it does not sort them fairly.",
      },
      {
        ask: "Which question is asked first in this tree?",
        scene: { kind: "branch-tree", root: minibeastTree },
        answer: "Does it have 6 legs?",
        distractors: ["Can it fly?", "Does it have 8 legs?", "Is it a bee?"],
        hint: "The first question is at the very top of the tree.",
        whyRight:
          "You start at the top of the tree and work down. The top box asks about 6 legs, so everyone answers that one first.",
        whyNot:
          "Can it fly? and Does it have 8 legs? are lower down, so they come second. Is it a bee? is not in this tree at all.",
      },
      {
        ask: "Why is this a poor question for a branching database?",
        scene: {
          kind: "branch-tree",
          root: {
            question: "Is it pretty?",
            yes: { leaf: "Rose" },
            no: { leaf: "Cactus" },
          },
        },
        answer: "People may not agree",
        distractors: [
          "It is too short",
          "It has no question mark",
          "It is about plants",
        ],
        hint: "Would everyone give the same answer?",
        whyRight:
          "What is pretty is an opinion, which means what one person thinks. A good question has the same answer for everybody.",
        whyNot:
          "Short questions can work very well. It does have a question mark. Plants can be sorted with a branching database just like animals.",
      },
    ],
  },
});

const pageDesigner = defineComputingGame({
  gameType: "page-designer",
  title: "Page Designer",
  skillId: "computing.desktop-publishing",
  instruction: "Choose the best way to design the page.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which part of this poster is the heading?",
        scene: {
          kind: "tablet-screen",
          title: "Poster",
          screen: {
            app: "poster",
            lines: [
              "SCHOOL FAIR",
              "[picture]",
              "Saturday at 10am",
              "Cakes and games",
            ],
          },
        },
        answer: "SCHOOL FAIR",
        distractors: ["[picture]", "Saturday at 10am", "Cakes and games"],
        hint: "A heading is big and comes first. It tells you what the page is about.",
        whyRight:
          "A heading is the title of the page. SCHOOL FAIR is at the top in capitals, and it tells you what the poster is about.",
        whyNot:
          "The [picture] box is a space for an image. Saturday at 10am says when it is. Cakes and games tells you what will be there.",
      },
      {
        ask: "What is the box marked [picture] for?",
        scene: {
          kind: "tablet-screen",
          title: "Poster",
          screen: {
            app: "poster",
            lines: [
              "LOST CAT",
              "[picture]",
              "Black with white paws",
              "Call Room 5",
            ],
          },
        },
        answer: "Holding an image",
        distractors: [
          "Typing the heading",
          "Saving the poster",
          "Printing it out",
        ],
        hint: "It is a space kept ready for something you can see.",
        whyRight:
          "The box saves a space on the page for an image. On this poster a photo would help people spot the cat.",
        whyNot:
          "The heading is typed at the top, where it says LOST CAT. Saving and printing are done with buttons, not with a box on the page.",
      },
      {
        ask: "A page that is taller than it is wide is called…",
        scene: {
          kind: "tablet-screen",
          title: "Page setup",
          screen: {
            app: "document",
            lines: ["Page shape:", "Portrait or landscape?"],
          },
        },
        answer: "Portrait",
        distractors: ["Landscape", "Template", "Heading"],
        hint: "Think of a painting of a person standing up.",
        whyRight:
          "Portrait pages stand up tall. The name comes from pictures of people, which are often tall and thin.",
        whyNot:
          "Landscape pages are wider than they are tall. A template is a ready-made layout. A heading is the title of a page.",
      },
      {
        ask: "A page that is wider than it is tall is called…",
        scene: {
          kind: "tablet-screen",
          title: "Page setup",
          screen: {
            app: "document",
            lines: ["Page shape:", "Portrait or landscape?"],
          },
        },
        answer: "Landscape",
        distractors: ["Portrait", "Text box", "Font"],
        hint: "Think of a wide picture of hills and fields.",
        whyRight:
          "Landscape pages are wide. The name comes from pictures of hills and fields, which need lots of room across.",
        whyNot:
          "Portrait pages are taller than they are wide. A text box is a space for words. A font is the style of the letters.",
      },
      {
        ask: "Which font choice is easiest to read on a poster?",
        scene: {
          kind: "tablet-screen",
          title: "Fonts",
          screen: {
            app: "document",
            lines: ["Pick a font for", "your poster"],
          },
        },
        answer: "Clear and large",
        distractors: [
          "Tiny and swirly",
          "Pale yellow on white",
          "A different font each line",
        ],
        hint: "Think about someone reading it from across the room.",
        whyRight:
          "People often read a poster from far away. Big, plain letters are easy to see from there.",
        whyNot:
          "Tiny, swirly letters are hard to make out. Pale yellow hardly shows on white. A different font on each line makes the page look messy.",
      },
      {
        ask: "What is a template?",
        scene: {
          kind: "tablet-screen",
          title: "Templates",
          screen: {
            app: "document",
            lines: ["Birthday card", "Party invite", "Class newsletter"],
          },
        },
        answer: "A ready-made page layout",
        distractors: [
          "A kind of picture",
          "A spelling checker",
          "A printer setting",
        ],
        hint: "It gives you a page with the spaces already set out.",
        whyRight:
          "A template has the spaces for headings, text and pictures already set out. You just add your own words and images.",
        whyNot:
          "A picture is something you put on the page. A spelling checker looks for mistakes. A printer setting changes how the page prints.",
      },
      {
        ask: "What do you put in a text box?",
        scene: {
          kind: "tablet-screen",
          title: "Newsletter",
          screen: {
            app: "document",
            lines: ["CLASS NEWS", "[text box]", "[picture]"],
          },
        },
        answer: "Words",
        distractors: ["Sounds", "Videos", "Photos only"],
        hint: "The name gives you a clue.",
        whyRight:
          "Text is another name for words. A text box is a space on the page where you type them.",
        whyNot:
          "A page cannot play sounds or videos when it is printed. Photos go in a picture box instead.",
      },
      {
        ask: "Desktop publishing mixes which two things on a page?",
        scene: {
          kind: "tablet-screen",
          title: "Leaflet",
          screen: {
            app: "poster",
            lines: ["VISIT THE ZOO", "[picture]", "Open every day"],
          },
        },
        answer: "Text and images",
        distractors: [
          "Sounds and music",
          "Numbers and sums",
          "Games and videos",
        ],
        hint: "Look at what is on the leaflet.",
        whyRight:
          "Desktop publishing means designing pages on a computer. This leaflet has words to read and a space for a picture, working together.",
        whyNot:
          "Printed pages cannot play sounds, music, games or videos. Numbers and sums belong in a program like a spreadsheet.",
      },
      {
        ask: "Which is the best heading for this poster?",
        scene: {
          kind: "tablet-screen",
          title: "Poster",
          screen: {
            app: "poster",
            lines: ["?", "[picture]", "Bake sale in the hall", "Friday at 3pm"],
          },
        },
        answer: "BAKE SALE",
        distractors: ["Hello everyone", "Please read this", "Things on Friday"],
        hint: "A good heading is short and says what the poster is about.",
        whyRight:
          "It is short, and it tells people straight away what the poster is about. The details about where and when go underneath.",
        whyNot:
          "Hello everyone and Please read this do not say what is happening. Things on Friday gives a clue about the day, but not about the cakes.",
      },
      {
        ask: "What would make this poster harder to read?",
        scene: {
          kind: "tablet-screen",
          title: "Poster",
          screen: {
            app: "poster",
            lines: ["SPORTS DAY", "[picture]", "Monday on the field"],
          },
        },
        answer: "Using lots of fonts",
        distractors: ["A clear heading", "Large text", "One helpful picture"],
        hint: "Which choice would make the page look messy?",
        whyRight:
          "A font is a style of letters. If each part uses a different one, the page looks messy and your eyes have to work harder.",
        whyNot:
          "A clear heading shows what the poster is about. Large text can be read from far away. One helpful picture shows the topic quickly.",
      },
      {
        ask: "Why use a template for a class newsletter?",
        scene: {
          kind: "tablet-screen",
          title: "Templates",
          screen: {
            app: "document",
            lines: ["CLASS NEWS", "[text box]", "[picture]", "[text box]"],
          },
        },
        answer: "It saves time",
        distractors: [
          "It adds sounds",
          "It checks spelling",
          "It prints faster",
        ],
        hint: "The layout is already done for you.",
        whyRight:
          "The spaces for words and pictures are already in place. You can start writing the news instead of planning the page each time.",
        whyNot:
          "A template only sets out the page. It does not add sounds, check spelling or change how fast the printer works.",
      },
      {
        ask: "Where should the heading go on a poster?",
        scene: {
          kind: "tablet-screen",
          title: "Poster",
          screen: {
            app: "poster",
            lines: ["[picture]", "Join our choir!", "Tuesdays at lunch"],
          },
        },
        answer: "At the top, nice and big",
        distractors: [
          "At the bottom, very small",
          "Hidden behind the picture",
          "Sideways in a corner",
        ],
        hint: "People read the heading first.",
        whyRight:
          "We read from the top of a page downwards. A big heading there tells people what the poster is about before anything else.",
        whyNot:
          "Small letters at the bottom are easy to miss. Behind the picture, nobody can see it. Sideways in a corner is hard to read.",
      },
    ],
  },
});

interface EventChoice {
  block: string;
  phrase: string;
}

interface ActionChoice {
  block: string;
  phrase: string;
  category: CodeCategory;
}

const eventChoices: readonly EventChoice[] = [
  { block: "When green flag clicked", phrase: "the green flag is clicked" },
  { block: "When space key pressed", phrase: "the space key is pressed" },
  { block: "When sprite clicked", phrase: "the sprite is clicked" },
  { block: "When up arrow pressed", phrase: "the up arrow is pressed" },
  { block: "When A key pressed", phrase: "the A key is pressed" },
];

const actionChoices: readonly ActionChoice[] = [
  { block: "Jump", phrase: "jump", category: "motion" },
  { block: "Say Hello!", phrase: "say Hello!", category: "looks" },
  { block: "Play pop sound", phrase: "play a pop sound", category: "sound" },
  { block: "Change colour", phrase: "change colour", category: "looks" },
  { block: "Move 10 steps", phrase: "move 10 steps", category: "motion" },
  { block: "Spin around", phrase: "spin around", category: "motion" },
  { block: "Hide", phrase: "hide", category: "looks" },
  { block: "Grow bigger", phrase: "grow bigger", category: "looks" },
];

interface EventScript {
  event: EventChoice;
  actions: ActionChoice[];
}

const eventScriptSizes: Record<ComputingDifficulty, readonly number[]> = {
  1: [1, 1],
  2: [1, 1, 1],
  3: [2, 1, 1],
};

const buildEventScripts = (
  difficulty: ComputingDifficulty,
  random: () => number,
): EventScript[] => {
  const sizes = eventScriptSizes[difficulty];
  const events = shuffleValues(eventChoices, random);
  const actions = shuffleValues(actionChoices, random);
  let actionsUsed = 0;
  return sizes.map((size, index) => {
    const scriptActions = actions.slice(actionsUsed, actionsUsed + size);
    actionsUsed += size;
    return { event: events[index], actions: scriptActions };
  });
};

const buildEventBlocks = (scripts: readonly EventScript[]): CodeBlock[] =>
  scripts.flatMap(({ event, actions }) => [
    { text: event.block, category: "event" },
    ...actions.map(({ block, category }) => ({ text: block, category })),
  ]);

const explainOtherChoices = (
  others: readonly string[],
  shown: readonly string[],
  describeShown: string,
): string => {
  const inProgram = others.filter((block) => shown.includes(block));
  const absent = others.filter((block) => !shown.includes(block));
  return [
    ...(inProgram.length === 0
      ? []
      : [`${quoteWords(inProgram)} ${describeShown}.`]),
    ...(absent.length === 0
      ? []
      : [
          `${quoteWords(absent)} ${absent.length === 1 ? "is" : "are"} not in this program.`,
        ]),
  ].join(" ");
};

const explainOtherActions = (
  others: readonly string[],
  sameScript: readonly string[],
  otherScripts: readonly string[],
  position: number,
): string => {
  const sameEvent = others.filter((block) => sameScript.includes(block));
  const rest = others.filter((block) => !sameScript.includes(block));
  const otherActions = explainOtherChoices(
    rest,
    otherScripts,
    rest.filter((block) => otherScripts.includes(block)).length === 1
      ? "is started by a different event"
      : "are started by different events",
  );
  return sameEvent.length === 0
    ? otherActions
    : `${quoteWords(sameEvent)} runs ${position === 0 ? "after that" : "before that"}. ${otherActions}`;
};

const buildEventExplorerQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const scripts = buildEventScripts(difficulty, random);
  const scene = {
    kind: "code-stack" as const,
    blocks: buildEventBlocks(scripts),
  };
  const script = pickOne(scripts, random);
  const askStyles = ["what", "which", ...(difficulty === 3 ? ["count"] : [])];
  const askStyle = pickOne(askStyles, random);
  if (askStyle === "which") {
    const action = pickOne(script.actions, random);
    const otherEvents = eventChoices
      .map(({ block }) => block)
      .filter((block) => block !== script.event.block);
    return {
      ask: `Which event makes the sprite ${action.phrase}?`,
      scene,
      answer: script.event.block,
      distractors: otherEvents,
      hint: "Find the action, then look up to the event block above it.",
      whyRight: `An event is something that starts a set of blocks. "${action.block}" is below "${script.event.block}", so that event sets it off.`,
      whyNot: explainOtherChoices(
        otherEvents,
        scripts.map(({ event }) => event.block),
        "can only start the blocks below it",
      ),
    };
  }
  if (askStyle === "count") {
    const count = script.actions.length;
    return {
      ask: `How many actions happen when ${script.event.phrase}?`,
      scene,
      answer: String(count),
      distractors: buildNumberDistractors(count, 0),
      hint: "Count the blocks under that event, stopping at the next event block.",
      whyRight: `Look below "${script.event.block}" and stop at the next event or the end. You find ${quoteWords(script.actions.map(({ block }) => block))}, so count ${String(count)}.`,
      whyNot:
        "The other numbers do not match. It is easy to count the event block itself, but it only starts things off. Blocks under another event belong to that event.",
    };
  }
  const position = pickWholeNumber(0, script.actions.length - 1, random);
  const answer = script.actions[position].block;
  const others = actionChoices
    .map(({ block }) => block)
    .filter((block) => block !== answer);
  const sameScript = script.actions
    .map(({ block }) => block)
    .filter((block) => block !== answer);
  const shown = scripts
    .flatMap(({ actions }) => actions.map(({ block }) => block))
    .filter((block) => block !== answer && !sameScript.includes(block));
  const distractors = [
    ...new Set([...sameScript, ...shown, ...shuffleValues(others, random)]),
  ].slice(0, 4);
  const ordinal = position === 0 ? "first" : "second";
  return {
    ask:
      script.actions.length === 1
        ? `What happens when ${script.event.phrase}?`
        : `What happens ${ordinal} when ${script.event.phrase}?`,
    scene,
    answer,
    distractors,
    hint: "Find that event block. The actions under it are what happen.",
    whyRight: `An event starts the blocks below it, from top to bottom. ${
      position === 0
        ? `"${answer}" is directly below "${script.event.block}".`
        : `Below "${script.event.block}", "${answer}" is the second block down.`
    }`,
    whyNot: explainOtherActions(distractors, sameScript, shown, position),
  };
};

const eventExplorer = defineComputingGame({
  gameType: "event-explorer",
  title: "Event Explorer",
  skillId: "computing.events-and-actions",
  instruction: "Which event makes each action happen?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildEventExplorerQuestion(difficulty, random),
      ),
  },
});

const breakItDown = defineComputingGame({
  gameType: "break-it-down",
  title: "Break It Down",
  skillId: "computing.decompose-a-task",
  instruction: "Break the big job into smaller parts.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Planning a party: which part is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Send invites", "Buy food", "?", "Plan games"],
          missingIndex: 2,
        },
        answer: "Decorate the room",
        distractors: ["Do maths homework", "Wash the car", "Go to bed early"],
        hint: "Which card is a job you would do to get ready for a party?",
        whyRight:
          "A party is a big task made of smaller jobs. Along with invites, food and games, the room needs to be made ready.",
        whyNot:
          "Maths homework, washing the car and going to bed early may be good things to do, but they do not help get a party ready.",
      },
      {
        ask: "Which card is NOT part of cleaning the classroom?",
        scene: {
          kind: "story-cards",
          cards: [
            "Tidy the books",
            "Wipe the tables",
            "Eat a sandwich",
            "Sweep the floor",
          ],
        },
        answer: "Eat a sandwich",
        distractors: ["Tidy the books", "Wipe the tables", "Sweep the floor"],
        hint: "Which card does not help the room get clean?",
        whyRight:
          "Each part of a task should help finish it. Eating a sandwich does not make the classroom any cleaner, and it might drop crumbs!",
        whyNot:
          "Tidying the books, wiping the tables and sweeping the floor each make the room cleaner. They are all real parts of the job.",
      },
      {
        ask: "Which card is the big task the others are part of?",
        scene: {
          kind: "story-cards",
          cards: [
            "Pack a bag",
            "Buy sun cream",
            "Go on holiday",
            "Book a hotel",
          ],
        },
        answer: "Go on holiday",
        distractors: ["Pack a bag", "Buy sun cream", "Book a hotel"],
        hint: "Which card is the whole job, not a small piece of it?",
        whyRight:
          "The holiday is the whole task. The other cards are smaller jobs you do so that the holiday can happen.",
        whyNot:
          "Packing a bag, buying sun cream and booking a hotel are each one small part of getting ready. None of them is the whole trip.",
      },
      {
        ask: "Making a computer game: which part is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Draw characters", "?", "Add sounds", "Test it works"],
          missingIndex: 1,
        },
        answer: "Write the rules",
        distractors: ["Bake a cake", "Walk the dog", "Water the plants"],
        hint: "Which card is a job you need for making a game?",
        whyRight:
          "Players need to know how the game works and how to win. Writing the rules is one of the parts of making a game.",
        whyNot:
          "Baking a cake, walking the dog and watering the plants are different tasks. They would not help build a computer game.",
      },
      {
        ask: "What does decomposing a task mean?",
        scene: {
          kind: "story-cards",
          cards: ["Big task", "Part 1", "Part 2", "Part 3"],
          highlightIndex: 0,
        },
        answer: "Breaking it into parts",
        distractors: [
          "Doing it all at once",
          "Giving up on it",
          "Making it bigger",
        ],
        hint: "Look at how the big card turns into lots of little cards.",
        whyRight:
          "To decompose means to split something up. The big task becomes smaller parts that you can do one by one.",
        whyNot:
          "Doing it all at once keeps it as one big job. Giving up means it never gets done. Making it bigger would make it harder.",
      },
      {
        ask: "Why do we break a big task into smaller parts?",
        scene: {
          kind: "story-cards",
          cards: [
            "Put on a play",
            "Learn lines",
            "Make costumes",
            "Paint a set",
          ],
          highlightIndex: 0,
        },
        answer: "Small parts are easier",
        distractors: [
          "To make it take longer",
          "So nobody can help",
          "To skip the hard bits",
        ],
        hint: "Is it easier to solve one big problem or lots of small ones?",
        whyRight:
          "A whole play is a lot to think about. Learning lines, making costumes and painting a set are each a job you can manage.",
        whyNot:
          "Smaller parts can save time and let more people help. The hard bits still need doing, but they feel easier when they are split up.",
      },
      {
        ask: "Planting a garden: which card is a smaller part of the task?",
        scene: {
          kind: "story-cards",
          cards: ["Plant a garden", "Dig the soil", "?"],
          missingIndex: 2,
          highlightIndex: 0,
        },
        answer: "Sow the seeds",
        distractors: ["Paint your nails", "Fly a kite", "Read a comic"],
        hint: "Which job would you do when making a garden?",
        whyRight:
          "To sow means to put seeds in the soil. It comes after digging and it helps make the garden, so it is part of the task.",
        whyNot:
          "Painting your nails, flying a kite and reading a comic can be fun, but none of them helps a garden grow.",
      },
      {
        ask: "Writing a story: which part is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Beginning", "?", "Ending"],
          missingIndex: 1,
        },
        answer: "Middle",
        distractors: ["Front cover", "Back cover", "Page numbers"],
        hint: "Every story has three main parts.",
        whyRight:
          "Stories have a beginning, a middle and an ending. The middle is where most of the action happens.",
        whyNot:
          "The front cover, back cover and page numbers are parts of a book. They do not tell what happens in the story.",
      },
      {
        ask: "Which card is NOT part of getting ready for sports day?",
        scene: {
          kind: "story-cards",
          cards: [
            "Mark the track",
            "Find the cones",
            "Make prizes",
            "Paint a mural",
          ],
        },
        answer: "Paint a mural",
        distractors: ["Mark the track", "Find the cones", "Make prizes"],
        hint: "Which card has nothing to do with races?",
        whyRight:
          "A mural is a big picture on a wall. It does not help anyone run a race, so it is a different task.",
        whyNot:
          "The track shows where to run, the cones mark things out and the prizes are for the winners. They all help sports day to happen.",
      },
      {
        ask: "Your team splits the job into parts. What does that let you do?",
        scene: {
          kind: "story-cards",
          cards: ["Build a model", "Ali: base", "Bea: walls", "Cal: roof"],
          highlightIndex: 0,
        },
        answer: "Share the work",
        distractors: [
          "Do it all alone",
          "Skip the hard part",
          "Finish nothing",
        ],
        hint: "Look at who is doing each part.",
        whyRight:
          "Ali does the base, Bea does the walls and Cal does the roof. Splitting the job up means everyone can work at the same time.",
        whyNot:
          "Nobody is doing it all alone, because each part has a name on it. The hard parts still get done, and together the parts make a finished model.",
      },
      {
        ask: "Making a class quiz: which part is missing?",
        scene: {
          kind: "story-cards",
          cards: ["Pick a topic", "?", "Find the answers", "Ask the class"],
          missingIndex: 1,
        },
        answer: "Write the questions",
        distractors: ["Tidy the cupboard", "Feed the fish", "Go out to play"],
        hint: "What do you need before you can find the answers?",
        whyRight:
          "A quiz is made of questions. You have to write them before you can find the answers and ask the class.",
        whyNot:
          "Tidying the cupboard, feeding the fish and going out to play are other jobs. They do not make a quiz.",
      },
      {
        ask: "Which is the best way to tackle a big job?",
        scene: {
          kind: "story-cards",
          cards: ["Make a robot", "Plan it", "Build it", "Program it"],
          highlightIndex: 0,
        },
        answer: "One small part at a time",
        distractors: [
          "All parts at once",
          "Start with the end",
          "Guess and hope",
        ],
        hint: "Look how the big card is split up.",
        whyRight:
          "Planning, building and programming are easier to do one by one. You can check each part works before you start the next.",
        whyNot:
          "Doing every part at once gets muddled. You cannot program a robot at the end before it is built. Guessing often means starting again.",
      },
    ],
  },
});

interface BugHuntAction {
  block: string;
  noun: string;
  category: CodeCategory;
}

const bugHuntActions: readonly BugHuntAction[] = [
  { block: "Jump", noun: "jump", category: "motion" },
  { block: "Hop", noun: "hop", category: "motion" },
  { block: "Spin", noun: "spin", category: "motion" },
  { block: "Clap", noun: "clap", category: "sound" },
  { block: "Beep", noun: "beep", category: "sound" },
  { block: "Wave", noun: "wave", category: "looks" },
  { block: "Nod", noun: "nod", category: "looks" },
];

const bugHuntLengths: Record<ComputingDifficulty, number> = {
  1: 3,
  2: 4,
  3: 5,
};

const bugHuntStart = "When flag clicked";

const describeTimes = (block: string, count: number): string =>
  `${block} ${String(count)} ${count === 1 ? "time" : "times"}`;

const describeGoalCount = (noun: string, count: number): string =>
  `${String(count)} ${count === 1 ? noun : `${noun}s`}`;

const buildBugHuntBlocks = (
  texts: readonly string[],
  actions: readonly BugHuntAction[],
): CodeBlock[] => [
  { text: bugHuntStart, category: "event" },
  ...texts.map((text, index) => ({ text, category: actions[index].category })),
];

const buildWrongPlaceQuestion = (
  actions: readonly BugHuntAction[],
  random: () => number,
): ComputingQuestion | undefined => {
  const order = buildDisplacedOrder(actions.length, random);
  if (order === undefined) {
    return undefined;
  }
  const [wrongSpot] = findFixableSpots(order);
  const shownActions = order.map((position) => actions[position]);
  const texts = shownActions.map(({ block }) => block);
  const goal = actions.map(({ block }) => block).join(", ");
  const otherTexts = texts.filter((_, index) => index !== wrongSpot);
  return {
    ask: `Goal: ${goal}. Which block is in the wrong place?`,
    scene: {
      kind: "code-stack",
      blocks: buildBugHuntBlocks(texts, shownActions),
      gadget: { kind: "robot" },
    },
    answer: texts[wrongSpot],
    distractors: [...otherTexts, bugHuntStart],
    hint: "Read the goal and the blocks side by side. Which one has moved?",
    whyRight: `In the goal, "${texts[wrongSpot]}" comes ${ordinalWords[order[wrongSpot]]}. In the program it comes ${ordinalWords[wrongSpot]} after the start block. Move that one block and the program matches the goal.`,
    whyNot: `${quoteWords(otherTexts)} are already in the right order, once "${texts[wrongSpot]}" is out of the way. "${bugHuntStart}" belongs at the top, because it starts the program.`,
  };
};

const buildWrongNumberQuestion = (
  actions: readonly BugHuntAction[],
  random: () => number,
): ComputingQuestion => {
  const counts = actions.map(() => pickWholeNumber(1, 4, random));
  const bugSpot = pickWholeNumber(0, actions.length - 1, random);
  const wrongCount = pickOne(
    [1, 2, 3, 4, 5].filter((count) => count !== counts[bugSpot]),
    random,
  );
  const shownCounts = counts.with(bugSpot, wrongCount);
  const texts = actions.map(({ block }, index) =>
    describeTimes(block, shownCounts[index]),
  );
  const goal = actions
    .map(({ noun }, index) => describeGoalCount(noun, counts[index]))
    .join(", ");
  const otherTexts = texts.filter((_, index) => index !== bugSpot);
  return {
    ask: `Goal: ${goal}. Which block has the wrong number?`,
    scene: {
      kind: "code-stack",
      blocks: buildBugHuntBlocks(texts, actions),
      gadget: { kind: "robot" },
    },
    answer: texts[bugSpot],
    distractors: [...otherTexts, bugHuntStart],
    hint: "Check each number against the goal, one block at a time.",
    whyRight: `The goal asks for ${describeGoalCount(actions[bugSpot].noun, counts[bugSpot])}, but this block has the number ${String(wrongCount)}. Change ${String(wrongCount)} to ${String(counts[bugSpot])} and the bug is fixed.`,
    whyNot: `${quoteWords(otherTexts)} match the numbers in the goal. "${bugHuntStart}" only starts the program, so it has no number to check.`,
  };
};

const buildCodeBugHuntQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const actions = shuffleValues(bugHuntActions, random).slice(
    0,
    bugHuntLengths[difficulty],
  );
  return random() < 0.5
    ? buildWrongPlaceQuestion(actions, random)
    : buildWrongNumberQuestion(actions, random);
};

const codeBugHunt = defineComputingGame({
  gameType: "code-bug-hunt",
  title: "Code Bug Hunt",
  skillId: "computing.debug-a-sequence",
  instruction: "Find the block that does not match the goal.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildCodeBugHuntQuestion(difficulty, random)),
  },
});

const loginScreen = {
  kind: "tablet-screen" as const,
  title: "Log in",
  screen: {
    app: "login" as const,
    lines: ["Username: star_kid", "Password: ********", "[ Log in ]"],
  },
};

const passwordPower = defineComputingGame({
  gameType: "password-power",
  title: "Password Power",
  skillId: "computing.strong-passwords",
  instruction: "Choose the strongest password or the safest thing to do.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which is the strongest password?",
        scene: {
          kind: "tablet-screen",
          title: "New password",
          screen: {
            app: "login",
            lines: ["Make a password", "Password: ____"],
          },
        },
        answer: "Purple!Tiger7Jumps",
        distractors: ["password", "Sam2015", "123456", "football"],
        hint: "Strong passwords are long and mix letters, numbers and symbols.",
        whyRight:
          "It is long, and it mixes capital letters, small letters, a number and a symbol. That makes it very hard to guess.",
        whyNot:
          "The words password and football and the number 123456 are some of the first things people try. Sam2015 is just a name and a year.",
      },
      {
        ask: "Which is the strongest password?",
        scene: {
          kind: "tablet-screen",
          title: "New password",
          screen: {
            app: "login",
            lines: ["Make a password", "Password: ____"],
          },
        },
        answer: "Rain#Boots42Cloud",
        distractors: ["abcdef", "Ella", "qwerty", "1111"],
        hint: "Look for the longest one with a mix of letters, numbers and symbols.",
        whyRight:
          "It is long and joins words that do not normally go together. It has numbers and a symbol too, so it is hard to guess.",
        whyNot:
          "abcdef and 1111 are simple patterns. qwerty is the first row of letters on a keyboard. Ella is a short name that people could know.",
      },
      {
        ask: "Which is the weakest password?",
        scene: {
          kind: "tablet-screen",
          title: "New password",
          screen: {
            app: "login",
            lines: ["Make a password", "Password: ____"],
          },
        },
        answer: "12345",
        distractors: ["Moon$Jelly8Kite", "Blue7Fox!River", "Snow&Lamp29Hill"],
        hint: "Which one could someone guess straight away?",
        whyRight:
          "It is short, and it is just counting. It is one of the first passwords anyone would try.",
        whyNot:
          "Moon$Jelly8Kite, Blue7Fox!River and Snow&Lamp29Hill are all long. Each one mixes letters, numbers and a symbol, so they are strong.",
      },
      {
        ask: "Who can you share your password with?",
        scene: loginScreen,
        answer: "Your parent or carer",
        distractors: [
          "Your best friend",
          "A player in a game",
          "Anyone who asks",
        ],
        hint: "Only someone who looks after you at home.",
        whyRight:
          "Your parent or carer looks after you at home. They can keep your password safe and help you if there is a problem.",
        whyNot:
          "Even a best friend might tell someone by accident. A player in a game is a stranger, and so is anyone who just asks.",
      },
      {
        ask: "A friend found out your password. What should you do?",
        scene: loginScreen,
        answer: "Tell an adult and change it",
        distractors: ["Ignore it", "Tell more friends", "Write it on the wall"],
        hint: "A grown-up can help you make a new one.",
        whyRight:
          "When you change your password, the old one stops working. An adult can help you make a strong new one.",
        whyNot:
          "If you ignore it, your friend could still get in. Telling more friends or writing it on the wall lets even more people see it.",
      },
      {
        ask: "Why is Max2016 a weak password?",
        scene: {
          kind: "tablet-screen",
          title: "Check password",
          screen: {
            app: "login",
            lines: ["Password: Max2016", "Strength: weak"],
          },
        },
        answer: "It is a name and a year",
        distractors: [
          "It has a capital letter",
          "It has numbers in it",
          "It is too long",
        ],
        hint: "Could someone who knows you guess it?",
        whyRight:
          "People who know Max could guess his name, and a year is easy to guess too. Strong passwords do not use facts about you.",
        whyNot:
          "Capital letters and numbers help to make a password stronger. It has only 7 characters, so it is short, not too long.",
      },
      {
        ask: "Which change makes a password stronger?",
        scene: {
          kind: "tablet-screen",
          title: "Check password",
          screen: { app: "login", lines: ["Password: cat", "Strength: weak"] },
        },
        answer: "Make it much longer",
        distractors: ["Use your name", "Make it shorter", "Use 1234"],
        hint: "Longer passwords are harder to guess.",
        whyRight:
          "Every extra letter, number or symbol gives more to guess. A long password could take a very long time to crack.",
        whyNot:
          "A shorter password is quicker to guess. Your name and 1234 are some of the first things people try.",
      },
      {
        ask: "A message says to send your password to win coins. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Messages",
          screen: {
            app: "chat",
            messages: [{ from: "CoinBot", text: "Send your password!" }],
          },
        },
        answer: "Don't reply, tell an adult",
        distractors: ["Send it quickly", "Send half of it", "Send a friend's"],
        hint: "Real games never ask for your password.",
        whyRight:
          "Your password is the key to your account. The coins are a trick to get it, and an adult can block and report the message.",
        whyNot:
          "Sending it lets the stranger into your account. Even half of it makes it easier to guess. A friend's password is private too.",
      },
      {
        ask: "You finish on a shared school computer. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Class laptop",
          screen: {
            app: "login",
            lines: ["Logged in: star_kid", "[ Log out ]"],
          },
        },
        answer: "Log out",
        distractors: [
          "Leave it logged in",
          "Write your password down",
          "Tell others your password",
        ],
        hint: "Make sure nobody else can use your account.",
        whyRight:
          "Logging out closes your account on that computer. The next person has to use their own.",
        whyNot:
          "If you leave it logged in, others can see or change your work. Writing down or telling people your password lets them get in at any time.",
      },
      {
        ask: "Where is the best place to keep your password?",
        scene: loginScreen,
        answer: "In your head",
        distractors: [
          "On a note on the screen",
          "In a class chat",
          "On your school bag",
        ],
        hint: "Somewhere nobody else can see it.",
        whyRight:
          "Nobody can see inside your head. If you remember your password, no one can find it by looking around.",
        whyNot:
          "A note on the screen, a class chat and your school bag can all be seen by other people. Then your password is not a secret.",
      },
      {
        ask: "Should you use the same password for everything?",
        scene: loginScreen,
        answer: "No, use different ones",
        distractors: [
          "Yes, it is easier",
          "Yes, if it is short",
          "Only for games",
        ],
        hint: "If someone learns one, what could they get into?",
        whyRight:
          "If someone finds out one password, they can only get into one place. Your other accounts stay locked.",
        whyNot:
          "One password for everything is easy to remember, but one leak opens it all. A short one is even easier to guess. Games need strong passwords of their own too.",
      },
    ],
  },
});

const inputOutputChoices = ["Input", "Output", "Input and output", "Neither"];

const listInputOutputDistractors = (answer: string): string[] =>
  inputOutputChoices.filter((choice) => choice !== answer);

const inputOutputAsk = "Is this an input device, an output device, or both?";

const inOrOut = defineComputingGame({
  gameType: "in-or-out",
  title: "In or Out?",
  skillId: "computing.inputs-and-outputs",
  instruction: "Is it an input, an output, or both?",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "keyboard", caption: "Keyboard" },
        answer: "Input",
        distractors: listInputOutputDistractors("Input"),
        hint: "Does it send information into the computer, or give it out?",
        whyRight:
          "Input means information going into a computer. Each key you press sends a letter or number in.",
        whyNot:
          "Output is information coming out, like pictures or sound, and a keyboard does not give you that. It does send letters in, so it cannot be both or neither.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "mouse", caption: "Mouse" },
        answer: "Input",
        distractors: listInputOutputDistractors("Input"),
        hint: "When you move and click it, which way does the information go?",
        whyRight:
          "Input means information going into a computer. When you move or click the mouse, it tells the computer what you did.",
        whyNot:
          "The pointer you see is shown by the screen, not by the mouse. So the mouse is not an output or both. It does send clicks in, so neither does not fit.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "microphone", caption: "Microphone" },
        answer: "Input",
        distractors: listInputOutputDistractors("Input"),
        hint: "It picks up your voice. Where does the sound go?",
        whyRight:
          "Input means information going into a computer. A microphone picks up your voice and sends the sound in.",
        whyNot:
          "An output would play sound to you, and that is the job of a speaker. A microphone only listens, so it is not both. It does send sound in, so neither does not fit.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "webcam", caption: "Webcam" },
        answer: "Input",
        distractors: listInputOutputDistractors("Input"),
        hint: "It sends pictures of you to the computer.",
        whyRight:
          "Input means information going into a computer. A webcam is a small camera that sends pictures in.",
        whyNot:
          "The pictures you see come out on the screen, not from the webcam. So it is not an output or both. It does send pictures in, so neither does not fit.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "printer", caption: "Printer" },
        answer: "Output",
        distractors: listInputOutputDistractors("Output"),
        hint: "Does it give you something from the computer?",
        whyRight:
          "Output means information coming out of a computer. A printer takes your work and puts it on paper for you.",
        whyNot:
          "An input would send information in, like a keyboard does. This printer only gives work out, so it is not both. It does pass on information, so neither does not fit.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "speaker", caption: "Speaker" },
        answer: "Output",
        distractors: listInputOutputDistractors("Output"),
        hint: "The sound comes out of the computer and into your ears.",
        whyRight:
          "Output means information coming out of a computer. A speaker turns it into sound that you can hear.",
        whyNot:
          "An input for sound would be a microphone. A speaker does not listen, so it is not both. It does give out sound, so neither does not fit.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "headphones", caption: "Headphones" },
        answer: "Output",
        distractors: listInputOutputDistractors("Output"),
        hint: "You listen with these. Which way does the sound travel?",
        whyRight:
          "Output means information coming out of a computer. Headphones play the sound right into your ears.",
        whyNot:
          "An input would send sound in, like a microphone does. These headphones only play sound, so they are not both. They do give you sound, so neither does not fit.",
      },
      {
        ask: inputOutputAsk,
        scene: { kind: "device", device: "tablet", caption: "Touchscreen" },
        answer: "Input and output",
        distractors: listInputOutputDistractors("Input and output"),
        hint: "You touch the screen, and the screen shows you pictures.",
        whyRight:
          "Your taps send information in, so it is an input. The screen shows you pictures, so it is an output as well.",
        whyNot:
          "Input on its own forgets the pictures it shows you. Output on its own forgets that it can feel your taps. It does two jobs, so it cannot be neither.",
      },
      {
        ask: inputOutputAsk,
        scene: {
          kind: "device",
          device: "barcode-scanner",
          caption: "Scanner",
        },
        answer: "Input",
        distractors: listInputOutputDistractors("Input"),
        hint: "It reads the stripes on a packet and sends them to the till.",
        whyRight:
          "Input means information going into a computer. The scanner reads the stripes on a packet and sends the code to the till.",
        whyNot:
          "The price comes out on the till's screen, not from the scanner. So it is not an output or both. It does send the code in, so neither does not fit.",
      },
      {
        ask: "What does a microphone do?",
        scene: { kind: "device", device: "microphone" },
        answer: "Lets a computer hear sound",
        distractors: [
          "Puts work onto paper",
          "Plays music out loud",
          "Shows moving pictures",
        ],
        hint: "You speak into it.",
        whyRight:
          "A microphone picks up sounds, like your voice, and sends them into the computer. That makes it an input device.",
        whyNot:
          "A printer puts work onto paper. A speaker plays music out loud. A screen shows moving pictures. Those are all outputs.",
      },
      {
        ask: "What does a printer do?",
        scene: { kind: "device", device: "printer" },
        answer: "Puts work onto paper",
        distractors: [
          "Lets a computer hear sound",
          "Takes photos of you",
          "Moves the pointer",
        ],
        hint: "Think of what comes out of it.",
        whyRight:
          "A printer takes words and pictures from the computer and prints them with ink. That makes it an output device.",
        whyNot:
          "A microphone lets a computer hear sound. A camera takes photos of you. A mouse moves the pointer. Those are all inputs.",
      },
      {
        ask: "A smart speaker hears you and talks back. What kind of device is it?",
        scene: { kind: "device", device: "smart-speaker" },
        answer: "Input and output",
        distractors: listInputOutputDistractors("Input and output"),
        hint: "It listens to you and it also makes sounds.",
        whyRight:
          "It listens to your voice, and that is input. It answers by playing sound, and that is output. So it does both.",
        whyNot:
          "Input on its own forgets that it talks back. Output on its own forgets that it hears you. It does two jobs, so it cannot be neither.",
      },
      {
        ask: "What does a webcam do?",
        scene: { kind: "device", device: "webcam" },
        answer: "Sends pictures to a computer",
        distractors: [
          "Puts work onto paper",
          "Plays music out loud",
          "Types letters",
        ],
        hint: "It points at your face during a video call.",
        whyRight:
          "A webcam is a small camera. It sends moving pictures into the computer, so people can see you on a video call.",
        whyNot:
          "A printer puts work onto paper. A speaker plays music out loud. A keyboard types letters.",
      },
    ],
  },
});

export const yearThreeComputingGames = [
  networkBuilder,
  frameByFrame,
  soundSequencer,
  branchExplorer,
  pageDesigner,
  eventExplorer,
  breakItDown,
  codeBugHunt,
  passwordPower,
  inOrOut,
] as const;
