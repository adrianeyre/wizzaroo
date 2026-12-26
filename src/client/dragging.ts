import type { PointerEvent as ReactPointerEvent } from "react";
import type { PopupOffset } from "./popup-positions.js";

const nudgePixels = 24;

/** How far each arrow key moves something that can be dragged. */
export const arrowKeyNudges: Partial<Record<string, PopupOffset>> = {
  ArrowLeft: { x: -nudgePixels, y: 0 },
  ArrowRight: { x: nudgePixels, y: 0 },
  ArrowUp: { x: 0, y: -nudgePixels },
  ArrowDown: { x: 0, y: nudgePixels },
};

export const findScreen = () => ({
  width: window.innerWidth,
  height: window.innerHeight,
});

/** Follows the pointer that pressed until it lets go, wherever it goes. */
export const followDrag = (
  event: ReactPointerEvent<HTMLElement>,
  {
    offset,
    keepOnScreen,
    onDragged,
    onDropped,
  }: {
    offset: PopupOffset;
    keepOnScreen: (offset: PopupOffset) => PopupOffset;
    onDragged: (offset: PopupOffset) => void;
    onDropped: (offset: PopupOffset) => void;
  },
): void => {
  event.preventDefault();
  event.stopPropagation();
  const { pointerId } = event;
  const grabbedAt = {
    x: event.clientX - offset.x,
    y: event.clientY - offset.y,
  };
  let dragged = offset;
  const followPointer = (moved: PointerEvent) => {
    if (moved.pointerId !== pointerId) {
      return;
    }
    dragged = keepOnScreen({
      x: moved.clientX - grabbedAt.x,
      y: moved.clientY - grabbedAt.y,
    });
    onDragged(dragged);
  };
  const stopDragging = (released: PointerEvent) => {
    if (released.pointerId !== pointerId) {
      return;
    }
    window.removeEventListener("pointermove", followPointer);
    window.removeEventListener("pointerup", stopDragging);
    window.removeEventListener("pointercancel", stopDragging);
    onDropped(dragged);
  };
  window.addEventListener("pointermove", followPointer);
  window.addEventListener("pointerup", stopDragging);
  window.addEventListener("pointercancel", stopDragging);
};
