// Vitest's vi.waitFor gives up after one second unless told otherwise, and on a busy CI runner a page's next upload or
// render can take longer than that. Every test file loads this first (vitest.config.ts's setupFiles), so a wait with no
// timeout of its own allows five seconds, as the page tests' slowest page changes do. A wait that sets its own timeout
// keeps it.
import { vi } from "vitest";

const defaultWaitForTimeoutMs = 5_000;

const waitFor = vi.waitFor.bind(vi);

vi.waitFor = (callback, options) =>
  waitFor(
    callback,
    typeof options === "number"
      ? options
      : { timeout: defaultWaitForTimeoutMs, ...options },
  );
