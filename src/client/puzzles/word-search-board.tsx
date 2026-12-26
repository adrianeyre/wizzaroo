import {
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  spellingSkillByYear,
  spellingWordLists,
} from "../../curriculum/spelling-words.js";
import { ReadAloudMessage } from "../read-aloud-button.js";
import type { PuzzleBoardProps } from "./puzzle-play.js";
import { isSameCell, type GridCell } from "./shuffle.js";
import {
  explainHiddenWord,
  explainWrongLines,
  findNearestWord,
} from "./spelling-explanations.js";
import { StepExplanationList } from "./step-explanation-list.js";
import {
  isOutOfTries,
  settleRight,
  settleShown,
  type SettledStep,
} from "./step-explanations.js";
import {
  buildStraightLine,
  buildWordSearch,
  findWordOnLine,
  wordSearchPlans,
  type PlacedWord,
} from "./word-search.js";

export const foundWordColours = [
  "#f97316",
  "#22c55e",
  "#3b82f6",
  "#ec4899",
  "#a855f7",
  "#eab308",
  "#14b8a6",
  "#ef4444",
  "#6366f1",
];

type Feedback =
  | { kind: "none" }
  | { kind: "found"; word: string }
  | { kind: "shown"; word: string }
  | { kind: "again"; word: string }
  | { kind: "wrong" }
  | { kind: "not-straight" };

const describeFeedback = (feedback: Feedback, wordsLeft: number): string => {
  switch (feedback.kind) {
    case "none":
      return "Tap or drag across a hidden word.";
    case "found":
      return wordsLeft === 0
        ? `You found ${feedback.word}! That's every word.`
        : `You found ${feedback.word}! ${String(wordsLeft)} to go.`;
    case "shown":
      return wordsLeft === 0
        ? `${feedback.word} was the last word, and it's marked for you now.`
        : `${feedback.word} was hiding here, so it's marked for you. ${String(wordsLeft)} to go.`;
    case "again":
      return `You've already found ${feedback.word}.`;
    case "wrong":
      return "That's not one of the words. Keep looking!";
    case "not-straight":
      return "Words go in straight lines: across, down or corner to corner.";
  }
};

const readCellFromPoint = (clientX: number, clientY: number) => {
  const element = document.elementFromPoint(clientX, clientY);
  const cell = element?.closest<HTMLElement>("[data-row]");
  if (cell === null || cell === undefined) {
    return undefined;
  }
  return { row: Number(cell.dataset.row), column: Number(cell.dataset.column) };
};

const arrowSteps: Record<string, GridCell | undefined> = {
  ArrowUp: { row: -1, column: 0 },
  ArrowDown: { row: 1, column: 0 },
  ArrowLeft: { row: 0, column: -1 },
  ArrowRight: { row: 0, column: 1 },
};

const LineMark = ({
  cells,
  colour,
  className,
}: {
  cells: readonly GridCell[];
  colour: string;
  className: string;
}) => {
  const first = cells[0];
  const last = cells[cells.length - 1];
  return (
    <line
      className={className}
      x1={first.column + 0.5}
      y1={first.row + 0.5}
      x2={last.column + 0.5}
      y2={last.row + 0.5}
      stroke={colour}
    />
  );
};

interface WrongLine {
  cells: readonly GridCell[];
  letters: string;
}

