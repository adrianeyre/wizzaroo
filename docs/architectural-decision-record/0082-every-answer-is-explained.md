# Every answer is explained

> **Personal use only.** Wizzaroo is intended for your own personal use only. It is not intended for use with or by a school, teacher, parent or student. Only use it for yourself.

A right answer popped and the next Question came at once; a wrong one gave a hint, and the last choice left was the right one. A Child could finish a Mission without learning why an answer was right. The owner asked for a full explanation in every Game, aimed at a Child of the Year of the Island they are on: why a right answer is right, and, once every try is used, what is correct and what isn't.

## What a Child sees

- **A right answer** opens a panel saying why it is right.
- **Out of tries**, the panel shows the right answer and why, then each wrong choice the Child made and why the others aren't right.
- **The Child decides when to go on.** The panel stays until they press its button, which has the focus, and has a Read it to me button.

"All the tries" depends on the Game:

| Game                         | Tries before the answer is shown                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Mission                      | Until only the right choice is left, so three wrong of four choices                                                |
| Puzzle                       | Three wrong tries at one step; the mine sweeper settles on the first mine dug up                                   |
| Check: Practice and warm-ups | Two wrong answers                                                                                                  |
| Check: Timed Check           | One answer each, as in the real assessment; every explanation comes at the end, so reading never uses up the clock |
| Quest question               | Both wrong choices                                                                                                 |

A Puzzle's explanations are listed step by step, and **Finish** goes on to its celebration.

## Where the words come from

- **Written questions carry their own.** `whyRight` and `whyNot` are required on every question in the curriculum files (`src/curriculum/answer-explanations.ts`), 15 to 420 characters each. The loader refuses a question without them, so a new one can't be added unexplained.
- **Generated questions build theirs** from the same numbers as the question (`maths-explanations.ts`, `arithmetic-explanations.ts` and each Puzzle's `*-explanations.ts`), such as counting on for Year 1 and place value or common denominators for Year 6.

## Consequences

- What is recorded doesn't change: right first time, and how many wrong answers came first. A shown answer never counts as right first time.
- A Mission takes longer, as each Question ends with something to read, so a Child reaches the celebration by choice, not by a timer.
- The explanations add 1.9 MB to the offline download before compression, taking it from 18.6 MB to 20.4 MB. It was already over the 15 MB starting limit in the [performance budget](../performance-budget.md).
- They were written without a teacher's review. A mistake is corrected in the question's own entry.
