import type { AnswerExplanation } from "./answer-explanations.js";
import { formatNumber } from "./number-format.js";
import {
  buildNumberQuestion,
  buildWordQuestion,
  type PictureQuestion,
  type PictureQuestionDifficulty,
} from "./picture-questions.js";

export interface ChartBar {
  label: string;
  value: number;
}

export interface PieSlice {
  label: string;
  parts: number;
}

export type ChartPicture =
  | { kind: "pictogram"; bars: ChartBar[]; symbolValue: number }
  | { kind: "tally"; bars: ChartBar[] }
  | { kind: "blocks"; bars: ChartBar[] }
  | {
      kind: "bar-chart";
      bars: ChartBar[];
      scaleStep: number;
      hiddenLabel: string | undefined;
    }
  | { kind: "line-graph"; points: ChartBar[]; scaleStep: number; unit: string }
  | { kind: "timetable"; stops: string[]; departures: string[][] }
  | { kind: "pie"; slices: PieSlice[]; wholeParts: number; total: number };

export type ChartQuestion = PictureQuestion<ChartPicture>;

export type ChartYear = 2 | 3 | 4 | 5 | 6;

const buildBars = (
  labels: readonly string[],
  values: readonly number[],
): ChartBar[] =>
  values.map((value, index) => ({ label: labels[index], value }));

const describeStep = (step: number, unit: string) =>
  `${formatNumber(step)}${unit}`;

/** How each picture shows a number, and the mix-up it makes easy. */
const explainReading = (
  picture: ChartPicture,
  { label, value }: ChartBar,
  unit: string,
): AnswerExplanation => {
  const amount = `${formatNumber(value)}${unit}`;
  switch (picture.kind) {
    case "tally":
      return {
        whyRight: `Each tally mark stands for 1. A bundle with a line across is 5. Count the marks for ${label}: ${describeTally(value)}.`,
        whyNot: `The other numbers belong to a different row, or come from missing a mark. The line across a bundle counts as 1 too.`,
      };
    case "bar-chart":
      return {
        whyRight: `Find the bar for ${label}. Go across from its top to the scale at the side, which goes up in steps of ${describeStep(picture.scaleStep, unit)}. It reaches ${amount}.`,
        whyNot: `The other numbers are for different bars, or come from reading the scale wrongly. Each step on this scale is worth ${describeStep(picture.scaleStep, unit)}, not 1.`,
      };
    case "line-graph":
      return {
        whyRight: `Find ${label} along the bottom, go straight up to the line, then across to the scale at the side. Each step is ${describeStep(picture.scaleStep, unit)}, and the point is level with ${amount}.`,
        whyNot: `The other numbers are for different times, or come from reading the scale wrongly. Each step up the side is worth ${describeStep(picture.scaleStep, unit)}, so check which two marks the point is near.`,
      };
    default:
      return {
        whyRight: `Each picture stands for 1. Count the pictures for ${label} and you get ${amount}.`,
        whyNot:
          "The other numbers belong to a different row, or come from missing a picture or counting one twice.",
      };
  }
};

const describeTally = (value: number): string => {
  const bundles = Math.floor(value / 5);
  const ones = value % 5;
  const parts = [
    ...Array.from({ length: bundles }, () => "5"),
    ...(ones === 0 ? [] : [String(ones)]),
  ];
  return parts.length === 1
    ? `there are ${parts[0]}`
    : `${parts.join(" + ")} = ${String(value)}`;
};

const buildReadQuestions = (
  picture: ChartPicture,
  bars: readonly ChartBar[],
  ask: (label: string) => string,
  step: number,
  unit = "",
): ChartQuestion[] =>
  bars.map((asked) => {
    const { label, value } = asked;
    return buildNumberQuestion(
      ask(label),
      picture,
      value,
      [
        ...bars.map((bar) => bar.value),
        value + step,
        value - step,
        value + 1,
        value - 1,
      ],
      unit,
      explainReading(picture, asked, unit),
    );
  });

