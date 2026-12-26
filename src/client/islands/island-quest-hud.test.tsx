import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { islandQuests } from "../../curriculum/island-quests.js";
import { QuestQuestionCard } from "./island-quest-hud.js";

const puzzle = islandQuests
  .flatMap(({ puzzles }) => puzzles)
  .find(({ question }) => question !== undefined);
const question = puzzle?.question;
if (puzzle === undefined || question === undefined) {
  throw new Error("no Quest asks a question");
}
const answer = question.choices[question.answer];
const wrongChoices = question.choices.filter((choice) => choice !== answer);

let root: Root;
let onAnswered: ReturnType<typeof vi.fn<() => void>>;
let onClose: ReturnType<typeof vi.fn<() => void>>;

const press = (name: string) => {
  const button = [...document.querySelectorAll("button")].find(
    ({ textContent }) => textContent === name,
  );
  if (button === undefined) {
    throw new Error(`there is no button "${name}"`);
  }
  act(() => {
    button.click();
  });
};

beforeEach(() => {
  onAnswered = vi.fn<() => void>();
  onClose = vi.fn<() => void>();
  const container = document.createElement("div");
  document.body.replaceChildren(container);
  root = createRoot(container);
  act(() => {
    root.render(
      <QuestQuestionCard
        puzzle={puzzle}
        onAnswered={onAnswered}
        onClose={onClose}
      />,
    );
  });
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
});

describe("QuestQuestionCard", () => {
  it("says why the right answer is right before the Quest carries on", () => {
    press(answer);

    expect(document.body.textContent).toContain(question.whyRight);
    expect(document.body.textContent).not.toContain(question.whyNot);
    expect(onAnswered).not.toHaveBeenCalled();
    press("Carry on");
    expect(onAnswered).toHaveBeenCalledTimes(1);
  });

  it("shows the answer and why the others aren't right once both have been tried", () => {
    const [first, second] = wrongChoices;
    press(first);
    expect(document.body.textContent).toContain("Not quite!");
    expect(document.body.textContent).not.toContain(question.whyRight);
    press(second);

    expect(document.body.textContent).toContain(question.whyRight);
    expect(document.body.textContent).toContain(question.whyNot);
    press("Carry on");
    expect(onAnswered).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
  });
});
