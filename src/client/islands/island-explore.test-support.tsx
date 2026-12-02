// Each Island's explore scene and Quest, one Island a file in by-island/ so the Islands run side by side.
import { beforeAll, describe, expect, it, vi } from "vitest";
import { findExploreAdventure } from "./island-adventures.js";
import { questSites } from "./island-quest-sites.js";
import {
  countDrawnTriangles,
  exploreMeshBudget,
  exploreTriangleBudget,
  findNamed,
  frameSeconds,
  listMeshes,
  renderExplore,
} from "./island-explore-scene.test-support.js";

export const describeIslandExplore = (islandId: string): void => {
  beforeAll(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  });

  describe(`IslandExploreScene on ${islandId}`, () => {
    it("draws the Child's Character on the Island with its trails, signs, bounce pads and treasures, within the explore budget", async () => {
      const { renderer } = await renderExplore(islandId);
      await renderer.advanceFrames(2, frameSeconds);

      [
        "explorer",
        "character",
        "trails",
        "fact-sign",
        "bounce-pad",
        "treasure-gems",
        "hideaway",
        "trail-lamps",
        "watchtower",
        "dock",
        "island-flag",
        "island-wonders",
        "wonder-grove",
        "attractions",
        "wonder-flowers",
        "hot-air-balloon",
        "railway-track",
        "railway-structures",
        "train-locomotive",
        "train-carriages",
        `friends-${findExploreAdventure(islandId).friendKind.look}`,
      ].forEach((name) => {
        expect(findNamed(renderer, name).length, name).toBeGreaterThan(0);
      });
      expect(findNamed(renderer, "island-adventure-on-map")).toEqual([]);
      expect(findNamed(renderer, "map-attractions")).toEqual([]);
      const meshes = listMeshes(renderer);
      const triangles = meshes.reduce(
        (total, mesh) => total + countDrawnTriangles(mesh),
        0,
      );
      expect(meshes.length).toBeLessThanOrEqual(exploreMeshBudget);
      expect(triangles).toBeLessThanOrEqual(exploreTriangleBudget);
    });
  });

  describe(`the Quest on ${islandId}`, () => {
    it("picks up a Find the Character walks onto", async () => {
      const find = (questSites[islandId] ?? []).find(
        ({ kind }) => kind === "find",
      );
      expect(find).toBeDefined();
      const { renderer, record } = await renderExplore(islandId, {
        start: find?.centre,
      });
      await renderer.advanceFrames(5, frameSeconds);
      expect(record.questFindIds).toEqual([find?.id]);
      await renderer.unmount();
    });
  });
};
