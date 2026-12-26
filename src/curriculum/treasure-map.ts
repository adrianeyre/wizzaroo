import type { AnswerExplanation } from "./answer-explanations.js";
import { listWholeNumbers } from "./counting-to-20.js";
import { formatNumber } from "./number-format.js";
import {
  buildWordQuestion,
  type PictureQuestion,
  type PictureQuestionDifficulty,
} from "./picture-questions.js";

export type Landmark =
  "shell" | "starfish" | "crab" | "anchor" | "pearl" | "fish";

export interface GridPoint {
  x: number;
  y: number;
}

export interface LabelledPoint extends GridPoint {
  label: string;
}

export interface MirrorLine {
  axis: "x" | "y";
  at: number;
}

export interface TreasureGrid {
  kind: "grid";
  low: number;
  high: number;
  treasure: GridPoint | undefined;
  submarine: GridPoint | undefined;
  flags: LabelledPoint[];
  outline: GridPoint[];
  isOutlineClosed: boolean;
  mirror: MirrorLine | undefined;
}

export type MapPicture =
  | { kind: "turn"; around: Landmark[]; facing: number }
  | { kind: "shelf"; rows: Landmark[][] }
  | TreasureGrid;

export type TreasureMapQuestion = PictureQuestion<MapPicture>;

export type TreasureMapYear = 1 | 2 | 4 | 5 | 6;

export const formatPoint = ({ x, y }: GridPoint): string =>
  `(${formatNumber(x)}, ${formatNumber(y)})`;

export const quartersInATurn = 4;

const arrangements: Landmark[][] = [
  ["shell", "starfish", "crab", "anchor"],
  ["pearl", "fish", "shell", "crab"],
  ["anchor", "pearl", "starfish", "fish"],
];

interface TurnWords {
  quarters: number;
  words: string;
}

const yearOneTurns: Record<1 | 2, TurnWords[]> = {
  1: [
    { quarters: 4, words: "makes a whole turn" },
    { quarters: 2, words: "makes a half turn" },
  ],
  2: [
    { quarters: 1, words: "makes a quarter turn to the right" },
    { quarters: 3, words: "makes a quarter turn to the left" },
    { quarters: 3, words: "makes a three-quarter turn to the right" },
    { quarters: 1, words: "makes a three-quarter turn to the left" },
  ],
};

const yearTwoTurns: Record<1 | 2, TurnWords[]> = {
  1: [
    { quarters: 1, words: "turns a quarter turn clockwise" },
    { quarters: 3, words: "turns a quarter turn anticlockwise" },
    { quarters: 2, words: "turns a half turn clockwise" },
  ],
  2: [
    { quarters: 3, words: "turns a three-quarter turn clockwise" },
    { quarters: 1, words: "turns a three-quarter turn anticlockwise" },
    { quarters: 2, words: "turns 2 right angles anticlockwise" },
    { quarters: 3, words: "turns 3 right angles clockwise" },
  ],
};

const describeQuarters = (quarters: number): string =>
  quarters === 1 ? "1 step" : `${String(quarters)} steps`;

/** Turning to the left lands where the rest of a whole turn to the right does. */
const explainTurn = (
  around: readonly Landmark[],
  facing: number,
  quarters: number,
  words: string,
): AnswerExplanation => {
  const start = around[facing];
  const end = around[(facing + quarters) % quartersInATurn];
  if (quarters === quartersInATurn) {
    return {
      whyRight: `A whole turn goes all the way round. The turtle ends up back where it began, so it faces the ${end} again.`,
      whyNot: `The turtle goes past the other things as it turns. It does not stop until it gets back to the ${end}.`,
    };
  }
  if (quarters === 2) {
    return {
      whyRight: `A half turn is the same as two quarter turns. The turtle ends up facing the other way. The ${end} is right across from the ${start}.`,
      whyNot: `The ${start} is where it began. The other two are only a quarter turn away, one on each side.`,
    };
  }
  const isBackwards = / left$|anticlockwise/u.test(words);
  const quartersTurned = isBackwards ? quartersInATurn - quarters : quarters;
  const other = around[(facing + quartersInATurn - quarters) % quartersInATurn];
  const across = around[(facing + 2) % quartersInATurn];
  const isClockWords = words.includes("clockwise");
  const way = isClockWords
    ? isBackwards
      ? "Anticlockwise is the other way to a clock's hands"
      : "Clockwise is the way a clock's hands go"
    : `The turtle goes to the ${isBackwards ? "left" : "right"}`;
  return {
    whyRight: `${way}. Each quarter turn is one step round. Go ${describeQuarters(quartersTurned)} from the ${start} and you get to the ${end}.`,
    whyNot: `The ${start} is where it began. The ${across} is a half turn away. The ${other} is where it would stop if it turned the other way.`,
  };
};

