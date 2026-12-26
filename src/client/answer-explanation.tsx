import { useEffect, useId, useRef } from "react";
import type { AnswerExplanation } from "../curriculum/answer-explanations.js";
import { ReadAloudButton } from "./read-aloud-button.js";

export const explanationRightTitle = "Well done! That's right.";
export const explanationShownTitle = "Let's find out why.";
export const whyRightHeading = "Why it's right";
export const whyNotHeading = "What wasn't right";

export type ExplanationTone = "right" | "answer-shown";

interface AnswerExplanationPanelProps extends AnswerExplanation {
  /** Right when the Child got there; answer-shown when they used up every try. */
  tone: ExplanationTone;
  /** The right answer in words. */
  answer: string;
  /** The choices the Child tried that weren't right, in words. */
  wrongAnswers?: readonly string[];
  /** Something more to know, such as a History quest's fact. */
  fact?: string;
  continueLabel?: string;
  /** Undefined where the Child carries on by themselves, so no button shows. */
  onContinue?: () => void;
}

/**
 * Why an answer is right and, once every try has been used, why the others
 * aren't, shown when a question is settled. It waits for the Child to press
 * the button, so they have as long as they like to read it.
 */
export const AnswerExplanationPanel = ({
  tone,
  answer,
  whyRight,
  whyNot,
  wrongAnswers = [],
  fact,
  continueLabel = "Next question",
  onContinue,
}: AnswerExplanationPanelProps) => {
  const titleId = useId();
  const panel = useRef<HTMLElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);
  const isAnswerShown = tone === "answer-shown";
  useEffect(() => {
    if (continueButton.current === null) {
      return;
    }
    // Ready to carry on by keyboard, but starting from the top of the words.
    continueButton.current.focus({ preventScroll: true });
    if (typeof panel.current?.scrollIntoView === "function") {
      panel.current.scrollIntoView({ block: "nearest" });
    }
  }, []);

  return (
    <section
      ref={panel}
      className={`answer-explanation ${tone}`}
      aria-labelledby={titleId}
      data-read-aloud-section
    >
      <div className="answer-explanation-words" role="status">
        <h2 id={titleId}>
          {isAnswerShown ? explanationShownTitle : explanationRightTitle}
        </h2>
        <p className="answer-explanation-answer">
          The answer is <strong>{answer}</strong>.
        </p>
        <div className="answer-explanation-part is-right">
          <h3>{whyRightHeading}</h3>
          <p>{whyRight}</p>
          {fact === undefined ? null : <p>Did you know? {fact}</p>}
        </div>
        {isAnswerShown ? (
          <div className="answer-explanation-part is-wrong">
            <h3>{whyNotHeading}</h3>
            {wrongAnswers.length === 0 ? null : (
              <ul className="answer-explanation-tried">
                {wrongAnswers.map((wrongAnswer) => (
                  <li key={wrongAnswer}>{wrongAnswer}</li>
                ))}
              </ul>
            )}
            <p>{whyNot}</p>
          </div>
        ) : null}
      </div>
      <div className="answer-explanation-actions">
        <ReadAloudButton className="read-aloud" readsSection />
        {onContinue === undefined ? null : (
          <button
            ref={continueButton}
            type="button"
            className="answer-explanation-continue"
            data-read-aloud-skip=""
            onClick={onContinue}
          >
            {continueLabel}
          </button>
        )}
      </div>
    </section>
  );
};