const buildExtremeQuestions = (
  picture: ChartPicture,
  bars: readonly ChartBar[],
  noun: string,
): ChartQuestion[] => {
  const ordered = bars.toSorted((first, second) => second.value - first.value);
  const labels = bars.map(({ label }) => label);
  const amounts = ordered
    .map(({ label, value }) => `${label} ${formatNumber(value)}`)
    .join(", ");
  return [
    buildWordQuestion(
      `Which ${noun} has the most?`,
      picture,
      ordered[0].label,
      labels,
      {
        whyRight: `The most means the biggest number. There are ${formatNumber(ordered[0].value)} ${ordered[0].label}, and that is more than any other row.`,
        whyNot: `The other rows have fewer marks. From most to fewest they go: ${amounts}.`,
      },
    ),
    buildWordQuestion(
      `Which ${noun} has the fewest?`,
      picture,
      ordered[ordered.length - 1].label,
      labels,
      {
        whyRight: `The fewest means the smallest number. There are only ${formatNumber(ordered[ordered.length - 1].value)} ${ordered[ordered.length - 1].label}, and that is less than any other row.`,
        whyNot: `The other rows have more marks. From most to fewest they go: ${amounts}.`,
      },
    ),
  ];
};

const listOrderedPairs = (bars: readonly ChartBar[]): [ChartBar, ChartBar][] =>
  bars.flatMap((first, index) =>
    bars
      .slice(index + 1)
      .filter((second) => second.value !== first.value)
      .map((second): [ChartBar, ChartBar] =>
        first.value > second.value ? [first, second] : [second, first],
      ),
  );

const buildCompareQuestions = (
  picture: ChartPicture,
  bars: readonly ChartBar[],
  step: number,
  pairCount: number,
): ChartQuestion[] =>
  listOrderedPairs(bars)
    .slice(0, pairCount)
    .flatMap(([more, fewer]) => [
      buildNumberQuestion(
        `How many more ${more.label} than ${fewer.label}?`,
        picture,
        more.value - fewer.value,
        [
          more.value + fewer.value,
          more.value - fewer.value + step,
          more.value - fewer.value - step,
          more.value,
          fewer.value,
        ],
        "",
        {
          whyRight: `How many more means find the difference. There are ${formatNumber(more.value)} ${more.label} and ${formatNumber(fewer.value)} ${fewer.label}. ${formatNumber(more.value)} − ${formatNumber(fewer.value)} = ${formatNumber(more.value - fewer.value)}.`,
          whyNot: `${formatNumber(more.value)} and ${formatNumber(fewer.value)} are the numbers on the chart, not the gap between them. ${formatNumber(more.value + fewer.value)} adds them together, but here we take away.`,
        },
      ),
      buildNumberQuestion(
        `How many ${more.label} and ${fewer.label} altogether?`,
        picture,
        more.value + fewer.value,
        [
          more.value - fewer.value,
          more.value + fewer.value + step,
          more.value + fewer.value - step,
          more.value,
        ],
        "",
        {
          whyRight: `Altogether means add. There are ${formatNumber(more.value)} ${more.label} and ${formatNumber(fewer.value)} ${fewer.label}. ${formatNumber(more.value)} + ${formatNumber(fewer.value)} = ${formatNumber(more.value + fewer.value)}.`,
          whyNot: `${formatNumber(more.value)} is only the ${more.label}. ${formatNumber(more.value - fewer.value)} is the difference, which comes from taking away. Altogether needs both numbers added.`,
        },
      ),
    ]);

const seaFinds = ["crabs", "fish", "shells", "starfish"];

const yearTwoCounts = [
  [4, 7, 2, 9],
  [6, 3, 8, 5],
  [9, 5, 7, 2],
  [3, 8, 6, 10],
  [7, 2, 10, 4],
];

const askHowManyFound = (label: string) => `How many ${label} were found?`;

const buildYearTwoQuestions = (
  difficulty: PictureQuestionDifficulty,
): ChartQuestion[] =>
  yearTwoCounts.flatMap((counts) => {
    const bars = buildBars(seaFinds, counts);
    switch (difficulty) {
      case 1:
        return buildReadQuestions(
          { kind: "pictogram", bars, symbolValue: 1 },
          bars,
          askHowManyFound,
          1,
        );
      case 2:
        return [
          ...buildReadQuestions(
            { kind: "tally", bars },
            bars,
            askHowManyFound,
            1,
          ),
          ...buildExtremeQuestions({ kind: "tally", bars }, bars, "sea find"),
        ];
      case 3:
        return buildCompareQuestions({ kind: "blocks", bars }, bars, 1, 2);
    }
  });

const seaAnimals = ["dolphins", "turtles", "sharks", "whales"];