const buildTurnQuestions = (turns: readonly TurnWords[]) =>
  arrangements.flatMap((around) =>
    listWholeNumbers(0, quartersInATurn - 1).flatMap((facing) =>
      turns.map(({ quarters, words }) =>
        buildWordQuestion<MapPicture>(
          `The turtle faces the ${around[facing]}. It ${words}. What does it face now?`,
          { kind: "turn", around, facing },
          around[(facing + quarters) % quartersInATurn],
          around,
          explainTurn(around, facing, quarters, words),
        ),
      ),
    ),
  );

const rightAngleChoices = ["1", "2", "3", "4"];

const buildRightAngleQuestions = (): TreasureMapQuestion[] =>
  arrangements.flatMap((around) =>
    listWholeNumbers(0, quartersInATurn - 1).flatMap((facing) =>
      listWholeNumbers(1, quartersInATurn - 1).flatMap((quarters) => {
        const target = around[(facing + quarters) % quartersInATurn];
        const isClockwise = (facing + quarters) % 2 === 0;
        const answer = isClockwise ? quarters : quartersInATurn - quarters;
        return buildWordQuestion<MapPicture>(
          `The turtle faces the ${around[facing]}. How many right angles must it turn ${isClockwise ? "clockwise" : "anticlockwise"} to face the ${target}?`,
          { kind: "turn", around, facing },
          String(answer),
          rightAngleChoices,
          {
            whyRight: `A right angle is a quarter turn. Going ${isClockwise ? "clockwise" : "anticlockwise"} from the ${around[facing]}, it takes ${String(answer)} ${answer === 1 ? "quarter turn" : "quarter turns"} to get to the ${target}.`,
            whyNot: `4 right angles make a whole turn, back to the ${around[facing]}. ${answer === 2 ? "1 or 3 right angles would stop at one of the sides." : `${answer === 3 ? "1 right angle" : "3 right angles"} would be right if it turned ${isClockwise ? "anticlockwise" : "clockwise"}, and 2 is a half turn.`}`,
          },
        );
      }),
    ),
  );

const shelves: Landmark[][][] = [
  [
    ["shell", "crab", "pearl"],
    ["fish", "anchor", "starfish"],
  ],
  [
    ["anchor", "fish", "shell"],
    ["starfish", "pearl", "crab"],
  ],
  [
    ["pearl", "starfish", "fish"],
    ["crab", "shell", "anchor"],
  ],
];

const buildShelfQuestions = (): TreasureMapQuestion[] =>
  shelves.flatMap((rows) => {
    const [top, bottom] = rows;
    const everyLandmark = rows.flat();
    const buildShelfQuestion = (
      question: string,
      answer: Landmark,
      explanation: AnswerExplanation,
    ) =>
      buildWordQuestion<MapPicture>(
        question,
        { kind: "shelf", rows },
        answer,
        everyLandmark.filter(
          (landmark) => !question.includes(`the ${landmark}`),
        ),
        explanation,
      );
    return [
      ...top.map((above, column) =>
        buildShelfQuestion(`What is above the ${bottom[column]}?`, above, {
          whyRight: `Above means higher up. Go straight up from the ${bottom[column]} and you find the ${above}.`,
          whyNot: `The others are not straight up from the ${bottom[column]}. Some are beside it. Some are over to one side.`,
        }),
      ),
      ...bottom.map((below, column) =>
        buildShelfQuestion(`What is below the ${top[column]}?`, below, {
          whyRight: `Below means lower down. Go straight down from the ${top[column]} and you find the ${below}.`,
          whyNot: `The others are not straight down from the ${top[column]}. Some are beside it. Some are over to one side.`,
        }),
      ),
      buildShelfQuestion(`What is to the right of the ${top[0]}?`, top[1], {
        whyRight: `Start at the ${top[0]}. Move one place to the right. You get to the ${top[1]}.`,
        whyNot: `The others are not next to the ${top[0]}. They are further along, or on the bottom shelf.`,
      }),
      buildShelfQuestion(
        `What is to the left of the ${bottom[2]}?`,
        bottom[1],
        {
          whyRight: `Start at the ${bottom[2]}. Move one place to the left. You get to the ${bottom[1]}.`,
          whyNot: `The others are not next to the ${bottom[2]}. They are further along, or on the top shelf.`,
        },
      ),
      buildShelfQuestion(
        `What is between the ${top[0]} and the ${top[2]}?`,
        top[1],
        {
          whyRight: `Between means in the middle. The ${top[1]} has the ${top[0]} on one side and the ${top[2]} on the other.`,
          whyNot:
            "The others are on the bottom shelf. They are not in the middle of these two.",
        },
      ),
      buildShelfQuestion(
        `What is between the ${bottom[0]} and the ${bottom[2]}?`,
        bottom[1],
        {
          whyRight: `Between means in the middle. The ${bottom[1]} has the ${bottom[0]} on one side and the ${bottom[2]} on the other.`,
          whyNot:
            "The others are on the top shelf. They are not in the middle of these two.",
        },
      ),
    ];
  });

