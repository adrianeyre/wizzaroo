import {
  findPiperFilePath,
  piperModels,
  type PiperModel,
} from "../../curriculum/piper-voice-models.js";
import {
  piperVoiceCacheName,
  type PiperRequest,
  type PiperResponse,
} from "./piper-messages.js";
import { isKeptWhole, type VoiceFile } from "./voice-file-store.js";
import type { ReadAloudVoice } from "./read-aloud-voices.js";
import {
  buildLoudness,
  startSpeaking,
  type SpeakingCharacter,
} from "./speaking-voice.js";

/**
 * Speaks with a Piper voice on the device (ADR 0062). The model runs in a
 * worker; this plays what it sends back, a sentence at a time, and keeps
 * track of which voices the device has downloaded.
 */

type AudioContextMaker = new () => AudioContext;

const findAudioContextMaker = (): AudioContextMaker | undefined =>
  typeof AudioContext === "undefined" ? undefined : AudioContext;

/** Whether this device can speak with a Piper voice at all. */
export const isPiperOffered = (): boolean =>
  typeof Worker !== "undefined" &&
  typeof WebAssembly !== "undefined" &&
  typeof caches !== "undefined" &&
  findAudioContextMaker() !== undefined;

export const findModelPath = (model: PiperModel): string =>
  findPiperFilePath(model.model);

const findModelFile = ({ model }: PiperModel): VoiceFile => ({
  path: findPiperFilePath(model),
  bytes: model.bytes,
});

const findConfigFile = ({ config }: PiperModel): VoiceFile => ({
  path: findPiperFilePath(config),
  bytes: config.bytes,
});

let worker: Worker | undefined;
const responseListeners = new Set<(response: PiperResponse) => void>();

const findWorker = (): Worker => {
  worker ??= (() => {
    const made = new Worker(new URL("./piper-worker.ts", import.meta.url), {
      type: "module",
      name: "piper",
    });
    made.onmessage = ({ data }: MessageEvent<PiperResponse>) => {
      for (const listener of responseListeners) {
        listener(data);
      }
    };
    made.onerror = (event) => {
      event.preventDefault();
      loseWorker(
        made,
        event.message === "" ? "the voice engine stopped" : event.message,
      );
    };
    return made;
  })();
  return worker;
};

/**
 * Lets go of a worker that broke, such as one the device had no memory for,
 * so nothing waits on it for good and the next try starts a new one.
 */
const loseWorker = (broken: Worker, reason: string): void => {
  if (worker !== broken) {
    return;
  }
  broken.terminate();
  worker = undefined;
  for (const model of piperModels) {
    if (findVoiceDownload(model).state === "downloading") {
      setDownload(model, { state: "failed", problem: "download", reason });
    }
  }
  if (playing !== undefined) {
    failPlaying(playing.requestId, reason);
  }
};

const send = (request: PiperRequest): void => {
  findWorker().postMessage(request);
};

/* ------------------------------------------------------------------ */
/* Which voices the device has                                         */
/* ------------------------------------------------------------------ */

export type VoiceDownload =
  | { state: "not-downloaded" }
  | { state: "downloading"; share: number }
  | { state: "downloaded" }
  | {
      state: "failed";
      /** Whether its files didn't arrive, or arrived but this device couldn't speak with them. */
      problem: "download" | "speaking";
      reason: string;
    };

const downloads = new Map<string, VoiceDownload>();
const downloadListeners = new Set<() => void>();

const setDownload = (model: PiperModel, download: VoiceDownload): void => {
  downloads.set(model.id, download);
  for (const listener of downloadListeners) {
    listener();
  }
};

const notDownloaded: VoiceDownload = { state: "not-downloaded" };

/** The same object until it changes, as React's external stores need. */
export const findVoiceDownload = (model: PiperModel): VoiceDownload =>
  downloads.get(model.id) ?? notDownloaded;