const askHowManyChose = (label: string) => `How many children chose ${label}?`;

const yearThreePictograms = [
  [8, 13, 6, 11],
  [14, 5, 10, 9],
  [7, 12, 16, 3],
  [10, 15, 4, 9],
];

const yearThreeBarCharts: { values: number[]; scaleStep: number }[] = [
  { values: [15, 30, 20, 45], scaleStep: 5 },
  { values: [25, 10, 40, 35], scaleStep: 5 },
  { values: [6, 14, 10, 18], scaleStep: 2 },
  { values: [12, 4, 16, 8], scaleStep: 2 },
];

const yearThreeComparisons = [
  [40, 25, 60, 35],
  [55, 30, 20, 45],
  [70, 35, 50, 15],
];

const buildBarChart = (
  bars: ChartBar[],
  scaleStep: number,
  hiddenLabel?: string,
): ChartPicture => ({ kind: "bar-chart", bars, scaleStep, hiddenLabel });

const describeShells = (value: number): string => {
  const wholeShells = Math.floor(value / 2);
  const shells = `${String(wholeShells)} whole ${wholeShells === 1 ? "shell" : "shells"}`;
  return value % 2 === 0
    ? `There are ${shells}, and ${String(wholeShells)} × 2 = ${String(value)}.`
    : `There are ${shells}, and ${String(wholeShells)} × 2 = ${String(value - 1)}. Half a shell is 1 more child, which makes ${String(value)}.`;
};

const buildYearThreeQuestions = (
  difficulty: PictureQuestionDifficulty,
): ChartQuestion[] => {
  switch (difficulty) {
    case 1:
      return yearThreePictograms.flatMap((values) => {
        const bars = buildBars(seaAnimals, values);
        return bars.map(({ label, value }) =>
          buildNumberQuestion(
            `Each whole shell stands for 2 children. ${askHowManyChose(label)}`,
            { kind: "pictogram", bars, symbolValue: 2 },
            value,
            [Math.ceil(value / 2), value + 1, value - 1, value + 2, value - 2],
            "",
            {
              whyRight: `Count in twos, because each whole shell is 2 children. ${describeShells(value)}`,
              whyNot: `Counting each shell as 1 gives a number that is too small. ${value % 2 === 0 ? "Missing a shell, or counting one twice, puts you out by 2." : "The half shell is 1 child, not 2, so it adds just 1 more."}`,
            },
          ),
        );
      });
    case 2:
      return yearThreeBarCharts.flatMap(({ values, scaleStep }) => {
        const bars = buildBars(seaAnimals, values);
        return buildReadQuestions(
          buildBarChart(bars, scaleStep),
          bars,
          askHowManyChose,
          scaleStep,
        );
      });
    case 3:
      return yearThreeComparisons.flatMap((values) => {
        const bars = buildBars(seaAnimals, values);
        return buildCompareQuestions(buildBarChart(bars, 10), bars, 5, 3);
      });
  }
};

const poolTimes = ["9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm"];

const poolTemperatures = [
  [8, 10, 14, 18, 20, 16, 12],
  [6, 8, 12, 16, 18, 14, 10],
  [10, 12, 16, 22, 24, 20, 14],
];

const yearFourBarCharts: { values: number[]; scaleStep: number }[] = [
  { values: [120, 80, 160, 60], scaleStep: 20 },
  { values: [100, 140, 40, 180], scaleStep: 20 },
  { values: [75, 150, 125, 50], scaleStep: 25 },
];

const askTemperatureAt = (label: string) =>
  `What was the temperature of the rock pool at ${label}?`;

const buildLineGraph = (
  points: ChartBar[],
  scaleStep: number,
  unit: string,
): ChartPicture => ({ kind: "line-graph", points, scaleStep, unit });

