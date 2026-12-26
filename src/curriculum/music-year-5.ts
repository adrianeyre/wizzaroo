import {
  defineMusicGame,
  findChoiceCountFor,
  pickChoices,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type MusicDifficulty,
} from "./music-game.js";
import type { StaffChord } from "./music-prompts.js";
import {
  bluesScaleSteps,
  buildChord,
  buildClip,
  buildMelody,
  buildMelodyOf,
  buildNote,
  buildRest,
  buildRhythmClip,
  buildRhythmNotes,
  buildScale,
  buildVoice,
  countRhythmBeats,
  legatoLength,
  listRhythmSounds,
  loudnessLevels,
  majorScaleSteps,
  majorTriadSteps,
  minorScaleSteps,
  nameNoteOf,
  pentatonicScaleSteps,
  type Instrument,
  type MusicClip,
  type MusicNote,
} from "./music-theory.js";
import {
  buildTune,
  type ComposerThemeName,
  composerThemes,
  takeBeats,
} from "./music-tunes.js";
import {
  capitalise,
  defineLessons,
  explainByLesson,
  explainEach,
  explainOrder,
  explainQuestion,
  explainRhythmCard,
  joinWords,
  placeWords,
} from "./music-year-1.js";
import { addUpRhythm } from "./music-year-4.js";

const fillRhythmPieces = (
  firstPieces: readonly string[],
  pieces: readonly string[],
  totalBeats: number,
  random: () => number,
): string[] => {
  const filled = [...firstPieces];
  let remainingBeats =
    totalBeats -
    firstPieces.reduce((total, piece) => total + countRhythmBeats(piece), 0);
  while (remainingBeats > 0) {
    const fitting = pieces.filter(
      (piece) => countRhythmBeats(piece) <= remainingBeats,
    );
    const piece = pickOne(fitting, random);
    filled.push(piece);
    remainingBeats -= countRhythmBeats(piece);
  }
  return filled;
};

const describeRhythm = (rhythm: string) => rhythm.split(" ").join(", ");

const dottedRhythmPieces: Record<
  MusicDifficulty,
  { dotted: string[]; plain: string[] }
> = {
  1: { dotted: ["ta-i-ti"], plain: ["ta", "ta-a"] },
  2: { dotted: ["ta-i-ti", "tim-ka"], plain: ["ta", "ti-ti", "ta-a"] },
  3: { dotted: ["ta-i-ti", "tim-ka"], plain: ["ta", "ti-ti", "ta-a"] },
};

const evenVersionsOfDottedFigures = new Map(
  Object.entries({ "ta-i-ti": "ta ti-ti", "tim-ka": "ti-ti" }),
);

const dottedRhythmBeats = 4;

const buildDottedRhythm = (
  difficulty: MusicDifficulty,
  random: () => number,
): string => {
  const { dotted, plain } = dottedRhythmPieces[difficulty];
  return shuffleValues(
    fillRhythmPieces(
      [pickOne(dotted, random)],
      [...dotted, ...plain],
      dottedRhythmBeats,
      random,
    ),
    random,
  ).join(" ");
};

const listEvenedRhythms = (rhythm: string): string[] => {
  const pieces = rhythm.split(" ");
  const evened = pieces.flatMap((piece, position) => {
    const evenVersion = evenVersionsOfDottedFigures.get(piece);
    return evenVersion === undefined
      ? []
      : [pieces.with(position, evenVersion).join(" ")];
  });
  const allEvened = pieces
    .map((piece) => evenVersionsOfDottedFigures.get(piece) ?? piece)
    .join(" ");
  return [...evened, allEvened];
};

const buildDottedRhythmClip = (
  rhythm: string,
  instrument: Instrument,
): MusicClip =>
  buildClip({ tempo: 84 }, [
    buildVoice(
      "tick",
      buildRhythmNotes("ta ta ta ta", [], { loudness: loudnessLevels.piano }),
    ),
    buildVoice(instrument, buildRhythmNotes(rhythm)),
  ]);

const dottedFigureMeanings = new Map(
  Object.entries({
    "ta-i-ti":
      "Ta-i-ti is a dotted crotchet, which lasts one and a half beats, and then a quaver to fill the last half.",
    "tim-ka":
      "Tim-ka squeezes a dotted quaver and a very short semiquaver into one beat.",
  }),
);

const explainDottedRhythm = (rhythm: string): string => {
  const pieces = rhythm.split(" ");
  return [
    `The rhythm goes ${pieces.join(", ")}.`,
    ...[...dottedFigureMeanings].flatMap(([figure, meaning]) =>
      pieces.includes(figure) ? [meaning] : [],
    ),
    "That long-short pattern gives the music its skip.",
  ].join(" ");
};

export const dottedRhythmDetective = defineMusicGame({
  gameType: "dotted-rhythm-detective",
  title: "Dotted rhythm detective",
  skillId: "music.dotted-rhythms",
  instruction: "Find the card that shows the rhythm.",
  hint: "Not quite. Listen for the long-short skip of the dotted notes, then look again.",
  hintKind: "listen",
  labelStyle: "hidden",
  buildQuestion: (difficulty, random) => {
    const answer = buildDottedRhythm(difficulty, random);
    const distractors = new Set<string>();
    const evened = difficulty === 3 ? listEvenedRhythms(answer) : [];
    for (const candidate of shuffleValues(evened, random)) {
      if (candidate !== answer && distractors.size < 2) {
        distractors.add(candidate);
      }
    }
    for (let attempt = 0; distractors.size < 2 && attempt < 40; attempt++) {
      const candidate = buildDottedRhythm(difficulty, random);
      if (candidate !== answer) {
        distractors.add(candidate);
      }
    }
    return explainQuestion(
      {
        prompt: {
          ask: "Which rhythm did you hear?",
          clips: [
            buildDottedRhythmClip(
              answer,
              pickOne<Instrument>(["woodblock", "clap", "snare-drum"], random),
            ),
          ],
          stage: { kind: "gramophone" },
        },
        choices: shuffleValues([answer, ...distractors], random),
        answer,
      },
      explainDottedRhythm(answer),
      explainEach(explainRhythmCard(answer)),
    );
  },
  findChoiceArt: (choice) => ({
    kind: "card",
    face: {
      kind: "rhythm",
      rhythm: choice,
      timeSignature: { top: 4, bottom: 4 },
    },
  }),
  describeChoice: describeRhythm,
  findChoiceSound: (choice) => buildDottedRhythmClip(choice, "woodblock"),
});