export const WordSearchBoard = ({
  yearGroup,
  random,
  onStepAnswered,
  onSolved,
}: PuzzleBoardProps) => {
  const spellingWords = spellingWordLists[spellingSkillByYear[yearGroup]];
  const [wordSearch] = useState(() =>
    buildWordSearch(
      spellingWords.map(({ word }) => word),
      wordSearchPlans[yearGroup],
      random,
    ),
  );
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [wrongLines, setWrongLines] = useState<readonly WrongLine[]>([]);
  const [settledSteps, setSettledSteps] = useState<readonly SettledStep[]>([]);
  const [anchor, setAnchor] = useState<GridCell>();
  const [reach, setReach] = useState<GridCell>();
  const [isDragging, setIsDragging] = useState(false);
  const [focusedCell, setFocusedCell] = useState<GridCell>({
    row: 0,
    column: 0,
  });
  const [feedback, setFeedback] = useState<Feedback>({ kind: "none" });
  const [shakeCount, setShakeCount] = useState(0);
  const { size, letters, words } = wordSearch;

  const colourOf = (placedWord: PlacedWord) =>
    foundWordColours[words.indexOf(placedWord) % foundWordColours.length];

  const settleWord = (
    placedWord: PlacedWord,
    lines: readonly WrongLine[],
    isShown: boolean,
  ) => {
    const spellingWord = spellingWords.find(
      ({ word }) => word.toUpperCase() === placedWord.word,
    );
    if (spellingWord !== undefined) {
      const whyRight = explainHiddenWord(spellingWord, placedWord, size);
      const lineLetters = lines.map((line) => line.letters);
      setSettledSteps([
        isShown
          ? settleShown(
              placedWord.word,
              {
                whyRight,
                whyNot: explainWrongLines(
                  lineLetters,
                  words.map(({ word }) => word),
                ),
              },
              lineLetters,
            )
          : settleRight(placedWord.word, whyRight),
      ]);
    }
    const nowFound = [...foundWords, placedWord.word];
    setFoundWords(nowFound);
    setFeedback({ kind: isShown ? "shown" : "found", word: placedWord.word });
    onStepAnswered(lines.length);
    setWrongLines([]);
    if (nowFound.length === words.length) {
      onSolved();
    }
  };

  const checkLine = (start: GridCell, end: GridCell) => {
    setAnchor(undefined);
    setReach(undefined);
    const line = buildStraightLine(start, end);
    if (line === undefined) {
      setFeedback({ kind: "not-straight" });
      return;
    }
    const placedWord = findWordOnLine(wordSearch, line);
    if (placedWord === undefined) {
      const nowLines = [
        ...wrongLines,
        {
          cells: line,
          letters: line.map(({ row, column }) => letters[row][column]).join(""),
        },
      ];
      const nearest = findNearestWord(
        words.filter(({ word }) => !foundWords.includes(word)),
        nowLines.map(({ cells }) => cells),
      );
      if (nearest === undefined) {
        setFeedback({ kind: "none" });
        return;
      }
      if (isOutOfTries(nowLines.length)) {
        settleWord(nearest, nowLines, true);
        return;
      }
      setWrongLines(nowLines);
      setFeedback({ kind: "wrong" });
      setShakeCount((count) => count + 1);
      return;
    }
    if (foundWords.includes(placedWord.word)) {
      setFeedback({ kind: "again", word: placedWord.word });
      return;
    }
    settleWord(placedWord, wrongLines, false);
  };

  const chooseCell = (cell: GridCell) => {
    if (anchor === undefined) {
      setAnchor(cell);
      setReach(cell);
      return;
    }
    if (isSameCell(anchor, cell)) {
      setAnchor(undefined);
      setReach(undefined);
      return;
    }
    checkLine(anchor, cell);
  };

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const cell = readCellFromPoint(event.clientX, event.clientY);
    if (cell === undefined) {
      return;
    }
    event.preventDefault();
    setIsDragging(true);
    setFocusedCell(cell);
    if (anchor === undefined) {
      setAnchor(cell);
    }
    setReach(cell);
  };

  const followDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) {
      return;
    }
    const cell = readCellFromPoint(event.clientX, event.clientY);
    if (cell !== undefined) {
      setReach(cell);
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) {
      return;
    }
    setIsDragging(false);
    const cell = readCellFromPoint(event.clientX, event.clientY) ?? reach;
    if (anchor === undefined || cell === undefined) {
      return;
    }
    if (!isSameCell(anchor, cell)) {
      checkLine(anchor, cell);
    }
  };

  const moveFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = arrowSteps[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const next = {
      row: Math.min(size - 1, Math.max(0, focusedCell.row + step.row)),
      column: Math.min(size - 1, Math.max(0, focusedCell.column + step.column)),
    };
    setFocusedCell(next);
    if (anchor !== undefined) {
      setReach(next);
    }
    document
      .querySelector<HTMLElement>(
        `[data-row="${String(next.row)}"][data-column="${String(next.column)}"]`,
      )
      ?.focus();
  };

  const selection =
    anchor === undefined || reach === undefined
      ? undefined
      : buildStraightLine(anchor, reach);
  const wordsLeft = words.length - foundWords.length;

  return (
    <div className="puzzle-play-area">
      <div className="puzzle-board-card">
        <div
          key={shakeCount}
          className={
            shakeCount > 0 && feedback.kind === "wrong"
              ? "word-grid shaking"
              : "word-grid"
          }
          role="grid"
          aria-label={`Word search, ${String(size)} by ${String(size)} letters`}
          style={{ "--grid-size": size }}
          onPointerDown={startDrag}
          onPointerMove={followDrag}
          onPointerUp={endDrag}
          onPointerCancel={() => {
            setIsDragging(false);
          }}
          onKeyDown={moveFocus}
        >
          <svg
            className="word-grid-marks"
            viewBox={`0 0 ${String(size)} ${String(size)}`}
            aria-hidden="true"
          >
            {words
              .filter(({ word }) => foundWords.includes(word))
              .map((placedWord) => (
                <LineMark
                  key={placedWord.word}
                  className="found-mark"
                  cells={placedWord.cells}
                  colour={colourOf(placedWord)}
                />
              ))}
            {selection === undefined ? null : (
              <LineMark
                className="selection-mark"
                cells={selection}
                colour="#fbbf24"
              />
            )}
          </svg>
          {letters.map((row, rowIndex) => (
            <div key={rowIndex} role="row" className="word-grid-row">
              {row.map((letter, columnIndex) => {
                const cell = { row: rowIndex, column: columnIndex };
                const isAnchor =
                  anchor !== undefined && isSameCell(anchor, cell);
                return (
                  <button
                    key={columnIndex}
                    type="button"
                    role="gridcell"
                    className={isAnchor ? "word-cell anchor" : "word-cell"}
                    data-row={rowIndex}
                    data-column={columnIndex}
                    tabIndex={isSameCell(focusedCell, cell) ? 0 : -1}
                    aria-label={`${letter}, row ${String(rowIndex + 1)}, column ${String(columnIndex + 1)}`}
                    aria-pressed={isAnchor}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        chooseCell(cell);
                      }
                    }}
                    onFocus={() => {
                      setFocusedCell(cell);
                    }}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <aside className="puzzle-side-card" aria-label="Words to find">
        <ReadAloudMessage>
          <p className="puzzle-status" role="status">
            {describeFeedback(feedback, wordsLeft)}
          </p>
        </ReadAloudMessage>
        <StepExplanationList steps={settledSteps} />
        <p className="puzzle-count">
          <strong>{foundWords.length}</strong> of {words.length} words found
        </p>
        <ul className="word-list">
          {words.map((placedWord) => {
            const isFound = foundWords.includes(placedWord.word);
            return (
              <li
                key={placedWord.word}
                className={isFound ? "found" : undefined}
                style={{ "--word-colour": colourOf(placedWord) }}
              >
                <span className="word-dot" aria-hidden="true" />
                {placedWord.word.toLowerCase()}
                {isFound ? (
                  <span className="visually-hidden">, found</span>
                ) : null}
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
};