const buildChangeQuestion = (
  picture: ChartPicture,
  earlier: ChartBar,
  later: ChartBar,
  describeChange: (isRise: boolean) => string,
  step: number,
  unit: string,
): ChartQuestion => {
  const change = Math.abs(later.value - earlier.value);
  const higher = Math.max(earlier.value, later.value);
  const lower = Math.min(earlier.value, later.value);
  return buildNumberQuestion(
    `${describeChange(later.value > earlier.value)} between ${earlier.label} and ${later.label}?`,
    picture,
    change,
    [
      later.value,
      earlier.value,
      change + step,
      change - step,
      later.value + earlier.value,
    ],
    unit,
    {
      whyRight: `Read both points on the graph. At ${earlier.label} it was ${formatNumber(earlier.value)}${unit} and at ${later.label} it was ${formatNumber(later.value)}${unit}. The change is the difference: ${formatNumber(higher)} − ${formatNumber(lower)} = ${formatNumber(change)}${unit}.`,
      whyNot: `${formatNumber(earlier.value)}${unit} and ${formatNumber(later.value)}${unit} are the readings themselves, not how far apart they are. Adding them does not show the change, and reading a point one step out makes the difference too big or too small.`,
    },
  );
};

const describeTemperatureChange = (isRise: boolean) =>
  `How many degrees did the temperature ${isRise ? "rise" : "fall"}`;

const buildYearFourQuestions = (
  difficulty: PictureQuestionDifficulty,
): ChartQuestion[] => {
  switch (difficulty) {
    case 1:
      return yearFourBarCharts.flatMap(({ values, scaleStep }) => {
        const bars = buildBars(seaAnimals, values);
        const picture = buildBarChart(bars, scaleStep);
        return [
          ...buildReadQuestions(picture, bars, askHowManyChose, scaleStep),
          ...buildCompareQuestions(picture, bars, scaleStep, 1),
        ];
      });
    case 2:
      return poolTemperatures.flatMap((temperatures) => {
        const points = buildBars(poolTimes, temperatures);
        return buildReadQuestions(
          buildLineGraph(points, 2, "°C"),
          points,
          askTemperatureAt,
          2,
          "°C",
        );
      });
    case 3:
      return poolTemperatures.flatMap((temperatures) => {
        const points = buildBars(poolTimes, temperatures);
        const picture = buildLineGraph(points, 2, "°C");
        const warmest = points.toSorted(
          (first, second) => second.value - first.value,
        )[0];
        return [
          buildChangeQuestion(
            picture,
            points[1],
            points[4],
            describeTemperatureChange,
            2,
            "°C",
          ),
          buildChangeQuestion(
            picture,
            points[0],
            points[3],
            describeTemperatureChange,
            2,
            "°C",
          ),
          buildChangeQuestion(
            picture,
            points[4],
            points[6],
            describeTemperatureChange,
            2,
            "°C",
          ),
          buildWordQuestion(
            "At what time was the rock pool warmest?",
            picture,
            warmest.label,
            points.map(({ label }) => label),
            {
              whyRight: `The warmest time is the highest point on the line. The line reaches its top, ${formatNumber(warmest.value)}°C, at ${warmest.label}.`,
              whyNot: `At every other time the line is lower, so the rock pool was cooler. It was warming up before ${warmest.label} and cooling down after it.`,
            },
          ),
        ];
      });
  }
};

const tideTimes = ["6am", "8am", "10am", "12pm", "2pm", "4pm"];

const tideHeights = [
  [50, 125, 200, 250, 175, 75],
  [100, 175, 225, 150, 75, 25],
  [25, 100, 150, 225, 200, 125],
];

const describeTideChange = (isRise: boolean) =>
  `How many centimetres did the tide ${isRise ? "rise" : "fall"}`;

const ferryStops = ["Coral Cove", "Pearl Point", "Kelp Harbour", "Shell Beach"];

interface Timetable {
  starts: number[];
  offsets: number[];
}

const timetables: Timetable[] = [
  {
    starts: [9 * 60 + 10, 10 * 60 + 25, 11 * 60 + 40],
    offsets: [0, 12, 30, 45],
  },
  {
    starts: [8 * 60 + 45, 10 * 60 + 5, 13 * 60 + 20],
    offsets: [0, 18, 33, 52],
  },
  {
    starts: [7 * 60 + 50, 9 * 60 + 35, 12 * 60 + 15],
    offsets: [0, 14, 29, 41],
  },
];

const minutesInAnHour = 60;

export const formatClockMinutes = (minutes: number): string =>
  `${String(Math.floor(minutes / minutesInAnHour)).padStart(2, "0")}:${String(minutes % minutesInAnHour).padStart(2, "0")}`;

const describeMinutesUnit = (minutes: number) =>
  ` ${minutes === 1 ? "minute" : "minutes"}`;