const chordNumerals = ["I", "IV", "V"] as const;
type ChordNumeral = (typeof chordNumerals)[number];

const chordRootSteps: Record<ChordNumeral, number> = { I: 0, IV: 5, V: 7 };

const chordDescriptions = new Map(
  Object.entries({
    I: "chord one (I)",
    IV: "chord four (IV)",
    V: "chord five (V)",
  }),
);

const isChordNumeral = (value: string): value is ChordNumeral =>
  chordNumerals.some((numeral) => numeral === value);

const findChordRootSteps = (choice: string): number =>
  isChordNumeral(choice) ? chordRootSteps[choice] : 0;

const chordKeyTonics: Record<MusicDifficulty, number[]> = {
  1: [60, 55],
  2: [60, 55, 53],
  3: [60, 55, 53],
};

const semitonesPerOctave = 12;

const buildChordPitches = (
  tonic: number,
  rootSteps: number,
  isInverted: boolean,
): number[] => {
  const root = tonic + rootSteps;
  const triad = buildChord(root, majorTriadSteps);
  const upper = isInverted
    ? triad
        .map((pitch) =>
          pitch >= tonic + semitonesPerOctave
            ? pitch - semitonesPerOctave
            : pitch,
        )
        .toSorted((first, second) => first - second)
    : triad;
  return [root - semitonesPerOctave, ...upper];
};

const buildChordsClip = (
  chords: readonly number[][],
  instrument: Instrument,
): MusicClip =>
  buildClip({ tempo: 80 }, [
    buildVoice(
      instrument,
      chords.map((pitches) => buildNote(pitches, 2, { length: legatoLength })),
    ),
  ]);

const chordRootNames = new Map<number, Record<ChordNumeral, string>>([
  [60, { I: "C", IV: "F", V: "G" }],
  [55, { I: "G", IV: "C", V: "D" }],
  [53, { I: "F", IV: "B flat", V: "C" }],
]);

const cMajorRootNames: Record<ChordNumeral, string> = {
  I: "C",
  IV: "F",
  V: "G",
};

const buildChordLessons = (tonic: number) => {
  const roots = chordRootNames.get(tonic) ?? cMajorRootNames;
  return defineLessons({
    I: {
      whyRight: `The music is in ${roots.I} major. Chord I is built on the first note of the scale, ${roots.I}, so it is the home chord. The mystery chord sounded just as settled as the home chord, because it is the same one.`,
      whenWrong: `Chord I is the home chord, built on ${roots.I}, and it sounds settled.`,
      thisTime: "The mystery chord never left home.",
    },
    IV: {
      whyRight: `The music is in ${roots.I} major. Chord IV is built on the fourth note of the scale, which is ${roots.IV}. It moves away from the home chord, but it sounds open and calm rather than tense.`,
      whenWrong: `Chord IV is built on ${roots.IV}, the fourth note of the scale, and it sounds open and calm.`,
      thisTime: `The lowest note of the mystery chord was ${roots.IV}, so it had moved gently away from home.`,
    },
    V: {
      whyRight: `The music is in ${roots.I} major. Chord V is built on the fifth note of the scale, which is ${roots.V}. It sounds as if it wants to move on, because it pulls strongly back to the home chord.`,
      whenWrong: `Chord V is built on ${roots.V}, the fifth note of the scale, and it pulls strongly back home.`,
      thisTime: `The lowest note of the mystery chord was ${roots.V}, and it was pulling back towards home.`,
    },
  });
};

export const chordCastle = defineMusicGame({
  gameType: "chord-castle",
  title: "Chord castle",
  skillId: "music.chords-one-four-five",
  instruction: "Is the mystery chord one, four or five?",
  hint: "Not quite. Hum the home note under the mystery chord. Does it feel at home, or does it pull away?",
  hintKind: "listen",
  labelStyle: "hidden",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(chordNumerals, random);
    const tonic = pickOne(chordKeyTonics[difficulty], random);
    const isCadence = difficulty === 3;
    const home = buildChordPitches(tonic, 0, false);
    const mystery = buildChordPitches(tonic, chordRootSteps[answer], isCadence);
    const instrument = pickOne<Instrument>(
      ["piano", "organ", "strings"],
      random,
    );
    return explainByLesson(
      {
        prompt: {
          ask: isCadence
            ? "Which chord is in the middle?"
            : "Which chord is the mystery chord?",
          clips: isCadence
            ? [buildChordsClip([home, mystery, home], instrument)]
            : [
                buildChordsClip([home], instrument),
                buildChordsClip([mystery], instrument),
              ],
          stage: { kind: "gramophone" },
        },
        choices: [...chordNumerals],
        answer,
      },
      buildChordLessons(tonic),
    );
  },
  findChoiceArt: (choice) => ({
    kind: "card",
    face: { kind: "word", lines: [choice] },
  }),
  describeChoice: (choice) => chordDescriptions.get(choice) ?? choice,
  findChoiceSound: (choice) =>
    buildChordsClip(
      [
        buildChordPitches(60, 0, false),
        buildChordPitches(60, findChordRootSteps(choice), false),
      ],
      "piano",
    ),
});

const intervalSemitones = new Map(
  Object.entries({ "2nd": 2, "3rd": 4, "4th": 5, "5th": 7, octave: 12 }),
);

const intervalDescriptions = new Map(
  Object.entries({
    "2nd": "a major 2nd",
    "3rd": "a major 3rd",
    "4th": "a perfect 4th",
    "5th": "a perfect 5th",
    octave: "an octave",
  }),
);