const buildGrid = (
  low: number,
  high: number,
  parts: Partial<Omit<TreasureGrid, "kind" | "low" | "high">>,
): TreasureGrid => ({
  kind: "grid",
  low,
  high,
  treasure: undefined,
  submarine: undefined,
  flags: [],
  outline: [],
  isOutlineClosed: false,
  mirror: undefined,
  ...parts,
});

const isOnGrid = ({ x, y }: GridPoint, low: number, high: number) =>
  x >= low && x <= high && y >= low && y <= high;

const listPointSlips = (
  candidates: readonly GridPoint[],
  low: number,
  high: number,
): string[] =>
  candidates
    .filter((candidate) => isOnGrid(candidate, low, high))
    .map(formatPoint);

const buildPointQuestion = (
  ask: string,
  grid: TreasureGrid,
  answer: GridPoint,
  candidates: readonly GridPoint[],
  explanation: AnswerExplanation,
): TreasureMapQuestion =>
  buildWordQuestion<MapPicture>(
    ask,
    grid,
    formatPoint(answer),
    listPointSlips(candidates, grid.low, grid.high),
    explanation,
  );

/** How to get to a point from (0, 0), as in "3 right and 2 up". */
const describeWayToPoint = ({ x, y }: GridPoint): string =>
  `${formatNumber(Math.abs(x))} ${x < 0 ? "left" : "right"} and ${formatNumber(Math.abs(y))} ${y < 0 ? "down" : "up"}`;

const buildReadQuestion = (
  point: GridPoint,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const { x, y } = point;
  return buildPointQuestion(
    "What are the coordinates of the treasure?",
    buildGrid(low, high, { treasure: point }),
    point,
    [
      { x: y, y: x },
      { x: -x, y },
      { x, y: -y },
      { x: x + 1, y },
      { x, y: y + 1 },
      { x: x - 1, y },
    ],
    {
      whyRight: `Start at (0, 0). The treasure is ${describeWayToPoint(point)}. We write the across number (x) first and the up or down number (y) second, so it is ${formatPoint(point)}.`,
      whyNot: `${formatPoint({ x: y, y: x })} has the two numbers the wrong way round: along the corridor comes before up the stairs.${low < 0 ? " Changing a plus to a minus moves the point to the other side of an axis, because left and down are negative." : " Being one square out gives a point next to the treasure, so count from 0 along each axis."}`,
    },
  );
};

const flagLetters = ["A", "B", "C", "D"];

