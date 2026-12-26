import type { AnswerExplanation } from "./answer-explanations.js";
import {
  defineMusicGame,
  findChoiceCountFor,
  pickChoices,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type MusicDifficulty,
  type MusicQuestion,
} from "./music-game.js";
import type {
  BodyAction,
  ChoiceArt,
  MusicModel,
  SoundLength,
} from "./music-prompts.js";
import {
  buildClip,
  buildMelody,
  buildNote,
  buildRest,
  buildRhythmNotes,
  buildVoice,
  countRhythmBeats,
  isRhythmSyllable,
  legatoLength,
  listRhythmSounds,
  loudnessLevels,
  staccatoLength,
  type Instrument,
  type MusicClip,
  type MusicNote,
} from "./music-theory.js";
import {
  buildTune,
  takeBeats,
  traditionalTuneNames,
  traditionalTunes,
} from "./music-tunes.js";

export type UnexplainedQuestion = Omit<MusicQuestion, keyof AnswerExplanation>;

export const explainQuestion = (
  question: UnexplainedQuestion,
  whyRight: string,
  explainOthers: (others: string[]) => string,
): MusicQuestion => ({
  ...question,
  whyRight,
  whyNot: explainOthers(
    question.choices.filter((choice) => choice !== question.answer),
  ),
});

export const explainEach =
  (explainChoice: (choice: string) => string) =>
  (others: string[]): string =>
    others.map(explainChoice).join(" ");

export interface ChoiceLesson {
  whyRight: string;
  whenWrong: string;
  thisTime: string;
}

export const defineLessons = (
  lessons: Record<string, ChoiceLesson>,
): ReadonlyMap<string, ChoiceLesson> => new Map(Object.entries(lessons));

const findLesson = (
  lessons: ReadonlyMap<string, ChoiceLesson>,
  choice: string,
): ChoiceLesson => {
  const lesson = lessons.get(choice);
  if (lesson === undefined) {
    throw new RangeError(`There is no lesson about the choice "${choice}"`);
  }
  return lesson;
};

export const explainByLesson = (
  question: UnexplainedQuestion,
  lessons: ReadonlyMap<string, ChoiceLesson>,
): MusicQuestion => {
  const { whyRight, thisTime } = findLesson(lessons, question.answer);
  return explainQuestion(question, whyRight, (others) =>
    [
      ...others.map((choice) => findLesson(lessons, choice).whenWrong),
      thisTime,
    ].join(" "),
  );
};

const wordList = new Intl.ListFormat("en-GB", { type: "conjunction" });

export const joinWords = (words: readonly string[]): string =>
  wordList.format(words);

export const capitalise = (text: string): string =>
  text.charAt(0).toUpperCase() + text.slice(1);

export const listCounts = (total: number): string =>
  Array.from({ length: total }, (_, index) => String(index + 1)).join(", ");

export const explainOrder = (
  others: readonly string[],
  isBefore: (choice: string) => boolean,
  beforeReason: string,
  afterReason: string,
): string => {
  const describeGroup = (group: readonly string[], reason: string) =>
    group.length === 0
      ? []
      : [
          `${capitalise(joinWords(group))} ${group.length === 1 ? "is" : "are"} ${reason}`,
        ];
  return [
    ...describeGroup(others.filter(isBefore), beforeReason),
    ...describeGroup(
      others.filter((choice) => !isBefore(choice)),
      afterReason,
    ),
  ].join(" ");
};

export const findFirstDifference = (
  answer: readonly string[],
  other: readonly string[],
): number => answer.findIndex((part, index) => part !== other[index]);

export const placeWords = [
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
] as const;

export const explainRhythmCard =
  (answer: string) =>
  (choice: string): string => {
    const heard = answer.split(" ");
    const shown = choice.split(" ");
    const position = findFirstDifference(heard, shown);
    const beat =
      Math.round(countRhythmBeats(heard.slice(0, position).join(" "))) + 1;
    return `The card ${shown.join(", ")} has ${shown[position]} on beat ${String(beat)}, but the music had ${heard[position]} there.`;
  };

const buildTuneClip = (
  instrument: Instrument,
  tempo: number,
  largestBeats: number,
  random: () => number,
  loudness: number = loudnessLevels.forte,
): MusicClip =>
  buildClip({ tempo }, [
    buildVoice(
      instrument,
      takeBeats(
        buildTune(traditionalTunes[pickOne(traditionalTuneNames, random)], {
          loudness,
        }),
        largestBeats,
      ),
    ),
  ]);

const loudnessByDifficulty: Record<
  MusicDifficulty,
  { loud: number; quiet: number }
> = {
  1: { loud: 1, quiet: 0.1 },
  2: { loud: 0.86, quiet: 0.2 },
  3: { loud: 0.74, quiet: 0.3 },
};

const loudOrQuiet = ["loud", "quiet"] as const;

const isLoud = (choice: string) => choice === "loud";