const intervalNames = [...intervalSemitones.keys()];

const intervalPools: Record<MusicDifficulty, string[]> = {
  1: ["2nd", "5th", "octave"],
  2: intervalNames,
  3: intervalNames,
};

export const findIntervalSemitones = (choice: string): number =>
  intervalSemitones.get(choice) ?? semitonesPerOctave;

const buildIntervalClip = (
  firstPitch: number,
  secondPitch: number,
  instrument: Instrument,
): MusicClip =>
  buildClip({ tempo: 80 }, [
    buildVoice(instrument, buildMelody([firstPitch, secondPitch], 1.5)),
  ]);

const intervalLessons = defineLessons({
  "2nd": {
    whyRight:
      "The second note is right next door to the first. You name an interval by counting both notes and every scale note between them: 1, 2. That makes a 2nd.",
    whenWrong: "A 2nd is a small step to the next note.",
    thisTime: "These two notes were next-door neighbours.",
  },
  "3rd": {
    whyRight:
      "The tune skipped over one note of the scale. You name an interval by counting both notes and every note between them: 1, 2, 3. That makes a 3rd.",
    whenWrong: "A 3rd skips over just one note.",
    thisTime: "These two notes had one scale note between them.",
  },
  "4th": {
    whyRight:
      "The tune skipped over two notes of the scale. You name an interval by counting both notes and every note between them: 1, 2, 3, 4. That makes a 4th.",
    whenWrong: "A 4th skips over two notes.",
    thisTime: "These two notes had two scale notes between them.",
  },
  "5th": {
    whyRight:
      "The tune skipped over three notes of the scale. You name an interval by counting both notes and every note between them: 1, 2, 3, 4, 5. That makes a 5th.",
    whenWrong: "A 5th skips over three notes.",
    thisTime: "These two notes had three scale notes between them.",
  },
  octave: {
    whyRight:
      "The two notes share the same letter name, so they blend like one voice high and one voice low. Count both notes and every scale note between them and you reach 8. That is why it is called an octave, like the eight legs of an octopus.",
    whenWrong:
      "An octave stretches across eight notes, to the next note with the same name.",
    thisTime: "These two notes shared a letter name, one high and one low.",
  },
});

export const intervalLeap = defineMusicGame({
  gameType: "interval-leap",
  title: "Interval leap",
  skillId: "music.intervals",
  instruction: "How big is the leap between the notes?",
  hint: "Not quite. Sing the two notes. A 2nd is a tiny step and an octave is a giant leap.",
  hintKind: "listen",
  labelStyle: "inside",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const pool = intervalPools[difficulty];
    const answer = pickOne(pool, random);
    const semitones = findIntervalSemitones(answer);
    const isFalling = difficulty === 3 && pickOne([true, false], random);
    const firstPitch =
      difficulty === 3
        ? isFalling
          ? pickWholeNumber(67, 79, random)
          : pickWholeNumber(55, 67, random)
        : 60;
    const secondPitch = isFalling
      ? firstPitch - semitones
      : firstPitch + semitones;
    return explainByLesson(
      {
        prompt: {
          ask: "How big is the leap?",
          clips: [
            buildIntervalClip(
              firstPitch,
              secondPitch,
              pickOne<Instrument>(["piano", "marimba", "flute"], random),
            ),
          ],
          stage: { kind: "lily-pads" },
        },
        choices: pickChoices(answer, pool, random),
        answer,
      },
      intervalLessons,
    );
  },
  describeChoice: (choice) => intervalDescriptions.get(choice) ?? choice,
  findChoiceSound: (choice) =>
    buildIntervalClip(60, 60 + findIntervalSemitones(choice), "piano"),
});

const shortNoteWords = [
  "BAG",
  "CAB",
  "BED",
  "EGG",
  "ADD",
  "DAB",
  "ACE",
  "AGE",
  "BEE",
  "FED",
  "BAD",
  "DAD",
];

const longNoteWords = [
  "FACE",
  "CAGE",
  "BEAD",
  "FADE",
  "CAFE",
  "DEAF",
  "FEED",
  "BEEF",
  "DEED",
  "AGED",
  "EDGE",
  "BADGE",
  "FACED",
  "CAGED",
  "FADED",
  "ADDED",
];

const noteWordPools: Record<MusicDifficulty, string[]> = {
  1: shortNoteWords,
  2: longNoteWords,
  3: [...shortNoteWords, ...longNoteWords],
};

const notesOnTheStave = new Map(
  Object.entries({
    A: ["A4"],
    B: ["B4"],
    C: ["C5"],
    D: ["D5"],
    E: ["E4", "E5"],
    F: ["F4", "F5"],
    G: ["G4"],
  }),
);

const notesAroundTheStave = new Map(
  Object.entries({
    A: ["A4", "A5"],
    B: ["B4"],
    C: ["C4", "C5"],
    D: ["D4", "D5"],
    E: ["E4", "E5"],
    F: ["F4", "F5"],
    G: ["G4", "G5"],
  }),
);

const countSharedLetters = (word: string, other: string): number => {
  const unmatched = Array.from(other);
  let shared = 0;
  for (const letter of word) {
    const position = unmatched.indexOf(letter);
    if (position >= 0) {
      unmatched.splice(position, 1);
      shared++;
    }
  }
  return shared;
};

const scoreLookAlikeWord = (word: string, other: string): number =>
  countSharedLetters(word, other) + (word.length === other.length ? 1 : 0);

const buildWordNotes = (
  word: string,
  difficulty: MusicDifficulty,
  random: () => number,
): string[] => {
  const notesByLetter =
    difficulty === 3 ? notesAroundTheStave : notesOnTheStave;
  return Array.from(word).map((letter) =>
    pickOne(notesByLetter.get(letter) ?? ["C5"], random),
  );
};