const buildFlagQuestion = (
  point: GridPoint,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const { x, y } = point;
  const decoys = [
    { x: y, y: x },
    { x: x + 1, y: y + 1 },
    { x, y: y - 2 },
    { x: x - 2, y },
    { x: x + 2, y: y - 1 },
  ]
    .filter((decoy) => isOnGrid(decoy, low, high))
    .filter((decoy) => decoy.x !== x || decoy.y !== y)
    .slice(0, flagLetters.length - 1);
  const answerIndex = (x + y) % flagLetters.length;
  const flagPoints = [...decoys];
  flagPoints.splice(answerIndex, 0, point);
  const flags = flagPoints.map((flagPoint, index) => ({
    ...flagPoint,
    label: flagLetters[index],
  }));
  return buildWordQuestion<MapPicture>(
    `Which flag is at ${formatPoint(point)}?`,
    buildGrid(low, high, { flags }),
    flagLetters[flagPoints.indexOf(point)],
    flags.map(({ label }) => label),
    {
      whyRight: `The first number tells us how far across to go and the second how far up. From (0, 0), go ${describeWayToPoint(point)}, and you reach flag ${flagLetters[answerIndex]}.`,
      whyNot: `The other flags are at different points: ${flags
        .filter((_, index) => index !== answerIndex)
        .map((flag) => `${flag.label} is at ${formatPoint(flag)}`)
        .join(", ")}.`,
    },
  );
};

interface Move {
  across: number;
  up: number;
}

const describeMove = ({ across, up }: Move): string =>
  `${String(Math.abs(across))} ${across > 0 ? "right" : "left"}, ${String(Math.abs(up))} ${up > 0 ? "up" : "down"}`;

const describeMoveInSquares = ({ across, up }: Move): string =>
  `${String(Math.abs(across))} ${Math.abs(across) === 1 ? "square" : "squares"} ${across > 0 ? "right" : "left"} and ${String(Math.abs(up))} ${Math.abs(up) === 1 ? "square" : "squares"} ${up > 0 ? "up" : "down"}`;

const moveBy = ({ x, y }: GridPoint, { across, up }: Move): GridPoint => ({
  x: x + across,
  y: y + up,
});

/** The sums that move a point, as in "x: 2 + 3 = 5 and y: 6 − 2 = 4". */
const describeMoveSums = (start: GridPoint, move: Move): string => {
  const describeSum = (from: number, change: number) =>
    `${formatNumber(from)} ${change < 0 ? "−" : "+"} ${formatNumber(Math.abs(change))} = ${formatNumber(from + change)}`;
  return `x is ${describeSum(start.x, move.across)} and y is ${describeSum(start.y, move.up)}`;
};

const buildTranslateQuestion = (
  start: GridPoint,
  move: Move,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const end = moveBy(start, move);
  return buildPointQuestion(
    `The submarine at ${formatPoint(start)} moves ${describeMoveInSquares(move)}. Where is it now?`,
    buildGrid(low, high, { submarine: start }),
    end,
    [
      moveBy(start, { across: move.up, up: move.across }),
      moveBy(start, { across: -move.across, up: move.up }),
      moveBy(start, { across: move.across, up: -move.up }),
      { x: end.y, y: end.x },
      { x: end.x + 1, y: end.y },
      { x: end.x - 1, y: end.y },
      { x: end.x, y: end.y + 1 },
      { x: end.x, y: end.y - 1 },
      start,
    ],
    {
      whyRight: `Moving left or right changes the first number, x. Moving up or down changes the second number, y. So ${describeMoveSums(start, move)}, which makes ${formatPoint(end)}.`,
      whyNot: `The other points come from easy mix-ups: going the wrong way, swapping the across and up moves, writing x and y the wrong way round, or counting one square too many or too few. Right and up add; left and down take away.`,
    },
  );
};

const buildDescribeMoveQuestion = (
  start: GridPoint,
  move: Move,
  low: number,
  high: number,
): TreasureMapQuestion =>
  buildWordQuestion<MapPicture>(
    `The submarine sails from ${formatPoint(start)} to the treasure at ${formatPoint(moveBy(start, move))}. How did it move?`,
    buildGrid(low, high, { submarine: start, treasure: moveBy(start, move) }),
    describeMove(move),
    [
      describeMove({ across: move.up, up: move.across }),
      describeMove({ across: -move.across, up: move.up }),
      describeMove({ across: move.across, up: -move.up }),
      describeMove({ across: -move.across, up: -move.up }),
    ],
    {
      whyRight: `Compare the two points. For x, ${formatNumber(start.x)} to ${formatNumber(start.x + move.across)} is ${String(Math.abs(move.across))} ${move.across > 0 ? "right" : "left"}. For y, ${formatNumber(start.y)} to ${formatNumber(start.y + move.up)} is ${String(Math.abs(move.up))} ${move.up > 0 ? "up" : "down"}.`,
      whyNot:
        "The other moves go the opposite way, or swap the two distances. If x gets bigger the move is to the right, and if y gets bigger the move is up. The first number always tells you about across.",
    },
  );

