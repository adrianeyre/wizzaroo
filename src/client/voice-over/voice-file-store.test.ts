import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildPartUrl,
  createVoiceFileStore,
  isKeptWhole,
  partBytes,
  stalledMilliseconds,
} from "./voice-file-store.js";

const bytes = Uint8Array.from(
  { length: 2 * partBytes + 1000 },
  (_, at) => at % 251,
);
const file = { path: "/voices/1234/made.onnx", bytes: bytes.byteLength };

const isSame = (first: Uint8Array, second: Uint8Array): boolean =>
  Buffer.compare(first, second) === 0;

const createCache = (isFull = false) => {
  const kept = new Map<string, Uint8Array<ArrayBuffer>>();
  return {
    kept,
    match: (url: string) => {
      const found = kept.get(url);
      return Promise.resolve(
        found === undefined ? undefined : new Response(found),
      );
    },
    put: async (url: string, response: Response) => {
      if (isFull) {
        throw new DOMException("no room", "QuotaExceededError");
      }
      kept.set(url, new Uint8Array(await response.arrayBuffer()));
    },
    delete: (url: string) => Promise.resolve(kept.delete(url)),
  };
};

/** Sends the file's bytes from one place to another, then ends or breaks off. */
const answer = (
  from: number,
  to: number,
  { status = 200, breaks = false } = {},
): Response => {
  let at = from;
  return new Response(
    new ReadableStream<Uint8Array>({
      pull: (controller) => {
        if (at < to) {
          const next = Math.min(to, at + 1_000_003);
          controller.enqueue(bytes.slice(at, next));
          at = next;
        } else if (breaks) {
          controller.error(new TypeError("network error"));
        } else {
          controller.close();
        }
      },
    }),
    { status },
  );
};

const noWait = () => Promise.resolve();

const findRange = (init: RequestInit): string | null =>
  new Headers(init.headers).get("range");

afterEach(() => {
  vi.useRealTimers();
});

describe("a voice's file", () => {
  it("is kept in parts, read back whole, and never fetched again", async () => {
    const cache = createCache();
    const fetchFile = vi.fn(() => Promise.resolve(answer(0, file.bytes)));
    const store = createVoiceFileStore({
      openCache: () => Promise.resolve(cache),
      fetchFile,
    });
    const received: number[] = [];
    await store.download(file, (sofar) => received.push(sofar));

    expect(received.at(-1)).toBe(file.bytes);
    expect([...cache.kept.keys()]).toStrictEqual(
      [0, 1, 2].map((part) => buildPartUrl(file.path, part)),
    );
    expect(isKeptWhole(file, new Set(cache.kept.keys()))).toBe(true);
    expect(isSame(await store.read(file), bytes)).toBe(true);
    expect(fetchFile).toHaveBeenCalledOnce();
  });

  it("carries on from the last part kept when the download breaks off", async () => {
    const cache = createCache();
    const ranges: (string | null)[] = [];
    const store = createVoiceFileStore({
      openCache: () => Promise.resolve(cache),
      wait: noWait,
      fetchFile: (_path, init) => {
        ranges.push(findRange(init));
        return Promise.resolve(
          ranges.length === 1
            ? answer(0, partBytes + 500, { breaks: true })
            : answer(partBytes, file.bytes, { status: 206 }),
        );
      },
    });

    expect(isSame(await store.read(file), bytes)).toBe(true);
    expect(ranges).toStrictEqual([null, `bytes=${String(partBytes)}-`]);
  });

  it("skips what it has when the server sends it all again", async () => {
    let asks = 0;
    const cache = createCache();
    const store = createVoiceFileStore({
      openCache: () => Promise.resolve(cache),
      wait: noWait,
      fetchFile: () => {
        asks += 1;
        return Promise.resolve(
          answer(0, asks === 1 ? partBytes + 500 : file.bytes),
        );
      },
    });
    expect(isSame(await store.read(file), bytes)).toBe(true);
    expect(asks).toBe(2);
  });

  it.each([
    ["has no room", () => Promise.resolve(createCache(true))],
    ["has no cache", () => Promise.reject(new Error("SecurityError"))],
  ])("still speaks on a device that %s to keep it", async (_why, openCache) => {
    const fetchFile = vi.fn(() => Promise.resolve(answer(0, file.bytes)));
    const store = createVoiceFileStore({ openCache, fetchFile });
    await store.download(file);

    expect(isSame(await store.read(file), bytes)).toBe(true);
    expect(fetchFile).toHaveBeenCalledOnce();
  });

  it("uses a whole copy kept before voices came in parts", async () => {
    const cache = createCache();
    cache.kept.set(file.path, bytes);
    const fetchFile = vi.fn();
    const store = createVoiceFileStore({
      openCache: () => Promise.resolve(cache),
      fetchFile,
    });

    expect(isSame(await store.read(file), bytes)).toBe(true);
    expect(fetchFile).not.toHaveBeenCalled();
    expect(isKeptWhole(file, new Set([file.path]))).toBe(true);
  });

  it("gives up at once when the server hasn't got it, and after a few tries when it can't be reached", async () => {
    const missing = vi.fn(() =>
      Promise.resolve(new Response("no", { status: 404 })),
    );
    const unreachable = vi.fn(() => Promise.reject(new TypeError("offline")));
    const create = (fetchFile: () => Promise<Response>) =>
      createVoiceFileStore({
        openCache: () => Promise.resolve(createCache()),
        fetchFile,
        wait: noWait,
      });

    await expect(create(missing).download(file)).rejects.toThrow(
      "the server answered 404",
    );
    expect(missing).toHaveBeenCalledOnce();
    await expect(create(unreachable).download(file)).rejects.toThrow("offline");
    expect(unreachable).toHaveBeenCalledTimes(6);
  });

  it("asks again when the download stops arriving", async () => {
    vi.useFakeTimers();
    let asks = 0;
    const store = createVoiceFileStore({
      openCache: () => Promise.resolve(createCache()),
      wait: noWait,
      fetchFile: (_path, init) => {
        asks += 1;
        return asks === 1
          ? new Promise((_resolve, reject) => {
              init.signal?.addEventListener("abort", () => {
                reject(new DOMException("aborted", "AbortError"));
              });
            })
          : Promise.resolve(answer(0, file.bytes));
      },
    });
    const downloaded = store.download(file);
    await vi.advanceTimersByTimeAsync(stalledMilliseconds);
    await downloaded;

    expect(asks).toBe(2);
  });
});
