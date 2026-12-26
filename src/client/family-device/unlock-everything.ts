import { useEffect, useState } from "react";
import {
  catalogue,
  type CharacterLoadout,
  type RoomLoadout,
} from "../../curriculum/catalogue.js";
import { isItemHeld, type ChildRewards } from "../../curriculum/rewards.js";
import { isTypingTarget } from "../islands/island-explore-hud.js";

// Some browsers report a Mac's British ` key, beside the left Shift, as IntlBackslash.
const isUnlockShortcut = (event: KeyboardEvent): boolean =>
  event.shiftKey &&
  !event.ctrlKey &&
  !event.altKey &&
  !event.metaKey &&
  (event.code === "Backquote" ||
    (event.code === "IntlBackslash" && ["~", "`"].includes(event.key)));

/** Whether everything is unlocked, which each press of Shift + ` switches once a Parent allows it for the Child. */
export const useUnlockEverything = (isAllowed: boolean): boolean => {
  const [isEverythingUnlocked, setIsEverythingUnlocked] = useState(false);
  useEffect(() => {
    if (!isAllowed) {
      return undefined;
    }
    const switchLocks = (event: KeyboardEvent) => {
      if (
        event.repeat ||
        !isUnlockShortcut(event) ||
        isTypingTarget(event.target)
      ) {
        return;
      }
      event.preventDefault();
      setIsEverythingUnlocked((isUnlocked) => !isUnlocked);
    };
    window.addEventListener("keydown", switchLocks);
    return () => {
      window.removeEventListener("keydown", switchLocks);
    };
  }, [isAllowed]);
  return isAllowed && isEverythingUnlocked;
};

export const holdEveryItem = (rewards: ChildRewards): ChildRewards => ({
  ...rewards,
  heldItemIds: catalogue.map(({ id }) => id),
});

/** Whether the Child really holds every Item chosen, not only while everything is unlocked. */
export const isEveryChoiceHeld = (
  rewards: ChildRewards,
  choices: CharacterLoadout | RoomLoadout,
): boolean => {
  const chosenIds = new Set<string>(Object.values(choices));
  return catalogue.every(
    (item) => !chosenIds.has(item.id) || isItemHeld(rewards, item),
  );
};