const loudnessLessons = defineLessons({
  loud: {
    whyRight:
      "This music was big and strong. Loud sounds are like a big drum going boom.",
    whenWrong: "Loud music is big and strong, like a shout.",
    thisTime: "This music was big and strong, like a shout.",
  },
  quiet: {
    whyRight:
      "This music was soft and gentle. Quiet sounds are like a little tap on a drum.",
    whenWrong: "Quiet music is soft and small, like a whisper.",
    thisTime: "This music was soft, like a whisper.",
  },
});

export const bigDrumLittleDrum = defineMusicGame({
  gameType: "big-drum-little-drum",
  title: "Big drum, little drum",
  skillId: "music.loud-and-quiet",
  instruction: "Loud? Tap the big drum. Quiet? The little drum.",
  hint: "Not quite. Listen again: is it big and booming, or soft and gentle?",
  hintKind: "listen",
  labelStyle: "caption",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(loudOrQuiet, random);
    const loudness = loudnessByDifficulty[difficulty][answer];
    const isDrummed = difficulty === 1;
    const clip = isDrummed
      ? buildClip({ tempo: 96 }, [
          buildVoice(
            "hand-drum",
            buildRhythmNotes("ta ta ti-ti ta", [], { loudness }),
          ),
        ])
      : buildTuneClip(
          pickOne(
            difficulty === 2
              ? ["piano", "xylophone", "recorder"]
              : ["trumpet", "violin", "piano", "flute"],
            random,
          ),
          112,
          6,
          random,
          loudness,
        );
    return explainByLesson(
      {
        prompt: {
          ask: "Loud or quiet?",
          clips: [clip],
          stage: isDrummed
            ? { kind: "drum", beatLamps: 0 }
            : { kind: "gramophone" },
        },
        choices: [...loudOrQuiet],
        answer,
      },
      loudnessLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "model",
    model: isLoud(choice) ? "big-drum" : "little-drum",
  }),
  describeChoice: (choice) =>
    isLoud(choice) ? "Loud: the big drum" : "Quiet: the little drum",
  findChoiceSound: (choice) =>
    buildClip({ tempo: 100 }, [
      buildVoice(
        "hand-drum",
        buildRhythmNotes("ta ta", [], {
          loudness: isLoud(choice) ? 1 : 0.1,
        }),
      ),
    ]),
});

const tempoByDifficulty: Record<
  MusicDifficulty,
  { fast: number; slow: number }
> = {
  1: { fast: 168, slow: 56 },
  2: { fast: 148, slow: 70 },
  3: { fast: 132, slow: 82 },
};

const fastOrSlow = ["fast", "slow"] as const;

const speedLessons = defineLessons({
  fast: {
    whyRight:
      "The notes came quickly, one after another. Fast music runs along like a hare.",
    whenWrong: "Fast music rushes along, like a hare running.",
    thisTime: "These notes hurried along, like running feet.",
  },
  slow: {
    whyRight:
      "The notes took their time. Slow music strolls along like a tortoise.",
    whenWrong: "Slow music takes its time, like a tortoise walking.",
    thisTime: "These notes took their time, like a slow walk.",
  },
});

export const hareAndTortoise = defineMusicGame({
  gameType: "hare-and-tortoise",
  title: "The hare and the tortoise",
  skillId: "music.fast-and-slow",
  instruction: "Is the music fast like the hare, or slow?",
  hint: "Not quite. Tap your knee in time with the music. Is your hand rushing or strolling?",
  hintKind: "listen",
  labelStyle: "caption",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(fastOrSlow, random);
    const tempo = tempoByDifficulty[difficulty][answer];
    return explainByLesson(
      {
        prompt: {
          ask: "Fast or slow?",
          clips: [
            buildTuneClip(
              pickOne(["piano", "xylophone", "flute", "marimba"], random),
              tempo,
              answer === "fast" ? 12 : 6,
              random,
            ),
          ],
          stage: { kind: "gramophone" },
        },
        choices: [...fastOrSlow],
        answer,
      },
      speedLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "model",
    model: choice === "fast" ? "hare" : "tortoise",
  }),
  describeChoice: (choice) =>
    choice === "fast" ? "Fast: the hare" : "Slow: the tortoise",
});

const highOrLow = ["high", "low"] as const;

const pitchRanges: Record<
  MusicDifficulty,
  { high: [number, number]; low: [number, number] }
> = {
  1: { high: [84, 91], low: [36, 43] },
  2: { high: [72, 79], low: [48, 55] },
  3: { high: [72, 79], low: [48, 55] },
};

const motifSteps = [
  [0, 2, 4],
  [4, 2, 0],
  [0, 4, 7],
  [7, 4, 0],
  [0, 0, 4],
] as const;

const pitchLessons = defineLessons({
  high: {
    whyRight:
      "The notes were light and thin. High sounds are like a bird singing.",
    whenWrong: "High sounds are light and thin, like a bird singing.",
    thisTime: "These notes were light and thin.",
  },
  low: {
    whyRight:
      "The notes were deep and rumbly. Low sounds are like a bear growling.",
    whenWrong: "Low sounds are deep and rumbly, like a bear growling.",
    thisTime: "These notes were deep and rumbly.",
  },
});