const buildRectangleQuestion = (
  corner: GridPoint,
  opposite: GridPoint,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const given = [corner, { x: opposite.x, y: corner.y }, opposite];
  const missing = { x: corner.x, y: opposite.y };
  return buildPointQuestion(
    `Three corners of a rectangle are ${given.map(formatPoint).join(", ")}. Where is the fourth corner?`,
    buildGrid(low, high, { outline: given }),
    missing,
    [
      { x: missing.y, y: missing.x },
      { x: opposite.y, y: corner.x },
      { x: missing.x + 1, y: missing.y },
      { x: missing.x, y: missing.y + 1 },
      { x: missing.x - 1, y: missing.y },
    ],
    {
      whyRight: `Opposite sides of a rectangle are parallel, so its corners line up. The missing corner is in line with ${formatPoint(corner)}, so x is ${formatNumber(missing.x)}, and in line with ${formatPoint(opposite)}, so y is ${formatNumber(missing.y)}.`,
      whyNot: `The other points would give a shape with sloping sides, not four right angles. ${formatPoint({ x: missing.y, y: missing.x })} has x and y the wrong way round.`,
    },
  );
};

const reflectPoint = (
  { x, y }: GridPoint,
  { axis, at }: MirrorLine,
): GridPoint => (axis === "x" ? { x: 2 * at - x, y } : { x, y: 2 * at - y });

const describeMirror = ({ axis, at }: MirrorLine, isAxisNamed: boolean) => {
  if (isAxisNamed && at === 0) {
    return axis === "x" ? "the y-axis" : "the x-axis";
  }
  return `the mirror line ${axis} = ${formatNumber(at)}`;
};

const explainReflection = (
  subject: string,
  point: GridPoint,
  mirror: MirrorLine,
  isAxisNamed: boolean,
): AnswerExplanation => {
  const image = reflectPoint(point, mirror);
  const other = mirror.axis === "x" ? "y" : "x";
  const distance = Math.abs(point[mirror.axis] - mirror.at);
  const squares = `${formatNumber(distance)} ${distance === 1 ? "square" : "squares"}`;
  return {
    whyRight: `A reflection is the same distance from the mirror, on the other side. ${subject} is ${squares} from ${describeMirror(mirror, isAxisNamed)}, so it lands ${squares} past it at ${formatPoint(image)}. Only ${mirror.axis} changes; ${other} stays ${formatNumber(point[other])}.`,
    whyNot: `The other points are not straight across the mirror at the same distance. Some are reflected in the wrong direction, some have x and y swapped, and some are a square out. ${formatPoint(point)} is where it started.`,
  };
};

const buildReflectQuestion = (
  point: GridPoint,
  mirror: MirrorLine,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const image = reflectPoint(point, mirror);
  const otherMirror: MirrorLine = {
    axis: mirror.axis === "x" ? "y" : "x",
    at: mirror.at,
  };
  return buildPointQuestion(
    `The treasure at ${formatPoint(point)} is reflected in ${describeMirror(mirror, low < 0)}. Where does it land?`,
    buildGrid(low, high, { treasure: point, mirror }),
    image,
    [
      reflectPoint(point, otherMirror),
      point,
      { x: image.y, y: image.x },
      mirror.axis === "x"
        ? { x: image.x + 1, y: image.y }
        : { x: image.x, y: image.y + 1 },
      mirror.axis === "x"
        ? { x: image.x - 1, y: image.y }
        : { x: image.x, y: image.y - 1 },
    ],
    explainReflection("The treasure", point, mirror, low < 0),
  );
};

const triangleLetters = ["A", "B", "C"];