const stavePlaces = new Map(
  Object.entries({
    C4: "on the short line below the stave",
    D4: "just below the bottom line",
    E4: "on the bottom line",
    F4: "in the bottom space",
    G4: "on the second line",
    A4: "in the second space",
    B4: "on the middle line",
    C5: "in the third space",
    D5: "on the fourth line",
    E5: "in the top space",
    F5: "on the top line",
    G5: "just above the top line",
    A5: "on the short line above the stave",
  }),
);

const explainNoteWord = (notes: readonly string[]): string =>
  `Read the notes from left to right. ${capitalise(
    joinWords(
      [...new Set(notes)].map(
        (note) => `${note.charAt(0)} is ${stavePlaces.get(note) ?? ""}`,
      ),
    ),
  )}. Together the notes spell ${notes.map((note) => note.charAt(0)).join(", ")}.`;

const explainOtherWord =
  (answer: string) =>
  (choice: string): string => {
    if (choice.length !== answer.length) {
      return `${choice} needs ${String(choice.length)} notes, but there are ${String(answer.length)} on the stave.`;
    }
    const position = Array.from(answer).findIndex(
      (letter, index) => letter !== choice[index],
    );
    return `${choice} needs ${choice[position]} as its ${placeWords[position]} note, but that note is ${answer[position]}.`;
  };

export const noteWordPuzzle = defineMusicGame({
  gameType: "note-word-puzzle",
  title: "Note word puzzle",
  skillId: "music.treble-clef-notes",
  instruction: "Which word do the notes spell?",
  hint: "Not quite. The lines are E, G, B, D, F and the spaces spell F, A, C, E. Read each note again.",
  hintKind: "look",
  labelStyle: "inside",
  buildQuestion: (difficulty, random) => {
    const pool = noteWordPools[difficulty];
    const answer = pickOne(pool, random);
    const lookAlikes = shuffleValues(
      pool.filter((word) => word !== answer),
      random,
    )
      .toSorted(
        (first, second) =>
          scoreLookAlikeWord(answer, second) -
          scoreLookAlikeWord(answer, first),
      )
      .slice(0, 5);
    const notes = buildWordNotes(answer, difficulty, random);
    const chords: StaffChord[] = notes.map((note) => ({
      notes: [note],
      beats: 1,
    }));
    return explainQuestion(
      {
        prompt: {
          ask: "Which word do the notes spell?",
          clips: [],
          stage: {
            kind: "music-stand",
            face: { kind: "staff", clef: "treble", chords, keySignature: 0 },
          },
          reward: buildClip({ tempo: 100 }, [
            buildVoice("piano", buildMelodyOf(notes)),
          ]),
        },
        choices: pickChoices(answer, [answer, ...lookAlikes], random),
        answer,
      },
      explainNoteWord(notes),
      explainEach(explainOtherWord(answer)),
    );
  },
  describeChoice: (choice) => Array.from(choice).join(", "),
});

interface BlackKey {
  sharpNote: string;
  flatNote: string;
}

const cSharpKey: BlackKey = { sharpNote: "C#", flatNote: "Db" };

const blackKeys: BlackKey[] = [
  cSharpKey,
  { sharpNote: "D#", flatNote: "Eb" },
  { sharpNote: "F#", flatNote: "Gb" },
  { sharpNote: "G#", flatNote: "Ab" },
  { sharpNote: "A#", flatNote: "Bb" },
];

const nameSharp = ({ sharpNote }: BlackKey) => nameNoteOf(`${sharpNote}4`);
const nameFlat = ({ flatNote }: BlackKey) => nameNoteOf(`${flatNote}4`);
const nameBothWays = (key: BlackKey) => `${nameSharp(key)} / ${nameFlat(key)}`;

const blackKeyNamers: Record<MusicDifficulty, (key: BlackKey) => string> = {
  1: nameSharp,
  2: nameFlat,
  3: nameBothWays,
};

const findBlackKey = (choice: string): BlackKey =>
  blackKeys.find((key) =>
    [nameSharp(key), nameFlat(key), nameBothWays(key)].includes(choice),
  ) ?? cSharpKey;

const buildKeyClip = (note: string): MusicClip =>
  buildClip({ tempo: 80 }, [buildVoice("piano", buildMelodyOf([note], 2))]);

const findWhiteNeighbours = ({ sharpNote, flatNote }: BlackKey) => ({
  left: sharpNote.charAt(0),
  right: flatNote.charAt(0),
});

const explainBlackKey = (
  key: BlackKey,
  difficulty: MusicDifficulty,
): string => {
  const { left, right } = findWhiteNeighbours(key);
  const explanations: Record<MusicDifficulty, string> = {
    1: `A sharp raises a note by one semitone, to the very next key on the right. The glowing key is just to the right of ${left}, so it is ${left} sharp.`,
    2: `A flat lowers a note by one semitone, to the very next key on the left. The glowing key is just to the left of ${right}, so it is ${right} flat.`,
    3: `The glowing key sits between ${left} and ${right}. It is one semitone above ${left}, so it can be called ${left} sharp. It is also one semitone below ${right}, so it can be called ${right} flat.`,
  };
  return explanations[difficulty];
};

const describeBlackKeyPlace =
  (difficulty: MusicDifficulty) =>
  (choice: string): string => {
    const { left, right } = findWhiteNeighbours(findBlackKey(choice));
    const names: Record<MusicDifficulty, string> = {
      1: `${left} sharp`,
      2: `${right} flat`,
      3: `${left} sharp, or ${right} flat,`,
    };
    return `${names[difficulty]} is between ${left} and ${right}.`;
  };