export const birdOrBear = defineMusicGame({
  gameType: "bird-or-bear",
  title: "Bird or bear?",
  skillId: "music.high-and-low",
  instruction: "High sound? Tap the bird. Low sound? The bear.",
  hint: "Not quite. High sounds are thin and squeaky, low sounds are deep and growly. Listen again.",
  hintKind: "listen",
  labelStyle: "caption",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(highOrLow, random);
    const [lowest, highest] = pitchRanges[difficulty][answer];
    const start = pickWholeNumber(lowest, highest, random);
    const pitches =
      difficulty === 3
        ? pickOne(motifSteps, random).map((step) => start + step)
        : [start, start, start];
    return explainByLesson(
      {
        prompt: {
          ask: "High or low?",
          clips: [
            buildClip({ tempo: 90 }, [
              buildVoice(
                pickOne(["piano", "marimba"], random),
                buildMelody(pitches),
              ),
            ]),
          ],
          stage: { kind: "keyboard", lowest: "C2", highest: "C7", marked: [] },
        },
        choices: [...highOrLow],
        answer,
      },
      pitchLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "model",
    model: choice === "high" ? "bird" : "bear",
  }),
  describeChoice: (choice) =>
    choice === "high" ? "High: the bird" : "Low: the bear",
  findChoiceSound: (choice) =>
    buildClip({ tempo: 90 }, [
      buildVoice("piano", buildMelody([choice === "high" ? 86 : 38])),
    ]),
});

const beatCountRanges: Record<
  MusicDifficulty,
  { fewest: number; most: number; tempo: number }
> = {
  1: { fewest: 2, most: 5, tempo: 80 },
  2: { fewest: 3, most: 7, tempo: 96 },
  3: { fewest: 4, most: 9, tempo: 116 },
};

export const drumBeatCounter = defineMusicGame({
  gameType: "drum-beat-counter",
  title: "Drum beat counter",
  skillId: "music.steady-beat",
  instruction: "Count the drum beats, then tap the number.",
  hint: "Not quite. Count out loud with each beat of the drum, then have another go.",
  hintKind: "listen",
  labelStyle: "inside",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const { fewest, most, tempo } = beatCountRanges[difficulty];
    const count = pickWholeNumber(fewest, most, random);
    const nearby = Array.from({ length: 5 }, (_, offset) => count - 2 + offset)
      .filter((candidate) => candidate >= 1)
      .map(String);
    return explainQuestion(
      {
        prompt: {
          ask: "How many beats?",
          clips: [
            buildClip({ tempo }, [
              buildVoice(
                "hand-drum",
                Array.from({ length: count }, () => buildNote([], 1)),
              ),
            ]),
          ],
          stage: { kind: "drum", beatLamps: 0 },
        },
        choices: pickChoices(String(count), nearby, random),
        answer: String(count),
      },
      `Say one number for each drum beat: ${listCounts(count)}. The last number tells you how many beats.`,
      (others) =>
        explainOrder(
          others,
          (choice) => Number(choice) < count,
          "too few. The drum kept going after that.",
          "too many. The drum had already stopped.",
        ),
    );
  },
  describeChoice: (choice) => `${choice} beats`,
});

const bodyActionInstruments: Record<BodyAction, Instrument> = {
  clap: "clap",
  stamp: "stamp",
  click: "click",
};

const buildActionClip = (actions: readonly BodyAction[]): MusicClip =>
  buildClip(
    { tempo: 92 },
    (["clap", "stamp", "click"] as const)
      .filter((action) => actions.includes(action))
      .map((action) =>
        buildVoice(
          bodyActionInstruments[action],
          actions.map((played) =>
            played === action ? buildNote([], 1) : buildRest(1),
          ),
        ),
      ),
  );

const readActions = (choice: string): BodyAction[] =>
  choice
    .split(" ")
    .flatMap((word) =>
      word === "clap" || word === "stamp" || word === "click" ? [word] : [],
    );

const buildActionPattern = (
  length: number,
  palette: readonly BodyAction[],
  random: () => number,
): BodyAction[] => Array.from({ length }, () => pickOne(palette, random));

const changeOneAction = (
  actions: readonly BodyAction[],
  palette: readonly BodyAction[],
  random: () => number,
): BodyAction[] => {
  const position = pickWholeNumber(0, actions.length - 1, random);
  const others = palette.filter((action) => action !== actions[position]);
  return actions.map((action, index) =>
    index === position ? pickOne(others, random) : action,
  );
};

const actionPatternLengths: Record<MusicDifficulty, number> = {
  1: 3,
  2: 4,
  3: 4,
};

const explainPatternCard =
  (answer: string) =>
  (choice: string): string => {
    const heard = answer.split(" ");
    const shown = choice.split(" ");
    const position = findFirstDifference(heard, shown);
    const place = placeWords[position];
    return `The card ${shown.join(", ")} has the wrong ${place} sound. The ${place} sound was ${heard[position]}.`;
  };

