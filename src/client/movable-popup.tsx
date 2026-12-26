import {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { arrowKeyNudges, findScreen, followDrag } from "./dragging.js";
import {
  loadPopupPosition,
  storePopupPosition,
  type PopupOffset,
} from "./popup-positions.js";
import { ReadAloudButton } from "./read-aloud-button.js";

const keptOnScreenPixels = 64;

export const movePopupLabel = "Move this box: drag it, or use the arrow keys";

export const keepPopupOnScreen = (
  offset: PopupOffset,
  restingBox: { left: number; top: number; width: number; height: number },
  screen: { width: number; height: number },
): PopupOffset => ({
  x: Math.min(
    Math.max(0, screen.width - restingBox.left - keptOnScreenPixels),
    Math.max(
      Math.min(0, keptOnScreenPixels - restingBox.left - restingBox.width),
      offset.x,
    ),
  ),
  y: Math.min(
    Math.max(0, screen.height - restingBox.top - keptOnScreenPixels),
    Math.max(Math.min(0, -restingBox.top), offset.y),
  ),
});

const isControl = (target: EventTarget | null): boolean =>
  target instanceof Element &&
  target.closest("button, a, input, select, textarea, label") !== null;

const findRestingBox = (popup: Element, offset: PopupOffset) => {
  const box = popup.getBoundingClientRect();
  return {
    left: box.left - offset.x,
    top: box.top - offset.y,
    width: box.width,
    height: box.height,
  };
};

const MoveGripIcon = () => (
  <svg
    className="line-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M5 9h14" />
    <path d="M5 15h14" />
  </svg>
);

const restingOffset: PopupOffset = { x: 0, y: 0 };

export const MovablePopup = ({
  positionKey,
  className,
  style,
  children,
  isReadAloud = true,
  ...sectionProps
}: ComponentPropsWithoutRef<"section"> & {
  positionKey: string;
  /** Whether it has a button that reads its words out loud; on by default. */
  isReadAloud?: boolean;
}) => {
  const popupRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState<PopupOffset>(
    () => loadPopupPosition(positionKey) ?? restingOffset,
  );

  useLayoutEffect(() => {
    const popup = popupRef.current;
    if (popup === null) {
      return;
    }
    setOffset((stored) =>
      keepPopupOnScreen(stored, findRestingBox(popup, stored), findScreen()),
    );
  }, []);

  const moveTo = (moved: PopupOffset) => {
    setOffset(moved);
    storePopupPosition(positionKey, moved);
  };

  const startDragging = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0 || isControl(event.target)) {
      return;
    }
    const restingBox = findRestingBox(event.currentTarget, offset);
    followDrag(event, {
      offset,
      keepOnScreen: (moved) =>
        keepPopupOnScreen(moved, restingBox, findScreen()),
      onDragged: setOffset,
      onDropped: moveTo,
    });
  };

  const nudgePopup = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const nudge = arrowKeyNudges[event.key];
    const popup = event.currentTarget.closest("section");
    if (nudge === undefined || popup === null) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    moveTo(
      keepPopupOnScreen(
        { x: offset.x + nudge.x, y: offset.y + nudge.y },
        findRestingBox(popup, offset),
        findScreen(),
      ),
    );
  };

  return (
    <section
      {...sectionProps}
      ref={popupRef}
      className={`${className ?? ""} movable-popup`.trim()}
      style={{
        ...style,
        translate: `${String(offset.x)}px ${String(offset.y)}px`,
      }}
      onPointerDown={startDragging}
    >
      <button
        type="button"
        className="popup-move"
        aria-label={movePopupLabel}
        onKeyDown={nudgePopup}
      >
        <MoveGripIcon />
      </button>
      {children}
      {isReadAloud ? (
        <ReadAloudButton className="read-aloud popup-read-aloud" readsSection />
      ) : null}
    </section>
  );
};