const buildTimetablePicture = ({
  starts,
  offsets,
}: Timetable): ChartPicture => ({
  kind: "timetable",
  stops: ferryStops,
  departures: starts.map((start) =>
    offsets.map((offset) => formatClockMinutes(start + offset)),
  ),
});

const buildArrivalQuestions = (timetable: Timetable): ChartQuestion[] => {
  const picture = buildTimetablePicture(timetable);
  const { starts, offsets } = timetable;
  return starts.flatMap((start) =>
    [2, 3].map((stopIndex) =>
      buildWordQuestion(
        `When does the ${formatClockMinutes(start)} ferry from ${ferryStops[0]} reach ${ferryStops[stopIndex]}?`,
        picture,
        formatClockMinutes(start + offsets[stopIndex]),
        [
          ...offsets.map((offset) => formatClockMinutes(start + offset)),
          ...starts.map((other) =>
            formatClockMinutes(other + offsets[stopIndex]),
          ),
          formatClockMinutes(start + offsets[stopIndex] + 10),
        ],
        {
          whyRight: `Find ${formatClockMinutes(start)} in the ${ferryStops[0]} row, then go down that same column to the ${ferryStops[stopIndex]} row. It says ${formatClockMinutes(start + offsets[stopIndex])}. Each column is one ferry's journey.`,
          whyNot: `The other times are for the same ferry at a different stop, or for a different ferry at ${ferryStops[stopIndex]}. You have to stay in the right column and stop at the right row.`,
        },
      ),
    ),
  );
};

const buildJourneyQuestions = (timetable: Timetable): ChartQuestion[] => {
  const picture = buildTimetablePicture(timetable);
  const { starts, offsets } = timetable;
  const journeys: [number, number][] = [
    [0, 3],
    [1, 3],
    [0, 2],
  ];
  const durationQuestions = journeys.map(([from, to]) => {
    const minutes = offsets[to] - offsets[from];
    return buildNumberQuestion(
      `How long does the ferry take from ${ferryStops[from]} to ${ferryStops[to]}?`,
      picture,
      minutes,
      [
        minutes + 5,
        minutes - 5,
        minutes + 10,
        offsets[to],
        offsets[to] - offsets[from + 1],
        100 - minutes,
      ],
      describeMinutesUnit(minutes),
      {
        whyRight: `Pick one ferry and find the time between the two stops. It leaves ${ferryStops[from]} at ${formatClockMinutes(starts[0] + offsets[from])} and reaches ${ferryStops[to]} at ${formatClockMinutes(starts[0] + offsets[to])}. Counting on from one to the other gives ${String(minutes)} minutes.`,
        whyNot:
          "The other times come from starting or stopping at a different place, or from miscounting. An hour has 60 minutes, not 100, so count on to the next o'clock first and then add the rest.",
      },
    );
  });
  const arrivalAtPearlPoint = starts[0] + offsets[1] + 20;
  const nextAtPearlPoint = starts[1] + offsets[1];
  const catchQuestion = buildWordQuestion(
    `You get to ${ferryStops[1]} at ${formatClockMinutes(arrivalAtPearlPoint)}. When is the next ferry from there?`,
    picture,
    formatClockMinutes(nextAtPearlPoint),
    [
      formatClockMinutes(starts[0] + offsets[1]),
      formatClockMinutes(starts[2] + offsets[1]),
      formatClockMinutes(starts[1]),
      formatClockMinutes(starts[1] + offsets[2]),
    ],
    {
      whyRight: `Look along the ${ferryStops[1]} row for the first time after ${formatClockMinutes(arrivalAtPearlPoint)}. That is ${formatClockMinutes(nextAtPearlPoint)}.`,
      whyNot: `The ${formatClockMinutes(starts[0] + offsets[1])} ferry has already gone, and ${formatClockMinutes(starts[2] + offsets[1])} is a later one. ${formatClockMinutes(starts[1])} is when the ferry leaves ${ferryStops[0]}, and ${formatClockMinutes(starts[1] + offsets[2])} is when it reaches ${ferryStops[2]}.`,
    },
  );
  return [...durationQuestions, catchQuestion];
};

