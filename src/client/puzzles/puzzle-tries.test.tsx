import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  explanationRightTitle,
  explanationShownTitle,
} from "../answer-explanation.js";
import type { YearGroup } from "../../curriculum/skills.js";
import {
  spellingSkillByYear,
  spellingWordLists,
} from "../../curriculum/spelling-words.js";
import type { PuzzleGameType } from "../../curriculum/world-map.js";
import type { PracticeRecord } from "../family-device/family-device-page.js";
import { buildRandom } from "../world-map-terrain.js";
import { buildBingoGame, formatBingoNumber } from "./bingo.js";
import { dealClockPairs } from "./clock-pairs.js";
import {
  buildCrossword,
  crosswordWordCounts,
  listEntryCells,
} from "./crossword.js";
import { buildNumberPyramid, numberPyramidPlans } from "./number-pyramid.js";
import { buildNumberTrail, formatTrailNumber } from "./number-trail.js";
import { PuzzlePlay } from "./puzzle-play.js";
import { buildRingSortPuzzle } from "./ring-sort.js";
import {
  buildParade,
  describeWagon,
  isRightNextWagon,
  joinTokens,
} from "./sentence-parade.js";
import { triesPerStep } from "./step-explanations.js";
import { pickTightropeWords } from "./tightrope-words.js";

const seed = 11;
let root: Root;
let recordPractice: ReturnType<typeof vi.fn<(record: PracticeRecord) => void>>;
let onSolved: ReturnType<typeof vi.fn<() => void>>;

const showPuzzle = (gameType: PuzzleGameType, yearGroup: YearGroup) => {
  act(() => {
    root.render(
      <PuzzlePlay
        gameType={gameType}
        yearGroup={yearGroup}
        random={buildRandom(seed)}
        buildId={() => "activity-1"}
        readTime={() => 0}
        recordPractice={recordPractice}
        onSolved={onSolved}
        leaveButton={<button type="button">Back to the map</button>}
      />,
    );
  });
};

const click = (element: Element | null | undefined) => {
  if (element === null || element === undefined) {
    throw new Error("nothing to click");
  }
  act(() => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
};

const press = (element: Element | null, key: string) => {
  act(() => {
    element?.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true }),
    );
  });
};