export const sharpsAndFlats = defineMusicGame({
  gameType: "sharps-and-flats",
  title: "Sharps and flats",
  skillId: "music.sharps-and-flats",
  instruction: "Name the glowing black key.",
  hint: "Not quite. A sharp is the black key just to the right of a white key. A flat is just to the left.",
  hintKind: "look",
  labelStyle: "inside",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const key = pickOne(blackKeys, random);
    const octave = pickOne([4, 5], random);
    const marked = `${difficulty === 2 ? key.flatNote : key.sharpNote}${String(octave)}`;
    const nameKey = blackKeyNamers[difficulty];
    const asks: Record<MusicDifficulty, string> = {
      1: "Which sharp is glowing?",
      2: "Which flat is glowing?",
      3: "What are this key's two names?",
    };
    return explainQuestion(
      {
        prompt: {
          ask: asks[difficulty],
          clips: [],
          stage: {
            kind: "keyboard",
            lowest: "C4",
            highest: "B5",
            marked: [marked],
          },
          reward: buildKeyClip(marked),
        },
        choices: pickChoices(nameKey(key), blackKeys.map(nameKey), random),
        answer: nameKey(key),
      },
      explainBlackKey(key, difficulty),
      (others) => {
        const { left, right } = findWhiteNeighbours(key);
        return `${explainEach(describeBlackKeyPlace(difficulty))(others)} The glowing key is between ${left} and ${right}.`;
      },
    );
  },
  describeChoice: (choice) => {
    const key = findBlackKey(choice);
    const sharp = `${key.sharpNote.charAt(0)} sharp`;
    const flat = `${key.flatNote.charAt(0)} flat`;
    if (choice === nameSharp(key)) {
      return sharp;
    }
    return choice === nameFlat(key) ? flat : `${sharp} or ${flat}`;
  },
  findChoiceSound: (choice) =>
    buildKeyClip(`${findBlackKey(choice).sharpNote}4`),
});

const galleryThemeNames = [
  "spring",
  "canon",
  "nachtmusik",
  "odeToJoy",
  "surprise",
] as const satisfies readonly ComposerThemeName[];

type GalleryThemeName = (typeof galleryThemeNames)[number];

const galleryBassInstruments: Record<GalleryThemeName, Instrument> = {
  spring: "harpsichord",
  canon: "cello",
  nachtmusik: "double-bass",
  odeToJoy: "cello",
  surprise: "cello",
};

const galleryThemesByComposer = new Map<string, GalleryThemeName>(
  galleryThemeNames.map((name) => [composerThemes[name].composer, name]),
);

const galleryComposers = [...galleryThemesByComposer.keys()];

const galleryClipSeconds = 10;

const findGalleryTheme = (choice: string): GalleryThemeName =>
  galleryThemesByComposer.get(choice) ?? "spring";

const buildComposerClip = (name: GalleryThemeName): MusicClip => {
  const { tempo, instrument, melody, bass } = composerThemes[name];
  const largestBeats = Math.floor((galleryClipSeconds * tempo) / 60);
  return buildClip({ tempo }, [
    buildVoice(instrument, takeBeats(buildTune(melody), largestBeats)),
    buildVoice(
      galleryBassInstruments[name],
      takeBeats(
        buildTune(bass, { loudness: loudnessLevels.mezzo }),
        largestBeats,
      ),
    ),
  ]);
};

const composerLessons = defineLessons({
  Vivaldi: {
    whyRight:
      "This is Spring, from The Four Seasons, by Vivaldi. A lively violin leads the tune while a harpsichord plays underneath. The harpsichord was a favourite keyboard of the Baroque period, when Vivaldi lived.",
    whenWrong:
      "Vivaldi's Spring has a lively solo violin with a harpsichord underneath.",
    thisTime: "This bright, bouncy violin tune is Vivaldi's Spring.",
  },
  Pachelbel: {
    whyRight:
      "This is the Canon in D by Pachelbel. The low notes play the same eight-note pattern round and round, while the violins move calmly down the scale above it.",
    whenWrong:
      "Pachelbel's Canon moves slowly and calmly over a repeating line of low notes.",
    thisTime:
      "This slow, stepping tune over a repeating bass is Pachelbel's Canon.",
  },
  Mozart: {
    whyRight:
      "This is Eine kleine Nachtmusik by Mozart, whose title means a little night music. It opens with a bold tune that jumps up the notes of a chord, like a call to pay attention.",
    whenWrong:
      "Mozart's Eine kleine Nachtmusik opens with bold jumps, like a call to attention.",
    thisTime: "This bold, jumping tune is Mozart's Eine kleine Nachtmusik.",
  },
  Beethoven: {
    whyRight:
      "This is Ode to Joy, from Symphony No. 9 by Beethoven. The tune moves almost entirely by step, up and down like a gentle hill, which makes it easy to sing. Beethoven was deaf by the time he wrote it.",
    whenWrong: "Beethoven's Ode to Joy moves smoothly by step, like a song.",
    thisTime: "This smooth, stepping tune is Beethoven's Ode to Joy.",
  },
  Haydn: {
    whyRight:
      "This is the Surprise Symphony by Haydn. The tune tiptoes along, playing most of its notes twice. In the full piece, a sudden loud chord makes the audience jump.",
    whenWrong:
      "Haydn's Surprise Symphony tiptoes along, with most notes played twice.",
    thisTime:
      "This tiptoeing tune in pairs of notes is Haydn's Surprise Symphony.",
  },
});

export const composerGallery = defineMusicGame({
  gameType: "composer-gallery",
  title: "Composer gallery",
  skillId: "music.baroque-and-classical-composers",
  instruction: "Which composer wrote this music?",
  hint: "Not quite. Listen for the instruments, the speed and the shape of the tune, then try again.",
  hintKind: "listen",
  labelStyle: "hidden",
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(galleryComposers, random);
    return explainByLesson(
      {
        prompt: {
          ask: "Who composed this music?",
          clips: [buildComposerClip(findGalleryTheme(answer))],
          stage: { kind: "gramophone" },
        },
        choices: pickChoices(
          answer,
          galleryComposers,
          random,
          findChoiceCountFor(difficulty),
        ),
        answer,
      },
      composerLessons,
    );
  },
  findChoiceArt: (choice) => {
    const { composer, period } = composerThemes[findGalleryTheme(choice)];
    return { kind: "card", face: { kind: "word", lines: [composer, period] } };
  },
  describeChoice: (choice) => {
    const { composer, period } = composerThemes[findGalleryTheme(choice)];
    return `${composer}, ${period}`;
  },
  findChoiceSound: (choice) => buildComposerClip(findGalleryTheme(choice)),
});

