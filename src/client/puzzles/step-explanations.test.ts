import { describe, expect, it } from "vitest";
import {
  longestExplanationCharacters,
  shortestExplanationCharacters,
} from "../../curriculum/answer-explanations.js";
import {
  listMatchingAmounts,
  matchingAmountSkillByYear,
} from "../../curriculum/matching-amounts.js";
import {
  buildNumberFact,
  numberFactSkillByYear,
} from "../../curriculum/number-facts.js";
import { yearGroups, type YearGroup } from "../../curriculum/skills.js";
import {
  spellingSkillByYear,
  spellingWordLists,
} from "../../curriculum/spelling-words.js";
import { buildRandom } from "../world-map-terrain.js";
import { buildBingoGame } from "./bingo.js";
import { explainBingoCall, explainBingoMisses } from "./bingo-explanations.js";
import { dealClockPairs } from "./clock-pairs.js";
import {
  explainClockMisses,
  explainClockPair,
} from "./clock-pairs-explanations.js";
import type { MahjongTile } from "./mahjong.js";
import { explainTileMisses, explainTilePair } from "./mahjong-explanations.js";
import { buildMineField, digFrom, mineFieldPlans } from "./mine-sweeper.js";
import {
  explainDugMine,
  explainMineClue,
} from "./mine-sweeper-explanations.js";
import {
  buildNumberPyramid,
  findEasiestBlank,
  numberPyramidPlans,
} from "./number-pyramid.js";
import {
  explainBrick,
  explainBrickMisses,
} from "./number-pyramid-explanations.js";
import { buildNumberTrail } from "./number-trail.js";
import {
  explainTrailMisses,
  explainTrailSquare,
} from "./number-trail-explanations.js";
import { listRingSortContent } from "./ring-sort.js";
import { explainRing, explainWrongRings } from "./ring-sort-explanations.js";
import { buildParade, isRightNextWagon } from "./sentence-parade.js";
import {
  explainSentence,
  explainWrongWagons,
} from "./sentence-parade-explanations.js";
import {
  explainHiddenWord,
  explainMisspellings,
  explainSpelling,
  explainWrongLines,
  findNearestWord,
} from "./spelling-explanations.js";
import { joinSentences, listInWords } from "./step-explanations.js";
import { buildSudoku, sudokuPlans } from "./sudoku.js";
import {
  explainSudokuMisses,
  explainSudokuSquare,
} from "./sudoku-explanations.js";
import { tightropeWordLists } from "./tightrope-words.js";
import {
  explainTightropeWord,
  explainWrongLetters,
} from "./tightrope-words-explanations.js";
import { buildWordSearch, wordSearchPlans } from "./word-search.js";

const seeds = Array.from({ length: 12 }, (_, index) => index + 1);

const listBingoTexts = (yearGroup: YearGroup, seed: number) => {
  const { calls, card } = buildBingoGame(yearGroup, buildRandom(seed));
  return calls.flatMap((call) => [
    explainBingoCall(yearGroup, call),
    explainBingoMisses(
      card.filter((answer) => answer !== call.answer).slice(0, 3),
      call,
    ),
  ]);
};

const listClockTexts = (yearGroup: YearGroup, seed: number) => {
  const cards = dealClockPairs(yearGroup, buildRandom(seed));
  const [first] = cards;
  const others = cards.filter(({ pairKey }) => pairKey !== first.pairKey);
  return [
    ...cards.map(({ working }) => explainClockPair(working)),
    explainClockMisses(yearGroup, [
      [first, others[0]],
      [first, others[1]],
      [others[1], first],
    ]),
  ];
};

const listMahjongTexts = (yearGroup: YearGroup) => {
  const amounts = listMatchingAmounts(matchingAmountSkillByYear[yearGroup]);
  const pairTexts = amounts.flatMap(({ key, faces }) =>
    faces.flatMap((first, index) =>
      faces
        .slice(index + 1)
        .map((second) => explainTilePair(yearGroup, [first, second], key)),
    ),
  );
  const tiles: MahjongTile[] = amounts.flatMap(({ key, faces }) =>
    faces.map((face, id) => ({
      id,
      face,
      amountKey: key,
      slot: { x: 0, y: 0, layer: 0 },
    })),
  );
  const missTexts = tiles
    .slice(1)
    .filter((tile) => tile.amountKey !== tiles[0].amountKey)
    .map((tile) =>
      explainTileMisses(yearGroup, [
        [tiles[0], tile],
        [tile, tiles[0]],
      ]),
    );
  return [...pairTexts, ...missTexts];
};