export const clapStampClick = defineMusicGame({
  gameType: "clap-stamp-click",
  title: "Clap, stamp, click",
  skillId: "music.body-percussion-patterns",
  instruction: "Listen to the pattern, then find its picture.",
  hint: "Not quite. Copy the pattern with your own hands and feet, then look again.",
  hintKind: "listen",
  labelStyle: "hidden",
  buildQuestion: (difficulty, random) => {
    const palette: readonly BodyAction[] =
      difficulty === 1 ? ["clap", "stamp"] : ["clap", "stamp", "click"];
    const length = actionPatternLengths[difficulty];
    const answerActions = buildActionPattern(length, palette, random);
    const answer = answerActions.join(" ");
    const distractors = new Set<string>();
    for (let attempt = 0; distractors.size < 2 && attempt < 40; attempt++) {
      const candidate = (
        difficulty === 3
          ? changeOneAction(answerActions, palette, random)
          : buildActionPattern(length, palette, random)
      ).join(" ");
      if (candidate !== answer) {
        distractors.add(candidate);
      }
    }
    return explainQuestion(
      {
        prompt: {
          ask: "Which pattern did you hear?",
          clips: [buildActionClip(answerActions)],
          stage: { kind: "gramophone" },
        },
        choices: shuffleValues([answer, ...distractors], random),
        answer,
      },
      `The sounds went ${answerActions.join(", ")}. This card shows them in the same order.`,
      explainEach(explainPatternCard(answer)),
    );
  },
  findChoiceArt: (choice) => ({
    kind: "card",
    face: { kind: "actions", actions: readActions(choice) },
  }),
  describeChoice: (choice) => readActions(choice).join(", "),
  findChoiceSound: (choice) => buildActionClip(readActions(choice)),
});

interface PercussionChoice {
  instrument: Instrument;
  model: MusicModel;
}

const percussionChoices = new Map<string, PercussionChoice>(
  Object.entries({
    drum: { instrument: "hand-drum", model: "big-drum" },
    triangle: { instrument: "triangle", model: "triangle" },
    maracas: { instrument: "maracas", model: "maracas" },
    woodblock: { instrument: "woodblock", model: "woodblock" },
    tambourine: { instrument: "tambourine", model: "tambourine" },
    cymbal: { instrument: "cymbal", model: "cymbal" },
  }),
);

const drumChoice: PercussionChoice = {
  instrument: "hand-drum",
  model: "big-drum",
};

const percussionPools: Record<MusicDifficulty, string[]> = {
  1: ["drum", "triangle", "maracas", "woodblock"],
  2: ["drum", "triangle", "maracas", "woodblock", "tambourine"],
  3: ["drum", "triangle", "maracas", "woodblock", "tambourine", "cymbal"],
};

const findPercussion = (choice: string): PercussionChoice =>
  percussionChoices.get(choice) ?? drumChoice;

const buildPercussionClip = (choice: string): MusicClip =>
  buildClip({ tempo: 100 }, [
    buildVoice(
      findPercussion(choice).instrument,
      buildRhythmNotes("ta ti-ti ta ta"),
    ),
  ]);

const percussionLessons = defineLessons({
  drum: {
    whyRight:
      "That deep boom is a drum. You hit its tight skin to make the sound.",
    whenWrong: "A drum goes boom.",
    thisTime: "This sound was a deep boom.",
  },
  triangle: {
    whyRight:
      "That bright ting is a triangle. It is made of metal, so it rings.",
    whenWrong: "A triangle goes ting and rings.",
    thisTime: "This sound was a bright ting.",
  },
  maracas: {
    whyRight:
      "That swishy shake is the maracas. Little beads rattle around inside them.",
    whenWrong: "Maracas make a swishy shake.",
    thisTime: "This sound was a swishy shake.",
  },
  woodblock: {
    whyRight: "That short tock is a woodblock. You tap a hollow block of wood.",
    whenWrong: "A woodblock goes tock.",
    thisTime: "This sound was a short tock.",
  },
  tambourine: {
    whyRight:
      "That jingle is a tambourine. It has little metal discs around its edge.",
    whenWrong: "A tambourine jingles.",
    thisTime: "This sound was a jingle.",
  },
  cymbal: {
    whyRight:
      "That big crash is a cymbal. It is a round metal plate that you hit.",
    whenWrong: "A cymbal goes crash.",
    thisTime: "This sound was a splashy crash.",
  },
});

export const percussionDetective = defineMusicGame({
  gameType: "percussion-detective",
  title: "Percussion detective",
  skillId: "music.untuned-percussion",
  instruction: "Which instrument is playing?",
  hint: "Not quite. Is it a boom, a ting, a shake or a tock? Listen again.",
  hintKind: "listen",
  labelStyle: "caption",
  buildQuestion: (difficulty, random) => {
    const pool = percussionPools[difficulty];
    const answer = pickOne(pool, random);
    return explainByLesson(
      {
        prompt: {
          ask: "Which instrument?",
          clips: [buildPercussionClip(answer)],
          stage: { kind: "gramophone" },
        },
        choices: pickChoices(answer, pool, random),
        answer,
      },
      percussionLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "model",
    model: findPercussion(choice).model,
  }),
  findChoiceSound: buildPercussionClip,
});

interface AnimalTheme {
  model: MusicModel;
  build: () => MusicClip;
}