const buildYearFiveQuestions = (
  difficulty: PictureQuestionDifficulty,
): ChartQuestion[] => {
  switch (difficulty) {
    case 1:
      return tideHeights.flatMap((heights) => {
        const points = buildBars(tideTimes, heights);
        const picture = buildLineGraph(points, 25, " cm");
        return [
          ...buildReadQuestions(
            picture,
            points,
            (label) => `How high was the tide at ${label}?`,
            25,
            " cm",
          ),
          buildChangeQuestion(
            picture,
            points[0],
            points[2],
            describeTideChange,
            25,
            " cm",
          ),
        ];
      });
    case 2:
      return timetables.flatMap(buildArrivalQuestions);
    case 3:
      return timetables.flatMap(buildJourneyQuestions);
  }
};

interface Pie {
  slices: PieSlice[];
  wholeParts: number;
  total: number;
}

const buildPieSlice = (label: string, parts: number): PieSlice => ({
  label,
  parts,
});

const fractionPies: Pie[] = [
  {
    slices: [
      buildPieSlice("dolphins", 2),
      buildPieSlice("turtles", 1),
      buildPieSlice("sharks", 1),
    ],
    wholeParts: 4,
    total: 24,
  },
  {
    slices: [
      buildPieSlice("dolphins", 3),
      buildPieSlice("turtles", 2),
      buildPieSlice("sharks", 1),
      buildPieSlice("whales", 2),
    ],
    wholeParts: 8,
    total: 40,
  },
  {
    slices: [
      buildPieSlice("dolphins", 1),
      buildPieSlice("turtles", 4),
      buildPieSlice("sharks", 3),
    ],
    wholeParts: 8,
    total: 32,
  },
  {
    slices: [
      buildPieSlice("dolphins", 1),
      buildPieSlice("turtles", 2),
      buildPieSlice("whales", 1),
    ],
    wholeParts: 4,
    total: 48,
  },
];

const anglePies: Pie[] = [
  {
    slices: [
      buildPieSlice("dolphins", 120),
      buildPieSlice("turtles", 90),
      buildPieSlice("sharks", 150),
    ],
    wholeParts: 360,
    total: 36,
  },
  {
    slices: [
      buildPieSlice("dolphins", 60),
      buildPieSlice("turtles", 180),
      buildPieSlice("whales", 120),
    ],
    wholeParts: 360,
    total: 24,
  },
  {
    slices: [
      buildPieSlice("dolphins", 90),
      buildPieSlice("turtles", 30),
      buildPieSlice("sharks", 150),
      buildPieSlice("whales", 90),
    ],
    wholeParts: 360,
    total: 72,
  },
];

const describeFractionOfPie = (parts: number, wholeParts: number) => {
  if (parts * 2 === wholeParts) {
    return "half of them";
  }
  if (parts * 4 === wholeParts) {
    return "a quarter of them";
  }
  return `${formatNumber(parts)} out of every ${formatNumber(wholeParts)}`;
};

const explainPie = (
  label: string,
  parts: number,
  wholeParts: number,
  total: number,
  isAngled: boolean,
): AnswerExplanation => {
  const count = formatNumber((total * parts) / wholeParts);
  if (isAngled) {
    const degreesPerChild = wholeParts / total;
    return {
      whyRight: `A whole pie is 360°. ${formatNumber(total)} children share it, so each child is 360° ÷ ${formatNumber(total)} = ${formatNumber(degreesPerChild)}°. The ${label} slice is ${formatNumber(parts)}°, and ${formatNumber(parts)} ÷ ${formatNumber(degreesPerChild)} = ${count} children.`,
      whyNot: `The slices are different sizes, so the children are not shared equally between them. Some of the other numbers belong to other slices, and an angle in degrees is not a number of children until you divide it by ${formatNumber(degreesPerChild)}.`,
    };
  }
  return {
    whyRight: `The pie has ${formatNumber(wholeParts)} equal parts, and ${formatNumber(total)} ÷ ${formatNumber(wholeParts)} = ${formatNumber(total / wholeParts)} children in each part. The ${label} slice is ${formatNumber(parts)} ${parts === 1 ? "part" : "parts"}, so ${formatNumber(parts)} × ${formatNumber(total / wholeParts)} = ${count}.`,
    whyNot: `The slices are different sizes, so the children are not shared equally between the animals. Some of the other numbers belong to other slices, or count the parts instead of the children.`,
  };
};