export const subscribeToVoiceDownloads = (
  listener: () => void,
): (() => void) => {
  downloadListeners.add(listener);
  return () => {
    downloadListeners.delete(listener);
  };
};

const findModelByPath = (modelPath: string): PiperModel | undefined =>
  piperModels.find((model) => findModelPath(model) === modelPath);

responseListeners.add((response) => {
  if (response.kind === "progress") {
    const model = findModelByPath(response.modelPath);
    if (model !== undefined) {
      setDownload(model, {
        state: "downloading",
        share: Math.min(1, response.received / model.model.bytes),
      });
    }
  } else if (response.kind === "downloaded") {
    const model = findModelByPath(response.modelPath);
    if (model !== undefined) {
      setDownload(model, { state: "downloaded" });
    }
  } else if (response.kind === "download-failed") {
    const model = findModelByPath(response.modelPath);
    if (model !== undefined) {
      setDownload(model, {
        state: "failed",
        problem: "download",
        reason: response.reason,
      });
    }
  }
});

/**
 * Finds which voices the device already keeps, and lets go of any file a
 * voice no longer uses, such as one from before a voice was changed.
 */
export const checkDownloadedVoices = async (): Promise<void> => {
  if (!isPiperOffered()) {
    return;
  }
  try {
    const cache = await caches.open(piperVoiceCacheName);
    const kept = new Set(
      (await cache.keys()).map(({ url }) => {
        const { pathname, search } = new URL(url);
        return `${pathname}${search}`;
      }),
    );
    const used = new Set(
      piperModels.flatMap((model) => [
        findModelFile(model).path,
        findConfigFile(model).path,
      ]),
    );
    await Promise.all(
      [...kept]
        .filter(
          (url) => url.startsWith("/voices/") && !used.has(url.split("?")[0]),
        )
        .map((url) => cache.delete(url)),
    );
    for (const model of piperModels) {
      if (
        isKeptWhole(findModelFile(model), kept) &&
        isKeptWhole(findConfigFile(model), kept) &&
        findVoiceDownload(model).state === "not-downloaded"
      ) {
        setDownload(model, { state: "downloaded" });
      }
    }
  } catch {
    // Without the cache, every voice downloads again when it is used.
  }
};

/** Downloads a voice's model, unless the device has it or is getting it. */
export const downloadVoice = (model: PiperModel): void => {
  const { state } = findVoiceDownload(model);
  if (!isPiperOffered() || state === "downloaded" || state === "downloading") {
    return;
  }
  setDownload(model, { state: "downloading", share: 0 });
  send({
    kind: "download",
    model: findModelFile(model),
    config: findConfigFile(model),
  });
};

/* ------------------------------------------------------------------ */
/* Speaking                                                            */
/* ------------------------------------------------------------------ */

let audioContext: AudioContext | undefined;
let requestCount = 0;
let playing:
  | {
      requestId: number;
      sources: AudioBufferSourceNode[];
      nextStart: number;
      sentenceCount: number;
      heard: number;
      onFinished: () => void;
      /** Called instead of onFinished when the voice failed before it was heard. */
      onFailed: () => void;
      model: PiperModel;
      /** The voice's character, whose mouth moves with each sentence. */
      speaking: SpeakingCharacter;
    }
  | undefined;

const findAudioContext = (): AudioContext | undefined => {
  const Maker = findAudioContextMaker();
  if (Maker === undefined) {
    return undefined;
  }
  audioContext ??= new Maker();
  return audioContext;
};

const finishPlaying = (requestId: number): void => {
  if (playing?.requestId !== requestId) {
    return;
  }
  const { onFinished, speaking } = playing;
  playing = undefined;
  speaking.stop();
  onFinished();
};

/**
 * Ends words the voice couldn't say. The voice counts as failed from then
 * on, so the next line is heard some other way until it is tried again.
 */
