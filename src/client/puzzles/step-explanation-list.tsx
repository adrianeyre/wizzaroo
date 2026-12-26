import { AnswerExplanationPanel } from "../answer-explanation.js";
import type { SettledStep } from "./step-explanations.js";

/**
 * Why the step just settled is right. It stays until the next step is
 * settled, and has no button, so the Child's focus stays on the board. One
 * letter of a crossword can settle two steps at once, so it takes a list.
 */
export const StepExplanationList = ({
  steps,
}: {
  steps: readonly SettledStep[];
}) =>
  steps.length === 0 ? null : (
    <div className="puzzle-explanations">
      {steps.map((step, index) => (
        <AnswerExplanationPanel key={index} {...step} />
      ))}
    </div>
  );
