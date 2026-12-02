// Arriving on each Island: the ship at the Dock and each craft coming in to land, one Island a file in by-island/ so
// the Islands run side by side.
import { beforeAll, describe, expect, it, vi } from "vitest";
import { findExploreAdventure } from "./island-adventures.js";
import { findPierWaitingSpot, type VoyagePhase } from "./island-voyage.js";
import { findJourneyWaitingSpot, type Transport } from "./island-journey.js";
import type { VoyageView } from "./island-explore-hud.js";
import {
  countDrawnTriangles,
  exploreMeshBudget,
  exploreTriangleBudget,
  findExplorer,
  findIslandOnMap,
  findNamed,
  frameSeconds,
  islandsOnMap,
  listMeshes,
  renderExplore,
} from "./island-explore-scene.test-support.js";

export const describeIslandArrivals = (islandId: string): void => {
  beforeAll(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  });

  describe(`the ship at the Dock on ${islandId}`, () => {
    const voyageTo = (phase: VoyagePhase): VoyageView => {
      const island = findIslandOnMap(islandId);
      return {
        phase,
        transport: "ship",
        fromIsland: island,
        toIsland: island,
        islands: islandsOnMap,
        regions: [],
      };
    };

    it("sails in and stays within the explore budget, the Character waiting on the pier", async () => {
      const { renderer } = await renderExplore(islandId, {
        voyage: voyageTo("calling"),
      });
      await renderer.advanceFrames(3, frameSeconds);

      const meshes = listMeshes(renderer);
      expect(findNamed(renderer, "voyage-ship")).toHaveLength(1);
      expect(findNamed(renderer, "wizzaroo-flags")).toHaveLength(1);
      expect(meshes.length).toBeLessThanOrEqual(exploreMeshBudget);
      expect(
        meshes.reduce((total, mesh) => total + countDrawnTriangles(mesh), 0),
      ).toBeLessThanOrEqual(exploreTriangleBudget);
      const waiting = findPierWaitingSpot(findExploreAdventure(islandId).dock);
      const explorer = findExplorer(renderer);
      expect(explorer.position.x).toBeCloseTo(waiting.x);
      expect(explorer.position.z).toBeCloseTo(waiting.z);
    });
  });

  describe.each([
    "aeroplane",
    "helicopter",
    "hovercraft",
    "submarine",
    "dragon",
    "blimp",
    "scuba",
    "surfboard",
    "windsurfer",
  ] as const satisfies Transport[])(
    `the %s at its landing place on ${islandId}`,
    (transport) => {
      const journeyTo = (phase: VoyagePhase): VoyageView => {
        const island = findIslandOnMap(islandId);
        return {
          phase,
          transport,
          fromIsland: island,
          toIsland: island,
          islands: islandsOnMap,
          regions: [],
        };
      };

      it("comes in to land within the explore budget, the Character waiting beside it", async () => {
        const { renderer } = await renderExplore(islandId, {
          voyage: journeyTo("calling"),
        });
        await renderer.advanceFrames(3, frameSeconds);

        expect(findNamed(renderer, `voyage-${transport}`)).toHaveLength(1);
        expect(findNamed(renderer, `voyage-${transport}-livery`)).toHaveLength(
          1,
        );
        const meshes = listMeshes(renderer);
        expect(meshes.length).toBeLessThanOrEqual(exploreMeshBudget);
        expect(
          meshes.reduce((total, mesh) => total + countDrawnTriangles(mesh), 0),
        ).toBeLessThanOrEqual(exploreTriangleBudget);
        const waiting = findJourneyWaitingSpot(
          findExploreAdventure(islandId),
          transport,
        );
        const explorer = findExplorer(renderer);
        expect(explorer.position.x).toBeCloseTo(waiting.x);
        expect(explorer.position.z).toBeCloseTo(waiting.z);
        expect(explorer.visible).toBe(true);
      });
    },
  );
};
