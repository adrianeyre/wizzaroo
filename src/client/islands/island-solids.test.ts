// Walking into something solid. Everything solid on each Island is a sweep in by-island/, one Island a file, run by
// `pnpm test:sweeps`.
import { describe, expect, it } from "vitest";
import { findWalkSurface } from "./island-adventures.js";
import { findStalledSeconds } from "./island-explore.js";
import { obstacleBodyRadius } from "./island-obstacles.js";
import { stepWalker, buildStartingWalker } from "./island-walker.js";
import {
  prepareSolids,
  prepareSolidsTimeoutMs,
} from "./island-solids.test-support.js";

describe("walking on an Island", () => {
  it(
    "stops the Character walking through a tree on Meadow Isle",
    () => {
      const { world, field } = prepareSolids("meadow-isle");
      const trunk = [...field.grid.cells.keys()]
        .map((key) => ({
          x: (Math.floor(key / 65536) - 32768 + 0.5) * 0.25,
          z: ((key % 65536) - 32768 + 0.5) * 0.25,
        }))
        .find((point) => {
          const y = findWalkSurface(world, point, Infinity).height;
          return (
            y > 1 &&
            field.obstacles.isBlocked(point, y, 0.05) &&
            !field.obstacles.isBlocked({ x: point.x - 3, z: point.z }, y, 0.3)
          );
        });
      expect(trunk).toBeDefined();
      if (trunk === undefined) {
        return;
      }
      let walker = buildStartingWalker(
        world,
        { x: trunk.x - 3, z: trunk.z },
        Math.PI / 2,
      );
      for (let frame = 0; frame < 120; frame++) {
        walker = stepWalker(
          walker,
          { x: 1, z: 0, wantsJump: false },
          1 / 60,
          world,
          [],
          field.obstacles,
        );
        expect(
          field.obstacles.isBlocked(
            walker,
            walker.y,
            obstacleBodyRadius - 0.02,
          ),
        ).toBe(false);
      }
      expect(walker.x).toBeLessThan(trunk.x);
    },
    prepareSolidsTimeoutMs,
  );

  it("gives up walking to a tapped spot that something solid is in the way of", () => {
    let stalled = 0;
    for (let frame = 0; frame < 60; frame++) {
      stalled = findStalledSeconds(stalled, true, 0, 1 / 60);
    }
    expect(stalled).toBeGreaterThan(0.8);
    expect(findStalledSeconds(stalled, true, 0.1, 1 / 60)).toBe(0);
    expect(findStalledSeconds(stalled, false, 0, 1 / 60)).toBe(0);
  });
});