const animalThemes = new Map<string, AnimalTheme>(
  Object.entries({
    elephant: {
      model: "elephant",
      build: () =>
        buildClip({ tempo: 72 }, [
          buildVoice("tuba", buildTune("C2:2 G2 G2 C2:2 G2 G2")),
        ]),
    },
    bird: {
      model: "bird",
      build: () =>
        buildClip({ tempo: 132 }, [
          buildVoice(
            "flute",
            buildTune(
              "C6:0.25 D6:0.25 C6:0.25 D6:0.25 G6:0.5 E6:0.5 C6:0.25 D6:0.25 C6:0.25 D6:0.25 A6:1",
            ),
          ),
        ]),
    },
    snake: {
      model: "snake",
      build: () =>
        buildClip({ tempo: 84 }, [
          buildVoice(
            "clarinet",
            buildTune("E3 F3 F#3 G3 F#3 F3 E3 D#3:2", {
              length: legatoLength,
              loudness: loudnessLevels.piano,
            }),
          ),
        ]),
    },
    kangaroo: {
      model: "kangaroo",
      build: () =>
        buildClip({ tempo: 120 }, [
          buildVoice(
            "piano",
            buildTune("C4 C5 G4 G5 E4 E5 C5:2", { length: staccatoLength }),
          ),
        ]),
    },
  }),
);

const animalNames = [...animalThemes.keys()];
const elephantTheme: AnimalTheme = {
  model: "elephant",
  build: () =>
    buildClip({ tempo: 72 }, [buildVoice("tuba", buildTune("C2:2 G2 G2"))]),
};

const findAnimal = (choice: string): AnimalTheme =>
  animalThemes.get(choice) ?? elephantTheme;

const animalLessons = defineLessons({
  elephant: {
    whyRight:
      "The notes are low, slow and heavy. They stomp along like an elephant's big feet.",
    whenWrong: "An elephant's music is low and heavy.",
    thisTime: "This music stomped slowly along.",
  },
  bird: {
    whyRight:
      "The notes are high and quick. They flutter about like a little bird.",
    whenWrong: "A bird's music is high and fluttery.",
    thisTime: "This music was high and fluttered about.",
  },
  snake: {
    whyRight:
      "The notes are quiet and slide along with no gaps. A snake slithers just like that.",
    whenWrong: "A snake's music is quiet and slides along.",
    thisTime: "This music slid smoothly along.",
  },
  kangaroo: {
    whyRight:
      "The notes jump up and down with little gaps. They hop like a kangaroo.",
    whenWrong: "A kangaroo's music hops up and down.",
    thisTime: "This music hopped up and down.",
  },
});

export const carnivalOfTheAnimals = defineMusicGame({
  gameType: "carnival-of-the-animals",
  title: "Carnival of the animals",
  skillId: "music.music-describes-animals",
  instruction: "Which animal does the music sound like?",
  hint: "Not quite. Think about how the animal moves, then listen again.",
  hintKind: "listen",
  labelStyle: "caption",
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(animalNames, random);
    return explainByLesson(
      {
        prompt: {
          ask: "Which animal?",
          clips: [findAnimal(answer).build()],
          stage: { kind: "gramophone" },
        },
        choices: pickChoices(
          answer,
          animalNames,
          random,
          findChoiceCountFor(difficulty),
        ),
        answer,
      },
      animalLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "model",
    model: findAnimal(choice).model,
  }),
  findChoiceSound: (choice) => findAnimal(choice).build(),
});

const isSoundLength = (word: string): word is SoundLength =>
  word === "long" || word === "short";

const readLengths = (choice: string): SoundLength[] =>
  choice.split(" ").filter(isSoundLength);

const buildLengthsClip = (
  lengths: readonly SoundLength[],
  instrument: Instrument,
): MusicClip =>
  buildClip({ tempo: 80 }, [
    buildVoice(
      instrument,
      lengths.map((length) =>
        length === "long"
          ? buildNote([67], 2.5, { length: legatoLength })
          : buildNote([67], 1, { length: staccatoLength }),
      ),
    ),
  ]);

const listLengthPatterns = (soundCount: number): string[] =>
  Array.from({ length: 2 ** soundCount }, (_, pattern) =>
    Array.from({ length: soundCount }, (_unused, position) =>
      (pattern >> (soundCount - 1 - position)) % 2 === 0 ? "long" : "short",
    ).join(" "),
  );

const soundLengthLessons = defineLessons({
  long: {
    whyRight:
      "The sound kept going, like a long hum. That makes it a long sound.",
    whenWrong: "A long sound keeps going, like a hum.",
    thisTime: "This sound kept going.",
  },
  short: {
    whyRight:
      "The sound stopped straight away, like a pop. That makes it a short sound.",
    whenWrong: "A short sound stops straight away, like a pop.",
    thisTime: "This sound stopped straight away.",
  },
});