const buildShapeMoveQuestion = (
  corners: readonly GridPoint[],
  move: Move,
  askedIndex: number,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const asked = corners[askedIndex];
  const flags = corners.map((corner, index) => ({
    ...corner,
    label: triangleLetters[index],
  }));
  const image = moveBy(asked, move);
  return buildPointQuestion(
    `Triangle ABC is translated ${describeMoveInSquares(move)}. Where is corner ${triangleLetters[askedIndex]} now?`,
    buildGrid(low, high, {
      flags,
      outline: [...corners],
      isOutlineClosed: true,
    }),
    image,
    [
      ...corners
        .filter((_, index) => index !== askedIndex)
        .map((corner) => moveBy(corner, move)),
      moveBy(asked, { across: move.up, up: move.across }),
      moveBy(asked, { across: -move.across, up: move.up }),
      { x: image.y, y: image.x },
    ],
    {
      whyRight: `In a translation every corner makes the same move. Corner ${triangleLetters[askedIndex]} starts at ${formatPoint(asked)}, so ${describeMoveSums(asked, move)}. It lands at ${formatPoint(image)}.`,
      whyNot: `Some of the other points are where the other two corners land. The rest go the wrong way, swap the across and up moves, or have x and y the wrong way round.`,
    },
  );
};

const buildShapeReflectQuestion = (
  corners: readonly GridPoint[],
  mirror: MirrorLine,
  askedIndex: number,
  low: number,
  high: number,
): TreasureMapQuestion => {
  const asked = corners[askedIndex];
  const flags = corners.map((corner, index) => ({
    ...corner,
    label: triangleLetters[index],
  }));
  const image = reflectPoint(asked, mirror);
  return buildPointQuestion(
    `Triangle ABC is reflected in ${describeMirror(mirror, low < 0)}. Where does corner ${triangleLetters[askedIndex]} land?`,
    buildGrid(low, high, {
      flags,
      outline: [...corners],
      isOutlineClosed: true,
      mirror,
    }),
    image,
    [
      ...corners
        .filter((_, index) => index !== askedIndex)
        .map((corner) => reflectPoint(corner, mirror)),
      asked,
      { x: image.y, y: image.x },
      { x: image.x + 1, y: image.y + 1 },
      { x: image.x - 1, y: image.y },
      { x: image.x, y: image.y - 1 },
    ],
    explainReflection(
      `Corner ${triangleLetters[askedIndex]}`,
      asked,
      mirror,
      low < 0,
    ),
  );
};

const listGridPoints = (
  xs: readonly number[],
  ys: readonly number[],
): GridPoint[] => xs.flatMap((x) => ys.map((y) => ({ x, y })));

const firstQuadrant = { low: 0, high: 8 };
const largerFirstQuadrant = { low: 0, high: 10 };
const fourQuadrants = { low: -6, high: 6 };

const buildYearFourQuestions = (
  difficulty: PictureQuestionDifficulty,
): TreasureMapQuestion[] => {
  const { low, high } = firstQuadrant;
  switch (difficulty) {
    case 1:
      return [
        ...listGridPoints([1, 2, 3, 5, 6, 7], [1, 3, 4, 6])
          .filter(({ x, y }) => x !== y)
          .map((point) => buildReadQuestion(point, low, high)),
        ...listGridPoints([2, 4, 6], [3, 5]).map((point) =>
          buildFlagQuestion(point, low, high),
        ),
      ];
    case 2:
      return [
        ...listGridPoints([1, 2, 3], [1, 2]).flatMap((start) =>
          [
            { across: 3, up: 2 },
            { across: 2, up: 4 },
            { across: 4, up: 1 },
          ].map((move) => buildTranslateQuestion(start, move, low, high)),
        ),
        ...listGridPoints([6, 7], [6, 7]).flatMap((start) =>
          [
            { across: -3, up: -2 },
            { across: -2, up: -4 },
            { across: -4, up: -1 },
          ].map((move) => buildTranslateQuestion(start, move, low, high)),
        ),
      ];
    case 3:
      return listGridPoints([1, 2, 3], [1, 2]).flatMap((corner) =>
        [
          { x: corner.x + 3, y: corner.y + 4 },
          { x: corner.x + 4, y: corner.y + 2 },
          { x: corner.x + 2, y: corner.y + 5 },
        ].map((opposite) =>
          buildRectangleQuestion(corner, opposite, low, high),
        ),
      );
  }
};

const yearFiveTriangles: GridPoint[][] = [
  [
    { x: 1, y: 1 },
    { x: 4, y: 1 },
    { x: 1, y: 4 },
  ],
  [
    { x: 2, y: 2 },
    { x: 4, y: 3 },
    { x: 3, y: 5 },
  ],
  [
    { x: 1, y: 3 },
    { x: 3, y: 1 },
    { x: 4, y: 4 },
  ],
];