const offBeatChoices = ["on the beat", "syncopated"] as const;

const syncopatedFigures = ["syn-co-pa", "sh-ti"];

const offBeatLevels: Record<
  MusicDifficulty,
  {
    tempo: number;
    syncopatedFigureCount: number;
    plainPieces: string[];
    instrument: Instrument;
  }
> = {
  1: {
    tempo: 84,
    syncopatedFigureCount: 4,
    plainPieces: ["ta", "ta-a"],
    instrument: "clap",
  },
  2: {
    tempo: 100,
    syncopatedFigureCount: 2,
    plainPieces: ["ta", "ta-a", "ti-ti"],
    instrument: "woodblock",
  },
  3: {
    tempo: 116,
    syncopatedFigureCount: 1,
    plainPieces: ["ta", "ti-ti", "ta-a", "ti-ti"],
    instrument: "piano",
  },
};

const offBeatRhythmBeats = 8;
const offBeatCountInBeats = 4;
const offBeatMelodyPitches = [60, 62, 64, 67, 69, 72];

const buildOffBeatRhythm = (
  isSyncopated: boolean,
  difficulty: MusicDifficulty,
  random: () => number,
): string => {
  const { syncopatedFigureCount, plainPieces } = offBeatLevels[difficulty];
  const figures = isSyncopated
    ? Array.from({ length: syncopatedFigureCount }, () =>
        pickOne(syncopatedFigures, random),
      )
    : [];
  return shuffleValues(
    fillRhythmPieces(figures, plainPieces, offBeatRhythmBeats, random),
    random,
  ).join(" ");
};

const buildRhythmMelody = (rhythm: string, random: () => number): MusicNote[] =>
  listRhythmSounds(rhythm).map(({ beats, isRest }) =>
    isRest
      ? buildRest(beats)
      : buildNote([pickOne(offBeatMelodyPitches, random)], beats),
  );

const buildOffBeatClip = (
  rhythmNotes: readonly MusicNote[],
  instrument: Instrument,
  tempo: number,
): MusicClip => {
  const pulseBeats = offBeatCountInBeats + offBeatRhythmBeats;
  const barCount = pulseBeats / offBeatCountInBeats;
  return buildClip({ tempo }, [
    buildVoice(
      "bass-drum",
      Array.from({ length: barCount }, () => [
        buildNote([], 1),
        buildRest(offBeatCountInBeats - 1),
      ]).flat(),
    ),
    buildVoice(
      "tick",
      Array.from({ length: pulseBeats }, () => buildNote([], 1)),
      { loudness: loudnessLevels.piano },
    ),
    buildVoice(instrument, rhythmNotes, { startBeat: offBeatCountInBeats }),
  ]);
};

const offBeatExamples = new Map(
  Object.entries({
    "on the beat": "ta ta ti-ti ta ta ta ta-a",
    syncopated: "ta syn-co-pa ta ta syn-co-pa ta",
  }),
);

const offBeatLessons = defineLessons({
  "on the beat": {
    whyRight:
      "Every beat with a note had one starting right on the tick. Any quick notes shared a beat evenly, so the rhythm felt steady, like marching.",
    whenWrong:
      "On the beat means the main notes land exactly with the steady tick.",
    thisTime:
      "Here the notes landed firmly with the ticks, so nothing pulled against the beat.",
  },
  syncopated: {
    whyRight:
      "Some of the notes started in the gaps between the ticks instead of on them. Putting the weight off the beat like that is called syncopation, and it gives pop and jazz their bounce.",
    whenWrong:
      "Syncopated music puts important notes in the gaps between the beats.",
    thisTime:
      "Here some notes jumped in between the ticks, which made the rhythm feel bouncy.",
  },
});

export const offBeatParty = defineMusicGame({
  gameType: "off-beat-party",
  title: "Off-beat party",
  skillId: "music.syncopation",
  instruction: "On the beat, or syncopated?",
  hint: "Not quite. Tap the steady beat on your knee. Do the notes land with your taps, or in between them?",
  hintKind: "listen",
  labelStyle: "caption",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(offBeatChoices, random);
    const { tempo, instrument } = offBeatLevels[difficulty];
    const rhythm = buildOffBeatRhythm(
      answer === "syncopated",
      difficulty,
      random,
    );
    const rhythmNotes =
      instrument === "piano"
        ? buildRhythmMelody(rhythm, random)
        : buildRhythmNotes(rhythm);
    return explainByLesson(
      {
        prompt: {
          ask: "On the beat or syncopated?",
          clips: [buildOffBeatClip(rhythmNotes, instrument, tempo)],
          stage: { kind: "drum", beatLamps: 4 },
        },
        choices: [...offBeatChoices],
        answer,
      },
      offBeatLessons,
    );
  },
  findChoiceArt: (choice) => ({
    kind: "card",
    face: { kind: "beat-grid", isSyncopated: choice === "syncopated" },
  }),
  findChoiceSound: (choice) =>
    buildOffBeatClip(
      buildRhythmNotes(offBeatExamples.get(choice) ?? "ta ta ta ta"),
      "clap",
      96,
    ),
});

const scaleSteps = new Map<string, readonly number[]>(
  Object.entries({
    major: majorScaleSteps,
    minor: minorScaleSteps,
    pentatonic: pentatonicScaleSteps,
    blues: bluesScaleSteps,
  }),
);

export const findScaleSteps = (choice: string): readonly number[] =>
  scaleSteps.get(choice) ?? majorScaleSteps;

const scalePools: Record<MusicDifficulty, string[]> = {
  1: ["major", "minor"],
  2: ["major", "minor", "pentatonic"],
  3: ["major", "minor", "pentatonic", "blues"],
};