export const longAndShort = defineMusicGame({
  gameType: "long-and-short",
  title: "Long and short sounds",
  skillId: "music.long-and-short",
  instruction: "Are the sounds long or short?",
  hint: "Not quite. Hum along with each sound. Do you run out of time or stop straight away?",
  hintKind: "listen",
  labelStyle: "hidden",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const patterns = listLengthPatterns(difficulty);
    const answer = pickOne(patterns, random);
    const question: UnexplainedQuestion = {
      prompt: {
        ask: difficulty === 1 ? "Long or short?" : "Which sounds did you hear?",
        clips: [
          buildLengthsClip(
            readLengths(answer),
            pickOne(["recorder", "voice", "violin", "flute"], random),
          ),
        ],
        stage: { kind: "gramophone" },
      },
      choices: pickChoices(answer, patterns, random),
      answer,
    };
    return difficulty === 1
      ? explainByLesson(question, soundLengthLessons)
      : explainQuestion(
          question,
          `The sounds went ${readLengths(answer).join(", ")}. Long sounds keep going. Short sounds stop straight away.`,
          explainEach(explainPatternCard(answer)),
        );
  },
  findChoiceArt: (choice) => ({
    kind: "card",
    face: { kind: "lengths", lengths: readLengths(choice) },
  }),
  describeChoice: (choice) => readLengths(choice).join(", "),
  findChoiceSound: (choice) =>
    buildLengthsClip(readLengths(choice), "recorder"),
});

const sameOrDifferent = ["same", "different"] as const;

const changeOnePitch = (
  notes: readonly MusicNote[],
  smallestShift: number,
  largestShift: number,
  random: () => number,
): MusicNote[] => {
  const sounding = notes.flatMap((note, index) => (note.isRest ? [] : [index]));
  const changed = pickOne(sounding.slice(1), random);
  const shift =
    pickWholeNumber(smallestShift, largestShift, random) *
    pickOne([-1, 1], random);
  return notes.map((note, index) =>
    index === changed
      ? { ...note, pitches: note.pitches.map((pitch) => pitch + shift) }
      : note,
  );
};

const buildEchoTune = (random: () => number): MusicNote[] =>
  takeBeats(
    buildTune(traditionalTunes[pickOne(traditionalTuneNames, random)]),
    5,
  );

const addUpPitches = (notes: readonly MusicNote[]): number =>
  notes
    .flatMap(({ pitches }) => pitches)
    .reduce((total, pitch) => total + pitch, 0);

const explainEcho = (
  call: readonly MusicNote[],
  echo: readonly MusicNote[],
): AnswerExplanation => {
  const change = addUpPitches(echo) - addUpPitches(call);
  if (change === 0) {
    return {
      whyRight:
        "Every note in the echo matched the first tune. Matching notes make the same tune.",
      whyNot:
        "Different means a note has changed. No notes changed here. The echo was only a bit softer.",
    };
  }
  const moved = change > 0 ? "higher" : "lower";
  return {
    whyRight: `One note was ${moved} in the echo. That changed the tune, so it was different.`,
    whyNot: `Same means every note matches. Most notes did match, but one went ${moved}.`,
  };
};

export const echoMountain = defineMusicGame({
  gameType: "echo-mountain",
  title: "Echo mountain",
  skillId: "music.same-or-different",
  instruction: "Is the echo the same tune, or different?",
  hint: "Not quite. Hum the first tune, then hum the echo. Did anything change?",
  hintKind: "listen",
  labelStyle: "caption",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(sameOrDifferent, random);
    const call = buildEchoTune(random);
    const shifts: Record<MusicDifficulty, [number, number]> = {
      1: [5, 7],
      2: [3, 5],
      3: [1, 2],
    };
    const [smallestShift, largestShift] = shifts[difficulty];
    const echo =
      answer === "same"
        ? call
        : changeOnePitch(call, smallestShift, largestShift, random);
    const instrument = pickOne<Instrument>(
      ["piano", "xylophone", "recorder"],
      random,
    );
    return {
      prompt: {
        ask: "Same or different?",
        clips: [
          buildClip({ tempo: 108 }, [buildVoice(instrument, call)]),
          buildClip({ tempo: 108 }, [
            buildVoice(instrument, echo, { loudness: 0.8 }),
          ]),
        ],
        stage: { kind: "gramophone" },
      },
      choices: [...sameOrDifferent],
      answer,
      ...explainEcho(call, echo),
    };
  },
  findChoiceArt: (choice): ChoiceArt => ({
    kind: "card",
    face: {
      kind: "picture",
      icon: choice === "same" ? "same" : "different",
    },
  }),
});

const directions = ["up", "down", "stay"] as const;

const directionModels: Record<(typeof directions)[number], MusicModel> = {
  up: "stairs-up",
  down: "stairs-down",
  stay: "flat-path",
};

const isDirection = (value: string): value is (typeof directions)[number] =>
  directions.some((direction) => direction === value);

const majorScale = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79];