const buildPieQuestions = (
  { slices, wholeParts, total }: Pie,
  isAngled: boolean,
): ChartQuestion[] => {
  const picture: ChartPicture = { kind: "pie", slices, wholeParts, total };
  const countChildren = (parts: number) => (total * parts) / wholeParts;
  return slices.map(({ label, parts }) =>
    buildNumberQuestion(
      isAngled
        ? `The pie chart shows ${formatNumber(total)} children. The ${label} slice is ${formatNumber(parts)}°. How many children chose ${label}?`
        : `${formatNumber(total)} children chose a sea animal, and ${describeFractionOfPie(parts, wholeParts)} chose ${label}. How many children chose ${label}?`,
      picture,
      countChildren(parts),
      [
        ...slices.map((slice) => countChildren(slice.parts)),
        isAngled ? parts / 10 : parts,
        total / slices.length,
        countChildren(parts) + 2,
        countChildren(parts) - 2,
      ],
      "",
      explainPie(label, parts, wholeParts, total, isAngled),
    ),
  );
};

const crabNames = ["Sid", "Pip", "Kit", "Mo", "Bo"];

const shellHauls = [
  [4, 6, 8, 2],
  [5, 9, 7, 3],
  [10, 6, 8],
  [3, 7, 5, 9, 6],
  [12, 8, 10, 6],
  [9, 4, 5],
];

const sumValues = (values: readonly number[]) =>
  values.reduce((total, value) => total + value, 0);

const buildMeanQuestions = (values: readonly number[]): ChartQuestion[] => {
  const bars = buildBars(crabNames, values);
  const total = sumValues(values);
  const mean = total / values.length;
  const hidden = bars[bars.length - 1];
  return [
    buildNumberQuestion(
      "What is the mean number of shells each crab found?",
      buildBarChart(bars, 2),
      mean,
      [total, mean + 1, mean - 1, Math.max(...values), Math.min(...values)],
      "",
      {
        whyRight: `To find the mean, add up all the shells and share them equally. ${values.join(" + ")} = ${formatNumber(total)}, and ${formatNumber(total)} ÷ ${formatNumber(values.length)} crabs = ${formatNumber(mean)}.`,
        whyNot: `${formatNumber(total)} is the total before it is shared out. ${formatNumber(Math.max(...values))} is the most any crab found and ${formatNumber(Math.min(...values))} is the fewest. The mean is what each crab would have if they all had the same.`,
      },
    ),
    buildNumberQuestion(
      `The mean is ${formatNumber(mean)} shells. How many shells did ${hidden.label} find?`,
      buildBarChart(bars, 2, hidden.label),
      hidden.value,
      [
        mean,
        hidden.value + 1,
        hidden.value - 1,
        hidden.value + 2,
        total - hidden.value,
      ],
      "",
      {
        whyRight: `If the mean of ${formatNumber(values.length)} crabs is ${formatNumber(mean)}, the total is ${formatNumber(values.length)} × ${formatNumber(mean)} = ${formatNumber(total)}. The other crabs found ${formatNumber(total - hidden.value)} altogether, so ${hidden.label} found ${formatNumber(total)} − ${formatNumber(total - hidden.value)} = ${formatNumber(hidden.value)}.`,
        whyNot: `${formatNumber(total - hidden.value)} is what the other crabs found altogether. ${mean === hidden.value ? "" : `${formatNumber(mean)} is the mean, not what ${hidden.label} found. `}Any other number would make the total, and so the mean, come out differently.`,
      },
    ),
  ];
};

const buildYearSixQuestions = (
  difficulty: PictureQuestionDifficulty,
): ChartQuestion[] => {
  switch (difficulty) {
    case 1:
      return fractionPies.flatMap((pie) => buildPieQuestions(pie, false));
    case 2:
      return anglePies.flatMap((pie) => buildPieQuestions(pie, true));
    case 3:
      return shellHauls.flatMap(buildMeanQuestions);
  }
};

const yearBuilders: Record<
  ChartYear,
  (difficulty: PictureQuestionDifficulty) => ChartQuestion[]
> = {
  2: buildYearTwoQuestions,
  3: buildYearThreeQuestions,
  4: buildYearFourQuestions,
  5: buildYearFiveQuestions,
  6: buildYearSixQuestions,
};

export const buildChartQuestions = (
  year: ChartYear,
  difficulty: PictureQuestionDifficulty,
): ChartQuestion[] => yearBuilders[year](difficulty);
