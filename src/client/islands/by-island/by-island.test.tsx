// The per-Island suites run one Island a file, so the Islands run side by side; the solids suites are sweeps, run by
// `pnpm test:sweeps`. This keeps a file for every
// Island on the World Map, so a new Island can't be left out of them.
import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { islandsOnMap } from "../island-explore-scene.test-support.js";

describe("the per-Island test files", () => {
  it("has an explore, an arrivals and a solids sweep file for every Island on the World Map, and none for any other", () => {
    const fileNames = readdirSync(import.meta.dirname)
      .filter((fileName) => fileName !== "by-island.test.tsx")
      .toSorted();

    expect(fileNames).toEqual(
      islandsOnMap
        .flatMap(({ id }) => [
          `${id}.arrivals.test.tsx`,
          `${id}.explore.test.tsx`,
          `${id}.solids.sweep.test.ts`,
        ])
        .toSorted(),
    );
  });
});