const buildDirectionPitches = (
  direction: (typeof directions)[number],
  noteCount: number,
  hasLeaps: boolean,
  random: () => number,
): number[] => {
  const largestStep = hasLeaps ? 2 : 1;
  const steps = Array.from({ length: noteCount - 1 }, () =>
    pickWholeNumber(1, largestStep, random),
  );
  const climb = steps.reduce((total, step) => total + step, 0);
  if (direction === "stay") {
    const pitch = pickOne(majorScale.slice(0, 8), random);
    return Array.from({ length: noteCount }, () => pitch);
  }
  const startIndex =
    direction === "up"
      ? pickWholeNumber(0, majorScale.length - 1 - climb, random)
      : pickWholeNumber(climb, majorScale.length - 1, random);
  let index = startIndex;
  return [
    majorScale[startIndex],
    ...steps.map((step) => {
      index += direction === "up" ? step : -step;
      return majorScale[index];
    }),
  ];
};

const directionLessons = defineLessons({
  up: {
    whyRight:
      "Each note was higher than the last one. The tune climbed, like feet going up stairs.",
    whenWrong: "Up means each note gets higher.",
    thisTime: "These notes got higher and higher.",
  },
  down: {
    whyRight:
      "Each note was lower than the last one. The tune went down, like feet going down stairs.",
    whenWrong: "Down means each note gets lower.",
    thisTime: "These notes got lower and lower.",
  },
  stay: {
    whyRight:
      "Every note was the same. The tune stayed level, like a flat path.",
    whenWrong: "Stay means every note is the same.",
    thisTime: "These notes never moved.",
  },
});

export const upDownOrStay = defineMusicGame({
  gameType: "up-down-or-stay",
  title: "Up, down or stay?",
  skillId: "music.melody-direction",
  instruction: "Does the tune go up, down, or stay?",
  hint: "Not quite. Move your hand up or down with each note, then listen again.",
  hintKind: "listen",
  labelStyle: "caption",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(directions, random);
    const pitches = buildDirectionPitches(
      answer,
      difficulty + 2,
      difficulty === 3,
      random,
    );
    return explainByLesson(
      {
        prompt: {
          ask: "Up, down or stay?",
          clips: [
            buildClip({ tempo: 96 }, [
              buildVoice(
                pickOne(["piano", "xylophone", "glockenspiel"], random),
                buildMelody(pitches),
              ),
            ]),
          ],
          stage: { kind: "keyboard", lowest: "C4", highest: "G5", marked: [] },
        },
        choices: [...directions],
        answer,
      },
      directionLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "model",
    model: isDirection(choice) ? directionModels[choice] : "flat-path",
  }),
});

interface Chant {
  words: string;
  rhythm: string;
}

const twoBeatChants: readonly Chant[] = [
  { words: "Big drum", rhythm: "ta ta" },
  { words: "Tick tock", rhythm: "ta ta" },
  { words: "Jel-ly bean", rhythm: "ti-ti ta" },
  { words: "Hon-ey bee", rhythm: "ti-ti ta" },
  { words: "Red ap-ple", rhythm: "ta ti-ti" },
  { words: "Blue pen-cil", rhythm: "ta ti-ti" },
  { words: "Cat-er-pil-lar", rhythm: "ti-ti ti-ti" },
  { words: "Wa-ter-mel-on", rhythm: "ti-ti ti-ti" },
];

const fourBeatChants: readonly Chant[] = [
  { words: "Hot cross buns", rhythm: "ta ta ta sh" },
  { words: "Pease por-ridge hot", rhythm: "ta ti-ti ta sh" },
  { words: "Jel-ly on a plate", rhythm: "ti-ti ti-ti ta sh" },
  { words: "Rain, rain, go a-way", rhythm: "ta ta ti-ti ta" },
  { words: "Snail, snail, go a-round", rhythm: "ta ta ti-ti ta" },
  { words: "Two lit-tle dick-y birds", rhythm: "ta ti-ti ti-ti ta" },
  { words: "Cob-bler, cob-bler, mend my shoe", rhythm: "ti-ti ti-ti ti-ti ta" },
  { words: "Bounce high, bounce low", rhythm: "ta ta ta ta" },
  { words: "Star light, star bright", rhythm: "ta ta ta ta" },
  { words: "Ted-dy bear, ted-dy bear", rhythm: "ti-ti ta ti-ti ta" },
  { words: "En-gine, en-gine, num-ber nine", rhythm: "ti-ti ti-ti ti-ti ta" },
  { words: "Once I caught a fish a-live", rhythm: "ti-ti ti-ti ti-ti ta" },
];

const chantsByWords = new Map(
  [...twoBeatChants, ...fourBeatChants].map((chant) => [chant.words, chant]),
);