const listMineTexts = (yearGroup: YearGroup, seed: number) => {
  const random = buildRandom(seed);
  const field = buildMineField(mineFieldPlans[yearGroup], 0, random);
  const facts = field.clues.map((clue) =>
    clue === 0
      ? ""
      : buildNumberFact(numberFactSkillByYear[yearGroup], clue, random),
  );
  const opened = digFrom(field, new Set(), new Set(), 0);
  return field.mines.flatMap((isMine, index) => {
    if (!isMine) {
      return [explainMineClue(yearGroup, field, index, facts[index], opened)];
    }
    const { whyRight, whyNot } = explainDugMine(
      yearGroup,
      field,
      index,
      facts,
      opened,
    );
    return [whyRight, whyNot];
  });
};

const listPyramidTexts = (yearGroup: YearGroup, seed: number) => {
  const { rows, bricks, unitsPerWhole } = buildNumberPyramid(
    numberPyramidPlans[yearGroup],
    buildRandom(seed),
  );
  const known = bricks.map(({ value, isGiven }) =>
    isGiven ? value : undefined,
  );
  const texts: string[] = [];
  for (;;) {
    const next = findEasiestBlank(rows, known);
    if (next === undefined) {
      return texts;
    }
    const { value } = bricks[next.index];
    texts.push(
      explainBrick(yearGroup, value, next.working, unitsPerWhole),
      explainBrick(yearGroup, value, undefined, unitsPerWhole),
      explainBrickMisses(
        [value + 1, value + 10, value + 137],
        value,
        next.working,
        unitsPerWhole,
      ),
    );
    known[next.index] = value;
  }
};

const listTrailTexts = (yearGroup: YearGroup, seed: number) => {
  const trail = buildNumberTrail(yearGroup, buildRandom(seed));
  const known = trail.values.map((_, index) => !trail.blanks.includes(index));
  return trail.blanks.flatMap((index) => {
    const value = trail.values[index];
    return [
      explainTrailSquare(yearGroup, trail, index, known),
      explainTrailMisses(
        [value + trail.sequence.step, value - 100, value + 1300],
        value,
        trail.sequence,
      ),
    ];
  });
};

const listRingTexts = (yearGroup: YearGroup) => {
  const { rings, cards } = listRingSortContent(yearGroup);
  return cards.flatMap((card) => {
    const wrong = rings.map(({ id }) => id).filter((id) => id !== card.ringId);
    return [
      explainRing(yearGroup, card),
      ...wrong.map((id) => explainWrongRings(yearGroup, card, [id, id, id])),
      explainWrongRings(yearGroup, card, wrong.slice(0, 3)),
    ];
  });
};

const listParadeTexts = (yearGroup: YearGroup, seed: number) =>
  buildParade(yearGroup, buildRandom(seed)).flatMap((round) => {
    const [order] = round.orders;
    const texts = order.map(({ text }) => text);
    const wrongWagons = texts.slice(0, -1).flatMap((_, count) =>
      texts
        .slice(count + 1)
        .filter((text) => !isRightNextWagon(round, texts.slice(0, count), text))
        .map((text) => ({ text, placed: texts.slice(0, count) })),
    );
    return [
      explainSentence(yearGroup, round),
      ...wrongWagons.map((wrong) => explainWrongWagons(round, [wrong], order)),
    ];
  });

const listSudokuTexts = (yearGroup: YearGroup, seed: number) => {
  const random = buildRandom(seed);
  const sudoku = buildSudoku(
    sudokuPlans[yearGroup],
    (answer) =>
      buildNumberFact(numberFactSkillByYear[yearGroup], answer, random),
    random,
  );
  const values = sudoku.cells.map(({ solution, isGiven }) =>
    isGiven ? solution : undefined,
  );
  return sudoku.cells.flatMap(({ solution, isGiven }, index) =>
    isGiven
      ? []
      : [
          explainSudokuSquare(yearGroup, index, sudoku, values),
          explainSudokuMisses(
            [1, 2, 3, 4].filter((digit) => digit !== solution).slice(0, 3),
            index,
            sudoku,
            values,
          ),
        ],
  );
};

const listSpellingTexts = (yearGroup: YearGroup) => {
  const words = spellingWordLists[spellingSkillByYear[yearGroup]];
  const wordSearch = buildWordSearch(
    words.map(({ word }) => word),
    wordSearchPlans[yearGroup],
    buildRandom(yearGroup),
  );
  return [
    ...words.flatMap((entry) => [
      explainSpelling(entry),
      explainMisspellings(
        [`q${entry.word.slice(1)}`, "x".repeat(entry.word.length)],
        entry.word,
      ),
    ]),
    ...wordSearch.words.flatMap((placed) =>
      words
        .filter(({ word }) => word.toUpperCase() === placed.word)
        .map((entry) => explainHiddenWord(entry, placed, wordSearch.size)),
    ),
  ];
};

