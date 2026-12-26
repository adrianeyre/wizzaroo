import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadPopupPosition, storePopupPosition } from "../popup-positions.js";
import {
  facePositionKey,
  keepFaceOnScreen,
  moveFaceLabel,
  SpeakingFace,
} from "./speaking-face.js";
import {
  findSpeakingCharacter,
  showVoiceOnStage,
  startSpeaking,
  type SpeakingCharacter,
} from "./speaking-voice.js";

vi.mock("../character/character-preview.js", () => ({
  CharacterHead: ({
    readMouthOpenness,
  }: {
    readMouthOpenness?: () => number;
  }) => (
    <span
      className="character-portrait"
      data-talking={readMouthOpenness === undefined ? undefined : ""}
    />
  ),
}));

let root: Root;

const findFace = () => document.querySelector<HTMLElement>(".speaking-face");

const layOutFace = () => {
  // The face rests 12px from the left and 500px down an 800 by 600 screen.
  vi.stubGlobal("innerWidth", 800);
  vi.stubGlobal("innerHeight", 600);
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(12);
  vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockReturnValue(500);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(80);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(80);
};

const findMoveButton = (): HTMLButtonElement => {
  const button = findFace()?.querySelector("button");
  if (button === null || button === undefined) {
    throw new Error("the face has no button to move it");
  }
  return button;
};

const point = (
  target: EventTarget,
  type: string,
  { x, y }: { x: number; y: number },
) => {
  act(() => {
    target.dispatchEvent(
      new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        button: 0,
        clientX: x,
        clientY: y,
      }),
    );
  });
};

beforeEach(() => {
  localStorage.clear();
  layOutFace();
  vi.useFakeTimers();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  document.body.innerHTML = "<div id=root></div>";
  const container = document.getElementById("root");
  if (container === null) {
    throw new Error("no root");
  }
  root = createRoot(container);
  act(() => {
    root.render(<SpeakingFace />);
  });
});

afterEach(() => {
  act(() => {
    findSpeakingCharacter()?.stop();
    root.unmount();
  });
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("SpeakingFace", () => {
  it("shows nothing until a voice speaks", () => {
    expect(findFace()).toBeNull();
  });

  it("shows the speaking voice's face, talking, and hides it a moment after they stop", () => {
    let speaking: SpeakingCharacter | undefined;
    act(() => {
      speaking = startSpeaking("kofi", () => 0);
    });

    expect(findFace()?.dataset.voice).toBe("kofi");
    expect(findFace()?.hasAttribute("data-shown")).toBe(true);
    expect(findFace()?.querySelector("[data-talking]")).not.toBeNull();

    act(() => {
      speaking?.stop();
    });
    expect(findFace()?.hasAttribute("data-shown")).toBe(true);
    expect(findFace()?.querySelector("[data-talking]")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(findFace()?.hasAttribute("data-shown")).toBe(false);
  });

  it("changes face when another voice speaks, as when a Game's recording follows Read it to me", () => {
    act(() => {
      startSpeaking("adrian", () => 0);
    });
    act(() => {
      startSpeaking("cori-med", () => 0);
    });

    expect(findFace()?.dataset.voice).toBe("cori-med");
  });

  it("leaves a voice to the page's own stage when it shows that voice there", () => {
    const takeOff = showVoiceOnStage("seren");
    act(() => {
      startSpeaking("seren", () => 0);
    });

    expect(findFace()).toBeNull();
    act(() => {
      takeOff();
    });
  });

  it("is dragged anywhere on the screen, and keeps its place in this browser", () => {
    act(() => {
      startSpeaking("kofi", () => 0);
    });
    expect(findMoveButton().getAttribute("aria-label")).toBe(moveFaceLabel);

    point(findMoveButton(), "pointerdown", { x: 50, y: 540 });
    point(window, "pointermove", { x: 450, y: 240 });
    expect(findFace()?.style.translate).toBe("400px -300px");
    expect(loadPopupPosition(facePositionKey)).toBeUndefined();
    point(window, "pointerup", { x: 450, y: 240 });
    expect(loadPopupPosition(facePositionKey)).toStrictEqual({
      x: 400,
      y: -300,
    });

    point(window, "pointermove", { x: 0, y: 0 });
    expect(findFace()?.style.translate).toBe("400px -300px");
  });

  it("stays shown while it is held, even once the voice stops", () => {
    let speaking: SpeakingCharacter | undefined;
    act(() => {
      speaking = startSpeaking("kofi", () => 0);
    });
    point(findMoveButton(), "pointerdown", { x: 50, y: 540 });
    act(() => {
      speaking?.stop();
    });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(findFace()?.hasAttribute("data-shown")).toBe(true);

    point(window, "pointerup", { x: 50, y: 540 });
    expect(findFace()?.hasAttribute("data-shown")).toBe(false);
    expect(findMoveButton().tabIndex).toBe(-1);
  });

  it("opens where it was left, brought back onto a smaller screen without forgetting its place", () => {
    storePopupPosition(facePositionKey, { x: 600, y: -400 });
    act(() => {
      startSpeaking("kofi", () => 0);
    });
    expect(findFace()?.style.translate).toBe("600px -400px");

    vi.stubGlobal("innerWidth", 400);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    expect(findFace()?.style.translate).toBe("308px -400px");
    expect(loadPopupPosition(facePositionKey)).toStrictEqual({
      x: 600,
      y: -400,
    });
  });

  it("moves with the arrow keys", () => {
    act(() => {
      startSpeaking("kofi", () => 0);
    });
    act(() => {
      findMoveButton().dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }),
      );
    });

    expect(findFace()?.style.translate).toBe("0px -24px");
    expect(loadPopupPosition(facePositionKey)).toStrictEqual({ x: 0, y: -24 });
  });
});

describe("keepFaceOnScreen", () => {
  const restingBox = { left: 12, top: 500, width: 80, height: 80 };
  const screen = { width: 800, height: 600 };

  it.each([
    ["the top left", { x: -999, y: -999 }, { x: -12, y: -500 }],
    ["the bottom right", { x: 999, y: 999 }, { x: 708, y: 20 }],
  ])("keeps the whole face on the screen at %s", (_corner, offset, kept) => {
    expect(keepFaceOnScreen(offset, restingBox, screen)).toStrictEqual(kept);
  });
});
