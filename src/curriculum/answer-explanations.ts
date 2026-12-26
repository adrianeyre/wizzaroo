import { InvalidCurriculumFileError } from "./curriculum-file.js";

/**
 * What a Child is told once a question is settled, in words for the Year
 * Group of the Island they are on.
 */
export interface AnswerExplanation {
  /** Why the right answer is right, shown however the question was settled. */
  whyRight: string;
  /** Why the other choices aren't, shown once every try has been used. */
  whyNot: string;
}

export const explanationFields = ["whyRight", "whyNot"] as const;

export const shortestExplanationCharacters = 15;
export const longestExplanationCharacters = 420;

const readExplanationText = (value: unknown, describedAs: string): string => {
  if (
    typeof value !== "string" ||
    value.trim().length < shortestExplanationCharacters
  ) {
    throw new InvalidCurriculumFileError(
      `${describedAs} needs a sentence of at least ${String(shortestExplanationCharacters)} characters`,
    );
  }
  if (value.length > longestExplanationCharacters) {
    throw new InvalidCurriculumFileError(
      `${describedAs} must be ${String(longestExplanationCharacters)} characters or fewer`,
    );
  }
  return value;
};

/** Reads the explanation every question written in a curriculum file carries. */
export const readExplanation = (
  fields: ReadonlyMap<string, unknown>,
  describedAs: string,
): AnswerExplanation => ({
  whyRight: readExplanationText(
    fields.get("whyRight"),
    `Why the answer is right in ${describedAs}`,
  ),
  whyNot: readExplanationText(
    fields.get("whyNot"),
    `Why the other choices are wrong in ${describedAs}`,
  ),
});