const failPlaying = (requestId: number, reason: string): void => {
  if (playing?.requestId !== requestId) {
    return;
  }
  const { model, sources, speaking, onFinished, onFailed } = playing;
  playing = undefined;
  speaking.stop();
  setDownload(model, { state: "failed", problem: "speaking", reason });
  (sources.length === 0 ? onFailed : onFinished)();
};

responseListeners.add((response) => {
  if (
    (response.kind !== "sound" &&
      response.kind !== "spoken" &&
      response.kind !== "failed") ||
    playing?.requestId !== response.requestId
  ) {
    return;
  }
  if (response.kind === "failed") {
    failPlaying(response.requestId, response.reason);
    return;
  }
  if (response.kind === "spoken") {
    if (playing.heard === playing.sentenceCount) {
      finishPlaying(response.requestId);
    }
    return;
  }
  const context = findAudioContext();
  if (context === undefined) {
    finishPlaying(response.requestId);
    return;
  }
  const buffer = context.createBuffer(
    1,
    response.samples.length,
    response.sampleRate,
  );
  buffer.copyToChannel(Float32Array.from(response.samples), 0);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  const startAt = Math.max(context.currentTime + 0.02, playing.nextStart);
  source.start(startAt);
  playing.speaking.hear(
    startAt,
    buildLoudness(response.samples, response.sampleRate),
  );
  playing.nextStart = startAt + buffer.duration;
  playing.sources.push(source);
  const { requestId } = response;
  source.onended = () => {
    if (playing?.requestId !== requestId) {
      return;
    }
    playing.heard += 1;
    if (playing.heard === playing.sentenceCount) {
      finishPlaying(requestId);
    }
  };
});

const longestPiece = 280;

/** Splits words into sentences, and a long sentence at its commas, so each is quick to make. */
export const splitIntoSentences = (words: string): string[] =>
  words
    .split(/(?<=[.!?])\s+/)
    .flatMap((sentence) => {
      if (sentence.length <= longestPiece) {
        return [sentence];
      }
      const pieces: string[] = [];
      let piece = "";
      for (const part of sentence.split(/(?<=[,;:])\s+/)) {
        if (piece !== "" && piece.length + part.length > longestPiece) {
          pieces.push(piece);
          piece = part;
        } else {
          piece = piece === "" ? part : `${piece} ${part}`;
        }
      }
      return [...pieces, piece];
    })
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence !== "");

/** Stops whatever a Piper voice is saying. */
export const stopPiper = (): void => {
  if (playing === undefined) {
    return;
  }
  const stopped = playing;
  playing = undefined;
  stopped.speaking.stop();
  send({ kind: "stop" });
  for (const source of stopped.sources) {
    try {
      source.stop();
    } catch {
      // It had already finished.
    }
  }
};

/**
 * Says the words in a downloaded Piper voice. Called straight from a tap,
 * as iPhones and iPads only let sound start in answer to one. When the
 * device has the voice but can't speak with it, and nothing was heard,
 * `onFailed` is called rather than `onFinished`, so the words can be said
 * another way.
 */
export const speakWithPiper = (
  voice: ReadAloudVoice,
  words: string,
  onFinished: () => void,
  onFailed: () => void = onFinished,
): boolean => {
  const context = findAudioContext();
  const sentences = splitIntoSentences(words);
  if (context === undefined || sentences.length === 0) {
    return false;
  }
  void context.resume();
  stopPiper();
  requestCount += 1;
  const requestId = requestCount;
  playing = {
    requestId,
    sources: [],
    nextStart: 0,
    sentenceCount: sentences.length,
    heard: 0,
    onFinished,
    onFailed,
    model: voice.model,
    speaking: startSpeaking(voice.id, () => context.currentTime),
  };
  send({
    kind: "speak",
    requestId,
    model: findModelFile(voice.model),
    config: findConfigFile(voice.model),
    speakerId: voice.speakerId,
    sentences,
  });
  return true;
};
