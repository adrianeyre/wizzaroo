import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { CharacterHead } from "../character/character-preview.js";
import { arrowKeyNudges, findScreen, followDrag } from "../dragging.js";
import {
  loadPopupPosition,
  storePopupPosition,
  type PopupOffset,
} from "../popup-positions.js";
import {
  findMouthOpenness,
  findSpeakingCharacter,
  isVoiceOnStage,
  subscribeToSpeaking,
} from "./speaking-voice.js";
import { voiceCharacters, type VoiceCharacterId } from "./voice-characters.js";

/** Long enough to bridge the gap between two sentences or lines, so the face doesn't flicker. */
const lingerMilliseconds = 450;

const findShownVoice = (): VoiceCharacterId | undefined => {
  const speaking = findSpeakingCharacter();
  return speaking === undefined || isVoiceOnStage(speaking.voice)
    ? undefined
    : speaking.voice;
};

/** The voice whose face shows now: the one speaking, kept a moment after it stops. */
export const useShownVoice = (): {
  voice: VoiceCharacterId | undefined;
  isSpeaking: boolean;
} => {
  const speakingVoice = useSyncExternalStore(
    subscribeToSpeaking,
    findShownVoice,
    () => undefined,
  );
  const [lastVoice, setLastVoice] = useState<VoiceCharacterId>();
  const [isLingering, setIsLingering] = useState(false);
  if (speakingVoice !== undefined && speakingVoice !== lastVoice) {
    setLastVoice(speakingVoice);
  }
  if (speakingVoice !== undefined && !isLingering) {
    setIsLingering(true);
  }
  useEffect(() => {
    if (speakingVoice !== undefined) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setIsLingering(false);
    }, lingerMilliseconds);
    return () => {
      clearTimeout(timer);
    };
  }, [speakingVoice]);
  return {
    voice: speakingVoice ?? (isLingering ? lastVoice : undefined),
    isSpeaking: speakingVoice !== undefined,
  };
};

export const facePositionKey = "speaking-face";

export const moveFaceLabel =
  "Move the talking face: drag it, or use the arrow keys";

const restingOffset: PopupOffset = { x: 0, y: 0 };

/** Keeps the whole face on the screen, as it is too small to leave part of it off. */
export const keepFaceOnScreen = (
  offset: PopupOffset,
  restingBox: { left: number; top: number; width: number; height: number },
  screen: { width: number; height: number },
): PopupOffset => ({
  x: Math.max(
    -restingBox.left,
    Math.min(screen.width - restingBox.left - restingBox.width, offset.x),
  ),
  y: Math.max(
    -restingBox.top,
    Math.min(screen.height - restingBox.top - restingBox.height, offset.y),
  ),
});

/** Where its CSS puts the face before it is moved: its layout box, which its pop-in animation and its move don't change. */
const findRestingBox = (face: HTMLElement) => ({
  left: face.offsetLeft,
  top: face.offsetTop,
  width: face.offsetWidth,
  height: face.offsetHeight,
});

/** Where the Child put the face, kept in this browser, and the ways to move it. */
const useMovableFace = (isShown: boolean) => {
  const faceRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<PopupOffset>(restingOffset);
  const [isDragging, setIsDragging] = useState(false);

  // Read again each time it shows, so a smaller or turned screen moves the face only while it has to.
  useLayoutEffect(() => {
    if (!isShown) {
      return undefined;
    }
    const putInPlace = () => {
      if (faceRef.current !== null) {
        setOffset(
          keepFaceOnScreen(
            loadPopupPosition(facePositionKey) ?? restingOffset,
            findRestingBox(faceRef.current),
            findScreen(),
          ),
        );
      }
    };
    putInPlace();
    window.addEventListener("resize", putInPlace);
    return () => {
      window.removeEventListener("resize", putInPlace);
    };
  }, [isShown]);

  const moveTo = (moved: PopupOffset) => {
    setOffset(moved);
    storePopupPosition(facePositionKey, moved);
  };

  const startDragging = (event: ReactPointerEvent<HTMLElement>) => {
    const face = faceRef.current;
    if (event.button !== 0 || face === null) {
      return;
    }
    const restingBox = findRestingBox(face);
    setIsDragging(true);
    followDrag(event, {
      offset,
      keepOnScreen: (moved) =>
        keepFaceOnScreen(moved, restingBox, findScreen()),
      onDragged: setOffset,
      onDropped: (dropped) => {
        setIsDragging(false);
        moveTo(dropped);
      },
    });
  };

  const nudgeFace = (event: ReactKeyboardEvent<HTMLElement>) => {
    const nudge = arrowKeyNudges[event.key];
    const face = faceRef.current;
    if (nudge === undefined || face === null) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    moveTo(
      keepFaceOnScreen(
        { x: offset.x + nudge.x, y: offset.y + nudge.y },
        findRestingBox(face),
        findScreen(),
      ),
    );
  };

  return { faceRef, offset, isDragging, startDragging, nudgeFace };
};

/**
 * The face of whichever voice is speaking, wherever it speaks: a Game's
 * line, Read it to me, a sound, a voice's hello (ADR 0077). Only its head
 * shows, and its mouth moves with the words. It is drawn only once a voice has spoken, and stays ready
 * after, so the next line's face appears at once. It can be dragged anywhere
 * on the screen, and opens there next time.
 */
export const SpeakingFace = () => {
  const { voice, isSpeaking } = useShownVoice();
  const [drawnVoice, setDrawnVoice] = useState<VoiceCharacterId>();
  const isVoiceShown = voice !== undefined;
  const { faceRef, offset, isDragging, startDragging, nudgeFace } =
    useMovableFace(isVoiceShown);
  if (isVoiceShown && voice !== drawnVoice) {
    setDrawnVoice(voice);
  }
  if (drawnVoice === undefined) {
    return null;
  }
  const isShown = isVoiceShown || isDragging;
  return (
    <div
      ref={faceRef}
      className="speaking-face"
      data-shown={isShown ? "" : undefined}
      data-voice={drawnVoice}
      aria-hidden={!isShown}
      style={{
        translate: `${String(offset.x)}px ${String(offset.y)}px`,
      }}
    >
      <div aria-hidden>
        <CharacterHead
          loadout={voiceCharacters[drawnVoice].loadout}
          readMouthOpenness={isSpeaking ? findMouthOpenness : undefined}
        />
      </div>
      <button
        type="button"
        className="speaking-face-move"
        aria-label={moveFaceLabel}
        tabIndex={isShown ? undefined : -1}
        onPointerDown={startDragging}
        onMouseDown={(event) => {
          // Keeps the keyboard with the Game, so its arrow keys don't move the face after a drag.
          event.preventDefault();
        }}
        onKeyDown={nudgeFace}
      />
    </div>
  );
};