const listChantSyllables = (words: string): string[] =>
  words
    .split(/[\s-]+/)
    .map((syllable) => syllable.replaceAll(/[^A-Za-z']/g, ""))
    .filter((syllable) => syllable !== "");

const isChantRhythm = (choice: string): boolean =>
  choice.split(" ").every(isRhythmSyllable);

const soPitch = 67;
const miPitch = 64;

const buildChantedClip = (rhythm: string): MusicClip =>
  buildClip({ tempo: 96 }, [
    buildVoice(
      "voice",
      listRhythmSounds(rhythm).map(({ beats, isRest }, index) =>
        isRest
          ? buildRest(beats)
          : buildNote([index % 2 === 0 ? soPitch : miPitch], beats),
      ),
    ),
  ]);

const buildClappedClip = (rhythm: string, tempo: number): MusicClip =>
  buildClip({ tempo }, [buildVoice("clap", buildRhythmNotes(rhythm))]);

const pickChantsWithDifferentRhythms = (
  answer: Chant,
  pool: readonly Chant[],
  count: number,
  random: () => number,
): Chant[] =>
  shuffleValues(pool, random).reduce(
    (picked, chant) =>
      picked.length < count &&
      picked.every(({ rhythm }) => rhythm !== chant.rhythm)
        ? [...picked, chant]
        : picked,
    [answer],
  );

const chantTempos: Record<MusicDifficulty, number> = { 1: 84, 2: 96, 3: 96 };

const nameChant = (words: string): string => `"${words.replaceAll("-", "")}"`;

const explainChantWords =
  (soundCount: number) =>
  (words: string): string => {
    const claps = listChantSyllables(words).length;
    return claps === soundCount
      ? `${nameChant(words)} has ${String(claps)} claps too, but the quick and slow ones do not match the music.`
      : `${nameChant(words)} has ${String(claps)} claps, which is too ${claps < soundCount ? "few" : "many"}.`;
  };

const chantSyllableMeanings = new Map(
  Object.entries({
    ta: "Ta is one sound.",
    "ti-ti": "Ti-ti is two quick sounds.",
    sh: "Sh is a quiet beat.",
  }),
);

const explainChantRhythm = (rhythm: string): string => {
  const syllables = rhythm.split(" ");
  return [
    `The words go ${syllables.join(", ")}.`,
    ...[...chantSyllableMeanings].flatMap(([syllable, meaning]) =>
      syllables.includes(syllable) ? [meaning] : [],
    ),
  ].join(" ");
};

const explainChantCard =
  (answer: string) =>
  (choice: string): string => {
    const spoken = answer.split(" ");
    const shown = choice.split(" ");
    const position = findFirstDifference(spoken, shown);
    return `The card ${shown.join(", ")} has ${shown[position]} on beat ${String(position + 1)}. The words have ${spoken[position]} there.`;
  };

export const chantAlong = defineMusicGame({
  gameType: "chant-along",
  title: "Chant along",
  skillId: "music.chants-and-rhymes",
  instruction: "Listen carefully, then tap your answer.",
  hint: "Not quite. Say the words and clap once for every syllable, then listen again.",
  hintKind: "listen",
  labelStyle: "hidden",
  buildQuestion: (difficulty, random) => {
    const pool = difficulty === 1 ? twoBeatChants : fourBeatChants;
    const chant = pickOne(pool, random);
    const choiceChants = pickChantsWithDifferentRhythms(
      chant,
      pool,
      difficulty === 3 ? 4 : findChoiceCountFor(difficulty),
      random,
    );
    const chantSyllables = listChantSyllables(chant.words);
    if (difficulty === 3) {
      return explainQuestion(
        {
          prompt: {
            ask: "Which rhythm matches the chant?",
            clips: [buildChantedClip(chant.rhythm)],
            stage: {
              kind: "chant-stones",
              rhythm: chant.rhythm,
              syllables: chantSyllables,
            },
          },
          choices: shuffleValues(
            choiceChants.map(({ rhythm }) => rhythm),
            random,
          ),
          answer: chant.rhythm,
        },
        explainChantRhythm(chant.rhythm),
        explainEach(explainChantCard(chant.rhythm)),
      );
    }
    return explainQuestion(
      {
        prompt: {
          ask: "Which words fit the claps?",
          clips: [buildClappedClip(chant.rhythm, chantTempos[difficulty])],
          stage: { kind: "chant-stones", rhythm: chant.rhythm, syllables: [] },
        },
        choices: shuffleValues(
          choiceChants.map(({ words }) => words),
          random,
        ),
        answer: chant.words,
      },
      `Clap once for each part of the words: ${chantSyllables.join(", ")}. That makes ${String(chantSyllables.length)} claps, just like the music.`,
      explainEach(explainChantWords(chantSyllables.length)),
    );
  },
  findChoiceArt: (choice) => ({
    kind: "card",
    face: isChantRhythm(choice)
      ? { kind: "rhythm", rhythm: choice }
      : { kind: "word", lines: [choice] },
  }),
  describeChoice: (choice) =>
    isChantRhythm(choice)
      ? `the rhythm ${choice}`
      : `the words ${choice.replaceAll("-", "")}`,
  findChoiceSound: (choice) => {
    if (isChantRhythm(choice)) {
      return buildClappedClip(choice, chantTempos[3]);
    }
    const chant = chantsByWords.get(choice);
    return chant === undefined ? undefined : buildChantedClip(chant.rhythm);
  },
});

export const yearOneMusicGames = [
  bigDrumLittleDrum,
  hareAndTortoise,
  birdOrBear,
  drumBeatCounter,
  clapStampClick,
  percussionDetective,
  carnivalOfTheAnimals,
  longAndShort,
  echoMountain,
  upDownOrStay,
  chantAlong,
] as const;