const buildScaleClip = (
  pitches: readonly number[],
  tempo: number,
  instrument: Instrument,
): MusicClip =>
  buildClip({ tempo }, [
    buildVoice(instrument, [
      ...buildMelody(pitches.slice(0, -1)),
      buildNote([pitches[pitches.length - 1]], 2),
    ]),
  ]);

const scaleLessons = defineLessons({
  major: {
    whyRight:
      "This scale sounds bright. It uses seven different notes, and the gap from the first note to the third is wide, at four semitones. That wide gap is what gives a major scale its sunny sound.",
    whenWrong:
      "A major scale has seven different notes and a bright, high third note.",
    thisTime: "This scale had seven different notes and a bright third note.",
  },
  minor: {
    whyRight:
      "This scale sounds darker. It uses seven different notes, but its third note is a semitone lower than in a major scale. That lower third gives a minor scale its sad or serious sound.",
    whenWrong:
      "A minor scale has seven different notes and a darker, lower third note.",
    thisTime: "This scale had seven different notes and a darker third note.",
  },
  pentatonic: {
    whyRight:
      "This scale uses only five different notes, so there are some wider gaps as it climbs. Penta means five, as in pentagon. With no semitones next to each other, it sounds open and smooth.",
    whenWrong:
      "A pentatonic scale has only five different notes, so it has some wider gaps.",
    thisTime:
      "This scale had only five different notes and sounded open and smooth.",
  },
  blues: {
    whyRight:
      "This scale has a crunchy patch in the middle, where three notes sit just a semitone apart. The middle one is called a blue note, and it gives blues music its bending, moody sound.",
    whenWrong:
      "A blues scale has a crunchy blue note squeezed into the middle.",
    thisTime: "This scale had that crunchy blue note in the middle.",
  },
});

export const scaleExplorer = defineMusicGame({
  gameType: "scale-explorer",
  title: "Scale explorer",
  skillId: "music.scales",
  instruction: "Which kind of scale is it?",
  hint: "Not quite. Major sounds bright, minor sounds sad, pentatonic has just five notes, and blues has a crunchy blue note.",
  hintKind: "listen",
  labelStyle: "inside",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const pool = scalePools[difficulty];
    const answer = pickOne(pool, random);
    const isTricky = difficulty === 3;
    const tonic = isTricky ? pickOne([60, 62, 65, 67], random) : 60;
    const ascending = buildScale(tonic, findScaleSteps(answer));
    const isReturning = isTricky && pickOne([true, false], random);
    const pitches = isReturning
      ? [...ascending, ...ascending.slice(0, -1).toReversed()]
      : ascending;
    return explainByLesson(
      {
        prompt: {
          ask: "Which scale?",
          clips: [
            buildScaleClip(
              pitches,
              isReturning ? 150 : 120,
              pickOne<Instrument>(["piano", "marimba", "harp"], random),
            ),
          ],
          stage: { kind: "keyboard", lowest: "C4", highest: "C6", marked: [] },
        },
        choices: [...pool],
        answer,
      },
      scaleLessons,
    );
  },
  findChoiceSound: (choice) =>
    buildScaleClip(buildScale(60, findScaleSteps(choice)), 160, "piano"),
});

const beatSumLevels: Record<
  MusicDifficulty,
  { terms: string[]; mustHave: string[]; fewest: number; most: number }
> = {
  1: { terms: ["ta", "ti-ti", "ta-a"], mustHave: [], fewest: 2, most: 3 },
  2: {
    terms: ["ta", "ti-ti", "ta-a", "sh", "ta-a-a-a", "ti-ka-ti-ka"],
    mustHave: [],
    fewest: 3,
    most: 4,
  },
  3: {
    terms: ["ta", "ti-ti", "ta-a", "ta-a-a", "ta-i-ti", "tim-ka"],
    mustHave: ["ta-i-ti", "ta-a-a", "tim-ka"],
    fewest: 3,
    most: 4,
  },
};

const buildSumRhythm = (
  difficulty: MusicDifficulty,
  random: () => number,
): string => {
  const { terms, mustHave, fewest, most } = beatSumLevels[difficulty];
  const termCount = pickWholeNumber(fewest, most, random);
  const firstTerms = mustHave.length === 0 ? [] : [pickOne(mustHave, random)];
  return shuffleValues(
    [
      ...firstTerms,
      ...Array.from({ length: termCount - firstTerms.length }, () =>
        pickOne(terms, random),
      ),
    ],
    random,
  ).join(" ");
};

const explainBeatSum = (rhythm: string, total: number): string => {
  const sum = `${capitalise(addUpRhythm(rhythm))} = ${String(total)} beats.`;
  if (rhythm.includes("ta-a-a") && !rhythm.includes("ta-a-a-a")) {
    return `${sum} The dot adds half of a note's length again, so a dotted minim is 2 + 1.`;
  }
  return rhythm.includes("ta-i-ti")
    ? `${sum} The dot adds half of a note's length again, so a dotted crotchet is one and a half beats.`
    : `${sum} Give each note its length in beats, then add them up.`;
};

const explainOtherBeatSums =
  (rhythm: string, total: number) =>
  (others: string[]): string =>
    explainOrder(
      others,
      (choice) => Number(choice) < total,
      rhythm.includes("ta-a")
        ? "too few, which can happen if a long note is counted as only 1 beat."
        : "too few, which can happen if some of the beats are missed out.",
      rhythm.includes("ti-ti")
        ? "too many, which can happen if each quaver is counted as a whole beat."
        : "too many, which can happen if a short note is given more beats than it lasts.",
    );

