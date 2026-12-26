/**
 * Fetches a voice's file and keeps it, a part at a time (ADR 0084). A tablet
 * with little memory never holds more than one part twice, a download that
 * breaks off carries on from the last part kept, and a device that won't
 * store it can still use it until the page closes.
 */

export const partBytes = 4 * 1024 * 1024;

/** How long a download may go without a byte before it is asked for again. */
export const stalledMilliseconds = 30_000;

const retryWaitsMilliseconds = [1000, 2000, 4000, 8000, 15_000];

export interface VoiceFile {
  path: string;
  /** The pinned file's size, so a file cut short is never taken for the whole. */
  bytes: number;
}

/** The parts of the device's Cache it uses, by address alone. */
interface VoiceCache {
  match: (url: string) => Promise<Response | undefined>;
  put: (url: string, response: Response) => Promise<void>;
  delete: (url: string) => Promise<boolean>;
}

export interface VoiceFileStoreParts {
  openCache: () => Promise<VoiceCache>;
  fetchFile?: (path: string, init: RequestInit) => Promise<Response>;
  wait?: (milliseconds: number) => Promise<void>;
}

export interface VoiceFileStore {
  /** Fetches whatever parts of the file the device hasn't got. */
  download: (
    file: VoiceFile,
    onProgress?: (received: number) => void,
  ) => Promise<void>;
  /** The whole file, fetching whatever is missing first. */
  read: (file: VoiceFile) => Promise<Uint8Array<ArrayBuffer>>;
}

/** An answer that asking again won't change, such as a voice the server hasn't got. */
class VoiceFileRefusedError extends Error {
  override readonly name = "VoiceFileRefusedError";
}

const partParameter = "part";

export const buildPartUrl = (path: string, part: number): string =>
  `${path}?${partParameter}=${String(part)}`;

export const countParts = (bytes: number): number =>
  Math.ceil(bytes / partBytes);

/** Which of the addresses a cache keeps are for a whole file, or for all of its parts. */
export const isKeptWhole = (
  { path, bytes }: VoiceFile,
  keptUrls: ReadonlySet<string>,
): boolean =>
  keptUrls.has(path) ||
  Array.from({ length: countParts(bytes) }, (_, part) =>
    buildPartUrl(path, part),
  ).every((url) => keptUrls.has(url));

const waitFor = (milliseconds: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });

export const createVoiceFileStore = ({
  openCache,
  fetchFile = (path, init) => fetch(path, init),
  wait = waitFor,
}: VoiceFileStoreParts): VoiceFileStore => {
  /** Parts the device wouldn't store, kept until the page closes. */
  const held = new Map<string, Uint8Array<ArrayBuffer>>();
  const downloading = new Map<string, Promise<void>>();

  const openCacheIfAny = async (): Promise<VoiceCache | undefined> => {
    try {
      return await openCache();
    } catch {
      return undefined;
    }
  };

  const findPartBytes = ({ bytes }: VoiceFile, part: number): number =>
    Math.min(partBytes, bytes - part * partBytes);

  const readKept = async (
    cache: VoiceCache | undefined,
    url: string,
    bytes: number,
  ): Promise<Uint8Array<ArrayBuffer> | undefined> => {
    const inMemory = held.get(url);
    if (inMemory !== undefined) {
      return inMemory;
    }
    try {
      const cached = await cache?.match(url);
      if (cached === undefined) {
        return undefined;
      }
      const kept = new Uint8Array(await cached.arrayBuffer());
      if (kept.byteLength === bytes) {
        return kept;
      }
      await cache?.delete(url);
    } catch {
      // Unreadable is as good as missing: it is fetched again.
    }
    return undefined;
  };

  const keep = async (
    cache: VoiceCache | undefined,
    url: string,
    bytes: Uint8Array<ArrayBuffer>,
  ): Promise<void> => {
    try {
      if (cache === undefined) {
        throw new Error("no cache");
      }
      await cache.put(
        url,
        new Response(bytes, {
          headers: { "content-type": "application/octet-stream" },
        }),
      );
    } catch {
      held.set(url, bytes);
    }
  };

  const countPartsKept = async (
    cache: VoiceCache | undefined,
    file: VoiceFile,
  ): Promise<number> => {
    const partCount = countParts(file.bytes);
    for (let part = 0; part < partCount; part += 1) {
      const url = buildPartUrl(file.path, part);
      if (
        (await readKept(cache, url, findPartBytes(file, part))) === undefined
      ) {
        return part;
      }
    }
    return partCount;
  };

  /** Asks once for everything from a part on, keeping each part as it fills. */
  const fetchFrom = async (
    cache: VoiceCache | undefined,
    file: VoiceFile,
    firstPart: number,
    onProgress: (received: number) => void,
    onPartKept: () => void,
  ): Promise<void> => {
    const startAt = firstPart * partBytes;
    const abort = new AbortController();
    let stalled = setTimeout(() => {
      abort.abort();
    }, stalledMilliseconds);
    const restartClock = () => {
      clearTimeout(stalled);
      stalled = setTimeout(() => {
        abort.abort();
      }, stalledMilliseconds);
    };
    try {
      const response = await fetchFile(file.path, {
        // Kept below, so the browser needn't keep a second copy.
        cache: "no-store",
        signal: abort.signal,
        ...(startAt === 0
          ? {}
          : { headers: { range: `bytes=${String(startAt)}-` } }),
      });
      if (!response.ok || response.body === null) {
        const answer = `the server answered ${String(response.status)}`;
        throw response.status >= 400 && response.status < 500
          ? new VoiceFileRefusedError(answer)
          : new Error(answer);
      }
      // A server that ignores the range sends it all again: what is kept already is skipped.
      let toSkip = response.status === 206 ? 0 : startAt;
      let part = firstPart;
      let filling = new Uint8Array(findPartBytes(file, part));
      let filled = 0;
      let received = startAt;
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        restartClock();
        let chunk = value.subarray(Math.min(toSkip, value.byteLength));
        toSkip -= value.byteLength - chunk.byteLength;
        received += chunk.byteLength;
        if (received > file.bytes) {
          throw new Error("more arrived than the voice has");
        }
        while (chunk.byteLength > 0) {
          const taken = chunk.subarray(0, filling.byteLength - filled);
          filling.set(taken, filled);
          filled += taken.byteLength;
          chunk = chunk.subarray(taken.byteLength);
          if (filled === filling.byteLength) {
            await keep(cache, buildPartUrl(file.path, part), filling);
            onPartKept();
            part += 1;
            filling = new Uint8Array(Math.max(0, findPartBytes(file, part)));
            filled = 0;
          }
        }
        onProgress(received);
      }
      if (received !== file.bytes) {
        throw new Error("the download was cut short");
      }
    } catch (error) {
      if (abort.signal.aborted) {
        throw new Error("the download stopped arriving", { cause: error });
      }
      throw error;
    } finally {
      clearTimeout(stalled);
      abort.abort();
    }
  };

  const downloadMissing = async (
    file: VoiceFile,
    onProgress: (received: number) => void,
  ): Promise<void> => {
    const cache = await openCacheIfAny();
    if ((await readKept(cache, file.path, file.bytes)) !== undefined) {
      return;
    }
    const partCount = countParts(file.bytes);
    let partsKept = await countPartsKept(cache, file);
    let failures = 0;
    while (partsKept < partCount) {
      try {
        await fetchFrom(cache, file, partsKept, onProgress, () => {
          partsKept += 1;
          failures = 0;
        });
      } catch (error) {
        const retryWait = retryWaitsMilliseconds.at(failures);
        if (error instanceof VoiceFileRefusedError || retryWait === undefined) {
          throw error;
        }
        failures += 1;
        await wait(retryWait);
      }
    }
  };

  const download = (
    file: VoiceFile,
    onProgress: (received: number) => void = () => undefined,
  ): Promise<void> => {
    const known = downloading.get(file.path);
    if (known !== undefined) {
      return known;
    }
    const started = downloadMissing(file, onProgress).finally(() => {
      downloading.delete(file.path);
    });
    downloading.set(file.path, started);
    return started;
  };

  const read = async (file: VoiceFile): Promise<Uint8Array<ArrayBuffer>> => {
    await download(file);
    const cache = await openCacheIfAny();
    // A device that downloaded the voice before it came in parts has it whole.
    const whole = await readKept(cache, file.path, file.bytes);
    if (whole !== undefined) {
      return whole;
    }
    const bytes = new Uint8Array(file.bytes);
    for (let part = 0; part < countParts(file.bytes); part += 1) {
      const kept = await readKept(
        cache,
        buildPartUrl(file.path, part),
        findPartBytes(file, part),
      );
      if (kept === undefined) {
        throw new Error("the device let go of part of the voice");
      }
      bytes.set(kept, part * partBytes);
    }
    return bytes;
  };

  return { download, read };
};