const buildYearFiveQuestions = (
  difficulty: PictureQuestionDifficulty,
): TreasureMapQuestion[] => {
  const { low, high } = largerFirstQuadrant;
  switch (difficulty) {
    case 1:
      return listGridPoints([2, 4], [3, 6]).flatMap((start) =>
        [
          { across: 4, up: -2 },
          { across: 3, up: 3 },
          { across: 5, up: 1 },
          { across: 2, up: -3 },
        ].map((move) => buildDescribeMoveQuestion(start, move, low, high)),
      );
    case 2:
      return [
        ...listGridPoints([1, 2, 3], [2, 6, 8]).map((point) =>
          buildReflectQuestion(point, { axis: "x", at: 5 }, low, high),
        ),
        ...listGridPoints([2, 6, 8], [1, 3]).map((point) =>
          buildReflectQuestion(point, { axis: "y", at: 5 }, low, high),
        ),
      ];
    case 3:
      return yearFiveTriangles.flatMap((corners) =>
        listWholeNumbers(0, 2).flatMap((askedIndex) => [
          buildShapeMoveQuestion(
            corners,
            { across: 4, up: 3 },
            askedIndex,
            low,
            high,
          ),
          buildShapeReflectQuestion(
            corners,
            { axis: "x", at: 5 },
            askedIndex,
            low,
            high,
          ),
        ]),
      );
  }
};

const yearSixTriangles: GridPoint[][] = [
  [
    { x: 1, y: 1 },
    { x: 4, y: 2 },
    { x: 2, y: 5 },
  ],
  [
    { x: -5, y: 1 },
    { x: -2, y: 1 },
    { x: -4, y: 4 },
  ],
];

const buildYearSixQuestions = (
  difficulty: PictureQuestionDifficulty,
): TreasureMapQuestion[] => {
  const { low, high } = fourQuadrants;
  switch (difficulty) {
    case 1:
      return listGridPoints([-5, -3, -2, 2, 4], [-4, -1, 3, 5])
        .filter(({ x, y }) => Math.abs(x) !== Math.abs(y))
        .map((point) => buildReadQuestion(point, low, high));
    case 2:
      return [
        ...listGridPoints([-4, -2], [-3, 1]).flatMap((start) =>
          [
            { across: 5, up: 2 },
            { across: 3, up: -2 },
            { across: 6, up: 3 },
          ].map((move) => buildTranslateQuestion(start, move, low, high)),
        ),
        ...listGridPoints([2, 4], [3, -1]).flatMap((start) =>
          [
            { across: -5, up: -3 },
            { across: -6, up: 1 },
          ].map((move) => buildTranslateQuestion(start, move, low, high)),
        ),
      ];
    case 3:
      return [
        ...listGridPoints([-5, -2, 3, 4], [-4, 2, 5]).flatMap((point) => [
          buildReflectQuestion(point, { axis: "x", at: 0 }, low, high),
          buildReflectQuestion(point, { axis: "y", at: 0 }, low, high),
        ]),
        ...yearSixTriangles.flatMap((corners) =>
          listWholeNumbers(0, 2).map((askedIndex) =>
            buildShapeReflectQuestion(
              corners,
              { axis: corners[0].x > 0 ? "x" : "y", at: 0 },
              askedIndex,
              low,
              high,
            ),
          ),
        ),
        buildRectangleQuestion({ x: -4, y: -3 }, { x: 2, y: 3 }, low, high),
        buildRectangleQuestion({ x: -5, y: -2 }, { x: 3, y: 4 }, low, high),
      ];
  }
};

const yearBuilders: Record<
  TreasureMapYear,
  (difficulty: PictureQuestionDifficulty) => TreasureMapQuestion[]
> = {
  1: (difficulty) =>
    difficulty === 3
      ? buildShelfQuestions()
      : buildTurnQuestions(yearOneTurns[difficulty]),
  2: (difficulty) =>
    difficulty === 3
      ? buildRightAngleQuestions()
      : buildTurnQuestions(yearTwoTurns[difficulty]),
  4: buildYearFourQuestions,
  5: buildYearFiveQuestions,
  6: buildYearSixQuestions,
};

export const buildTreasureMapQuestions = (
  year: TreasureMapYear,
  difficulty: PictureQuestionDifficulty,
): TreasureMapQuestion[] => yearBuilders[year](difficulty);