const listTightropeTexts = (yearGroup: YearGroup) =>
  tightropeWordLists[yearGroup].flatMap((entry) => [
    explainTightropeWord(yearGroup, entry),
    explainWrongLetters(
      [
        { position: 0, letter: "q" },
        { position: 1, letter: "q" },
        { position: entry.word.length - 1, letter: "q" },
      ],
      entry,
    ),
  ]);

describe("the explanations of every puzzle", () => {
  it.each(yearGroups)(
    "are whole, specific and short enough to read in Year %i",
    (yearGroup) => {
      const texts = [
        ...seeds.flatMap((seed) => [
          ...listBingoTexts(yearGroup, seed),
          ...listClockTexts(yearGroup, seed),
          ...listMineTexts(yearGroup, seed),
          ...listPyramidTexts(yearGroup, seed),
          ...listTrailTexts(yearGroup, seed),
          ...listParadeTexts(yearGroup, seed),
        ]),
        ...listSudokuTexts(yearGroup, yearGroup),
        ...listMahjongTexts(yearGroup),
        ...listRingTexts(yearGroup),
        ...listSpellingTexts(yearGroup),
        ...listTightropeTexts(yearGroup),
      ];

      for (const text of texts) {
        expect(text).toMatch(/^[A-Z0-9“−].*[.”]$/su);
        expect(text).not.toMatch(/undefined|NaN|Infinity|\s\s|\.\.|“”|\d{5}/);
        expect(text.length).toBeGreaterThanOrEqual(
          shortestExplanationCharacters,
        );
        expect(text.length).toBeLessThanOrEqual(longestExplanationCharacters);
      }
    },
  );
});

describe("explanations worked out from a step's own numbers", () => {
  it("splits a times table into facts the Child knows", () => {
    expect(
      explainBingoCall(4, {
        text: "7 × 8",
        spoken: "7 times 8",
        answer: 56,
        working: { kind: "times", table: 8, other: 7 },
      }),
    ).toBe(
      "This means 7 lots of 8. Split it into parts you know: 5 × 8 = 40 and 2 × 8 = 16. Then 40 + 16 = 56.",
    );
  });

  it("counts on through the hour for a later time", () => {
    expect(
      explainClockPair({
        kind: "later",
        start: 14 * 60 + 45,
        minutesLater: 80,
      }),
    ).toBe(
      "Start at 2:45 pm and count on 80 minutes. That is the same as 1 hour 20 minutes. Go on 1 hour to 3:45 pm, then 15 minutes to 4:00 pm, then 5 minutes to 4:05 pm.",
    );
  });

  it("says that a wrong pyramid number came from the wrong operation", () => {
    expect(
      explainBrickMisses(
        [17, 12, 8],
        7,
        { kind: "subtract", whole: 12, part: 5 },
        1,
      ),
    ).toBe(
      "17 comes from adding, but the brick above is already the total. 12 is the brick above this one, not what is left. 8 is 1 too big.",
    );
  });

  it("names the very letters that went wrong in a spelling", () => {
    expect(explainMisspellings(["freind", "frxend", "zzzend"], "friend")).toBe(
      "In “freind”, the e and the i are the wrong way round. In “frxend”, letter 3 should be i, not x. In “zzzend”, 3 of the letters are different from friend.",
    );
  });

  it("tells a line that stops short from one that isn't a word at all", () => {
    expect(explainWrongLines(["FRI", "XQZ", "FRIENDX"], ["FRIEND"])).toBe(
      "“FRI” is only part of FRIEND. The line has to cover the whole word. “XQZ” isn't one of the words in the list. “FRIENDX” has FRIEND in it, but the line goes on too far.",
    );
  });

  it("finds the hidden word the Child's lines came closest to", () => {
    const first = { word: "CAT", cells: [{ row: 0, column: 0 }] };
    const second = { word: "DOG", cells: [{ row: 4, column: 4 }] };

    expect(findNearestWord([first, second], [[{ row: 4, column: 4 }]])).toBe(
      second,
    );
    expect(findNearestWord([first, second], [[{ row: 9, column: 9 }]])).toBe(
      first,
    );
  });
});

describe("joining words", () => {
  it("leaves out a sentence that would make the text too long", () => {
    const long = `${"a".repeat(longestExplanationCharacters - 5)}.`;

    expect(joinSentences([long, "Too much more.", ""])).toBe(long);
  });

  it("lists things the way a sentence does", () => {
    expect(listInWords(["1"])).toBe("1");
    expect(listInWords(["1", "2", "3"])).toBe("1, 2 and 3");
    expect(listInWords(["a", "b"], "or")).toBe("a or b");
  });
});