export const beatSums = defineMusicGame({
  gameType: "beat-sums",
  title: "Beat sums",
  skillId: "music.adding-note-values",
  instruction: "How many beats altogether?",
  hint: "Not quite. A crotchet is 1 beat, two quavers make 1 and a minim is 2. A dot adds half as much again.",
  hintKind: "look",
  labelStyle: "inside",
  hasFixedChoiceOrder: true,
  buildQuestion: (difficulty, random) => {
    const rhythm = buildSumRhythm(difficulty, random);
    const total = countRhythmBeats(rhythm);
    const nearby = Array.from({ length: 5 }, (_, offset) => total - 2 + offset)
      .filter((candidate) => candidate >= 1)
      .map(String);
    return explainQuestion(
      {
        prompt: {
          ask: "How many beats altogether?",
          clips: [],
          stage: {
            kind: "music-stand",
            face: { kind: "rhythm", rhythm, isSum: true },
          },
          reward: buildRhythmClip(rhythm, "woodblock", 100),
        },
        choices: pickChoices(String(total), nearby, random),
        answer: String(total),
      },
      explainBeatSum(rhythm, total),
      explainOtherBeatSums(rhythm, total),
    );
  },
  describeChoice: (choice) => `${choice} beats`,
});

interface RondoTheme {
  instrument: Instrument;
  notes: MusicNote[];
}

const pianoRondoTheme: RondoTheme = {
  instrument: "piano",
  notes: buildTune("C5 E5 G5 E5"),
};

const pitchedRondoThemes: RondoTheme[] = [
  pianoRondoTheme,
  { instrument: "trumpet", notes: buildTune("G4:0.5 G4:0.5 G4 C5:2") },
  {
    instrument: "cello",
    notes: buildTune("C3:2 G2:2", { length: legatoLength }),
  },
  {
    instrument: "xylophone",
    notes: buildTune("E5:0.5 D5:0.5 C5:0.5 D5:0.5 E5 E5"),
  },
  { instrument: "flute", notes: buildTune("G5:1.5 A5:0.5 G5 E5") },
];

const rondoThemes: RondoTheme[] = [
  ...pitchedRondoThemes,
  { instrument: "woodblock", notes: buildRhythmNotes("ti-ti ti-ti ta sh") },
];

const rondoSectionBeats = 4;
const rondoSectionLetters = "ABC";

const sectionPlans = ["ABACA", "ABABA", "AABBA", "ABCBA", "AABAC"];

const buildRondoClip = (
  plan: string,
  sectionThemes: readonly RondoTheme[],
): MusicClip =>
  buildClip(
    { tempo: 126 },
    Array.from(plan).map((letter, position) => {
      const { instrument, notes } =
        sectionThemes.at(rondoSectionLetters.indexOf(letter)) ??
        pianoRondoTheme;
      return buildVoice(instrument, notes, {
        startBeat: position * rondoSectionBeats,
      });
    }),
  );

const sectionPlanLessons = defineLessons({
  ABACA: {
    whyRight:
      "The first tune, A, keeps coming back, with a different tune in between each time: first B, then C. A piece where the main tune returns like this is called a rondo.",
    whenWrong: "ABACA brings back tune A between two different new tunes.",
    thisTime:
      "Here tune A came back twice, after a different new tune each time.",
  },
  ABABA: {
    whyRight:
      "Just two tunes take turns: A, B, A, B, A. After each visit to B, the first tune comes back, and no third tune ever appears.",
    whenWrong: "ABABA swaps between only two tunes.",
    thisTime: "Here two tunes took turns, one after the other.",
  },
  AABBA: {
    whyRight:
      "Tune A plays twice, then tune B plays twice, and A comes back once to finish. The repeats happen straight away, side by side.",
    whenWrong: "AABBA plays each tune twice in a row before A returns.",
    thisTime: "Here both tunes were repeated straight away, then A came back.",
  },
  ABCBA: {
    whyRight:
      "Three tunes arrive in order, A, B, C, and then the music goes back the way it came: B, then A. The plan is the same forwards and backwards, like a mirror.",
    whenWrong: "ABCBA works like a mirror, with tune C once in the middle.",
    thisTime: "Here the tunes went out to C and came back in reverse order.",
  },
  AABAC: {
    whyRight:
      "Tune A plays twice, B arrives, A comes back, and then a brand new tune, C, ends the piece. The music finishes somewhere new instead of returning to A.",
    whenWrong: "AABAC repeats A straight away and ends on a new tune, C.",
    thisTime:
      "Here the last tune was a new one, so the piece did not end with A.",
  },
});

export const rondoRoundabout = defineMusicGame({
  gameType: "rondo-roundabout",
  title: "Rondo roundabout",
  skillId: "music.rondo-form",
  instruction: "Which plan of sections did you hear?",
  hint: "Not quite. Each time the first tune comes back, that is A. Listen for when a new tune arrives.",
  hintKind: "listen",
  labelStyle: "hidden",
  buildQuestion: (difficulty, random) => {
    const answer = pickOne(sectionPlans, random);
    const themes = shuffleValues(
      difficulty === 3 ? pitchedRondoThemes : rondoThemes,
      random,
    ).slice(0, rondoSectionLetters.length);
    const sectionThemes =
      difficulty === 3
        ? themes.map(({ notes }): RondoTheme => ({
            instrument: "piano",
            notes,
          }))
        : themes;
    return explainByLesson(
      {
        prompt: {
          ask: "Which plan did you hear?",
          clips: [buildRondoClip(answer, sectionThemes)],
          stage: { kind: "gramophone" },
        },
        choices: pickChoices(
          answer,
          sectionPlans,
          random,
          findChoiceCountFor(difficulty),
        ),
        answer,
      },
      sectionPlanLessons,
    );
  },
  findChoiceArt: (choice) => ({ kind: "blocks", sections: choice }),
  describeChoice: (choice) => Array.from(choice).join(", "),
  findChoiceSound: (choice) =>
    buildRondoClip(choice, rondoThemes.slice(0, rondoSectionLetters.length)),
});

export const yearFiveMusicGames = [
  dottedRhythmDetective,
  chordCastle,
  intervalLeap,
  noteWordPuzzle,
  sharpsAndFlats,
  composerGallery,
  offBeatParty,
  scaleExplorer,
  beatSums,
  rondoRoundabout,
] as const;