const typeInto = (input: HTMLInputElement | null, text: string) => {
  act(() => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )?.set?.call(input, text);
    input?.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

const listButtons = (selector: string) => [
  ...document.querySelectorAll<HTMLButtonElement>(selector),
];

const repeat = (action: () => void) => {
  for (let attempt = 0; attempt < triesPerStep; attempt++) {
    action();
  }
};

const listWrongCounts = () =>
  recordPractice.mock.calls.flatMap(([record]) =>
    record.kind === "question-answered" ? [record.wrongAnswerCount] : [],
  );

const readPanel = () => {
  const panels = document.querySelectorAll(".answer-explanation");
  expect(panels).toHaveLength(1);
  return panels[0];
};

const expectShown = (answer: string, whyNot: RegExp) => {
  const panel = readPanel();
  expect(panel.querySelector("h2")?.textContent).toBe(explanationShownTitle);
  expect(
    panel.querySelector(".answer-explanation-answer strong")?.textContent,
  ).toBe(answer);
  expect(panel.querySelector(".is-right p")?.textContent).not.toBe("");
  expect(panel.querySelector(".is-wrong > p")?.textContent).toMatch(whyNot);
  expect(
    panel.querySelectorAll(".answer-explanation-tried li").length,
  ).toBeGreaterThan(0);
  expect(listWrongCounts()).toEqual([triesPerStep]);
  expect(panel.querySelector(".answer-explanation-continue")).toBeNull();
};

const expectRight = (answer: string) => {
  const panel = readPanel();
  expect(panel.querySelector("h2")?.textContent).toBe(explanationRightTitle);
  expect(
    panel.querySelector(".answer-explanation-answer strong")?.textContent,
  ).toBe(answer);
  expect(panel.querySelector(".is-wrong")).toBeNull();
  expect(listWrongCounts().at(-1)).toBe(0);
};

beforeEach(() => {
  Reflect.set(globalThis, "IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  recordPractice = vi.fn<(record: PracticeRecord) => void>();
  onSolved = vi.fn<() => void>();
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  document.body.replaceChildren();
});

describe("a step after three wrong tries, and the next one right", () => {
  it("bingo dabs the answer and explains it", () => {
    showPuzzle("bingo", 1);
    const { calls } = buildBingoGame(1, buildRandom(seed));
    const findCell = (answer: number) =>
      listButtons(".bingo-cell").find(
        (cell) => cell.getAttribute("aria-label") === formatBingoNumber(answer),
      );

    for (const { answer } of calls.slice(1, 1 + triesPerStep)) {
      expect(document.querySelector(".answer-explanation")).toBeNull();
      click(findCell(answer));
    }
    expectShown(
      `${calls[0].text} = ${String(calls[0].answer)}`,
      /too (many|few), because/,
    );
    expect(document.querySelectorAll(".bingo-cell.dabbed")).toHaveLength(1);

    click(findCell(calls[1].answer));
    expectRight(`${calls[1].text} = ${String(calls[1].answer)}`);
  });

  it("clock pairs finds the match of the card the Child turned first", () => {
    showPuzzle("clock-pairs", 1);
    const cards = dealClockPairs(1, buildRandom(seed));
    const [first] = cards;
    const stranger = cards.findIndex(
      ({ pairKey }) => pairKey !== first.pairKey,
    );
    const missOnce = () => {
      click(listButtons(".clock-pairs-card-button")[0]);
      click(listButtons(".clock-pairs-card-button")[stranger]);
      // Tapping a turned card turns both back.
      if (listWrongCounts().length === 0) {
        click(listButtons(".clock-pairs-card-button")[0]);
      }
    };

    missOnce();
    expect(document.querySelector(".answer-explanation")).toBeNull();
    repeat(missOnce);

    expect(
      document.querySelectorAll(".clock-pairs-card-button.matched"),
    ).toHaveLength(2);
    expect(
      listButtons(".clock-pairs-card-button")[0].classList.contains("matched"),
    ).toBe(true);
    const words = cards.flatMap(({ pairKey, face }) =>
      pairKey === first.pairKey && face.kind === "words" ? [face.text] : [],
    );
    expectShown(words[0], /One card shows .* and the other shows/);
  });

  it("mahjong clears a pair that matches", () => {
    showPuzzle("mahjong", 1);
    const tilesBefore = listButtons(".mahjong-tile").length;
    const readCount = (tile: Element) =>
      parseInt(tile.getAttribute("aria-label") ?? "", 10);
    const [first, ...rest] = listButtons(".mahjong-tile.free");
    const stranger = rest.find((tile) => readCount(tile) !== readCount(first));

    repeat(() => {
      click(first);
      click(stranger);
    });

    expect(listButtons(".mahjong-tile")).toHaveLength(tilesBefore - 2);
    const answer =
      document.querySelector(".answer-explanation-answer strong")
        ?.textContent ?? "";
    expect(answer).toMatch(/\d+ with \d+/);
    expectShown(answer, /more than/);
  });

  it("sudoku fills the square in and moves on", () => {
    showPuzzle("sudoku", 6);
    const [square] = listButtons(".sudoku-cell.selected");
    let wrongTries = 0;
    while (!square.classList.contains("solved")) {
      // Two different wrong numbers can't both be right, so repeat a wrong one.
      const keys = listButtons(".number-pad-key");
      const before = listWrongCounts().length;
      click(keys[wrongTries === 0 ? 0 : 1]);
      if (listWrongCounts().length === before) {
        wrongTries++;
      }
    }
    const [count] = listWrongCounts();
    const title = readPanel().querySelector("h2")?.textContent;
    expect(title).toBe(
      count === triesPerStep ? explanationShownTitle : explanationRightTitle,
    );
    expect(square.textContent).toMatch(/^\d$/);
    expect(document.querySelector(".sudoku-cell.selected")).not.toBe(square);
  });

  it("number pyramid sets the brick in place without taking the focus", () => {
    showPuzzle("number-pyramid", 2);
    const { bricks } = buildNumberPyramid(
      numberPyramidPlans[2],
      buildRandom(seed),
    );
    const [selected] = listButtons(".number-pyramid-brick.selected");
    const { value } = bricks[Number(selected.dataset.numberPyramidBrick)];
    act(() => {
      selected.focus();
    });
    const enter = (number: number) => {
      const brick = document.querySelector(".number-pyramid-brick.selected");
      for (const digit of String(number)) {
        press(brick, digit);
      }
      press(brick, "Enter");
    };

    enter(value + 1);
    enter(value + 10);
    enter(value + 2);

    expectShown(String(value), /is 1 too big.*slip is in the tens/);
    expect(selected.textContent).toBe(String(value));
    expect(document.activeElement).toBe(selected);

    const next = document.querySelector<HTMLElement>(
      ".number-pyramid-brick.selected",
    );
    const nextValue = bricks[Number(next?.dataset.numberPyramidBrick)].value;
    enter(nextValue);
    expectRight(String(nextValue));
  });

  it("number trail fills the square in", () => {
    showPuzzle("number-trail", 1);
    const { values, blanks, sequence } = buildNumberTrail(1, buildRandom(seed));
    const enter = (value: number) => {
      const square = document.querySelector(".number-trail-square.selected");
      for (const digit of formatTrailNumber(value)) {
        press(square, digit);
      }
      press(square, "Enter");
    };
    const value = values[blanks[0]];

    enter(value + sequence.step);
    enter(value + 100);
    enter(value + 300);
    expectShown(formatTrailNumber(value), /one jump too far along/);

    enter(values[blanks[1]]);
    expectRight(formatTrailNumber(values[blanks[1]]));
  });

  it("ring sort sends the card to its ring", () => {
    showPuzzle("ring-sort", 1);
    const { cards, rings } = buildRingSortPuzzle(1, buildRandom(seed));
    const findRing = (ringId: string) =>
      document.querySelector(`[data-ring-id="${ringId}"]`);
    const wrong = rings.find(({ id }) => id !== cards[0].ringId);

    repeat(() => {
      click(findRing(wrong?.id ?? ""));
    });
    expectShown(cards[0].sortedText, /-es/);
    expect(findRing(cards[0].ringId)?.textContent).toContain(
      cards[0].sortedText,
    );

    click(findRing(cards[1].ringId));
    expectRight(cards[1].sortedText);
  });

  it("sentence parade couples the rest of the sentence", () => {
    showPuzzle("sentence-parade", 2);
    const [round] = buildParade(2, buildRandom(seed));
    const wrong = round.wagons.find(
      ({ text }) => !isRightNextWagon(round, [], text),
    );
    const label = `Wagon: ${describeWagon(wrong?.text ?? "")}`;

    repeat(() => {
      click(
        listButtons(".sentence-parade-station button").find(
          (wagon) => wagon.getAttribute("aria-label") === label,
        ),
      );
    });

    expectShown(joinTokens(round.orders[0]), /./);
    expect(readPanel().textContent).toContain(round.why);
    expect(
      document.querySelector(".sentence-parade-built-sentence")?.textContent,
    ).toBe(joinTokens(round.orders[0]));
    expect(document.querySelector(".sentence-parade-next")).not.toBeNull();
  });

  it("tightrope words spells the word", () => {
    showPuzzle("tightrope-words", 1);
    const [{ word, rule }] = pickTightropeWords(1, buildRandom(seed));

    repeat(() => {
      click(document.querySelector('[data-letter="q"]'));
    });

    expectShown(word, new RegExp(`^The first letter of ${word} is ${word[0]}`));
    expect(readPanel().textContent).toContain(rule);
    expect(document.querySelectorAll(".tightrope-words-letter")).toHaveLength(
      word.length,
    );
  });

  it("word search marks the word nearest to the Child's lines", () => {
    showPuzzle("word-search", 1);
    const findCell = (row: number, column: number) =>
      document.querySelector(
        `[data-row="${String(row)}"][data-column="${String(column)}"]`,
      );

    repeat(() => {
      press(findCell(6, 6), "Enter");
      press(findCell(6, 5), "Enter");
    });

    const answer =
      document.querySelector(".answer-explanation-answer strong")
        ?.textContent ?? "";
    expectShown(answer, /^“[A-Z]{2}” is/);
    expect(document.querySelector(".word-list .found")?.textContent).toContain(
      answer.toLowerCase(),
    );
  });

  it("crossword writes the word in", () => {
    showPuzzle("crossword", 1);
    const { entries } = buildCrossword(
      spellingWordLists[spellingSkillByYear[1]],
      crosswordWordCounts[1],
      buildRandom(seed),
    );
    const [entry] = entries;
    const cells = listEntryCells(entry);
    const findInput = (position: number) =>
      document.querySelector<HTMLInputElement>(
        `[data-crossword-cell="${String(cells[position].row)},${String(cells[position].column)}"]`,
      );

    cells.slice(1).forEach((_, offset) => {
      typeInto(findInput(offset + 1), entry.answer[offset + 1]);
    });
    repeat(() => {
      expect(document.querySelector(".answer-shown")).toBeNull();
      typeInto(findInput(0), "Q");
    });

    expect(findInput(0)?.value).toBe(entry.answer[0]);
    expect(findInput(0)?.readOnly).toBe(true);
    expectShown(
      entry.answer.toLowerCase(),
      new RegExp(`letter 1 should be ${entry.answer[0].toLowerCase()}, not q`),
    );
  });

  it("mine sweeper explains each sum, and what gave a dug mine away", () => {
    showPuzzle("mine-sweeper", 1);
    click(listButtons(".mine-cell")[14]);
    const cells = listButtons(".mine-cell");
    const clue = cells.find((cell) => cell.querySelector(".mine-fact"));
    click(clue);
    expect(readPanel().querySelector("h2")?.textContent).toBe(
      explanationRightTitle,
    );
    expect(readPanel().textContent).toMatch(
      /\d [+−] \d = \d.*touching this one (is a mine|are mines)/,
    );

    for (const cell of cells) {
      if (listWrongCounts().length === 0) {
        click(cell);
      }
    }
    expect(listWrongCounts()).toEqual([1]);
    expect(readPanel().querySelector("h2")?.textContent).toBe(
      explanationShownTitle,
    );
    expect(readPanel().textContent).toMatch(/a mine in row \d, column \d/);
  });
});

describe("the last step of a puzzle", () => {
  it("records the finish at once, and stays on screen until the Child presses Finish", () => {
    showPuzzle("ring-sort", 1);
    const { cards } = buildRingSortPuzzle(1, buildRandom(seed));
    for (const { ringId } of cards) {
      expect(document.querySelector(".puzzle-finish")).toBeNull();
      click(document.querySelector(`[data-ring-id="${ringId}"]`));
    }

    expect(
      recordPractice.mock.calls.filter(
        ([{ kind }]) => kind === "activity-finished",
      ),
    ).toHaveLength(1);
    expect(onSolved).not.toHaveBeenCalled();
    expect(readPanel().textContent).toContain(
      cards[cards.length - 1].explanation,
    );

    const finish = document.querySelector(".puzzle-finish button");
    expect(finish?.textContent).toBe("Finish");
    click(finish);
    expect(onSolved).toHaveBeenCalledTimes(1);
  });

  it.each<PuzzleGameType>(["ring-sort", "tightrope-words", "bingo"])(
    "can be reached in %s with nothing but wrong tries",
    (gameType) => {
      showPuzzle(gameType, 1);
      const selector = {
        "ring-sort": "[data-ring-id]",
        "tightrope-words": '[data-letter="q"], .tightrope-words-next',
        bingo: ".bingo-cell:not(.dabbed)",
      };
      const chosen =
        gameType === "ring-sort" ||
        gameType === "tightrope-words" ||
        gameType === "bingo"
          ? selector[gameType]
          : "";
      for (let tap = 0; tap < 200; tap++) {
        if (document.querySelector(".puzzle-finish") !== null) {
          break;
        }
        click(document.querySelector(chosen));
      }

      expect(document.querySelector(".puzzle-finish")).not.toBeNull();
    },
  );
});
