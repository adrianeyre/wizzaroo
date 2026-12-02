// Carrying the Character by balloon, aeroplane and helicopter. The ship and each craft arriving on every Island are in
// by-island/, one Island a file.
import { beforeAll, describe, expect, it, vi } from "vitest";
import { findExploreAdventure } from "./island-adventures.js";
import { IslandExploreScene } from "./island-explore.js";
import type { VoyagePhase } from "./island-voyage.js";
import {
  findJourneyCarriedSpot,
  findJourneyWaitingSpot,
  findLandPhaseSeconds,
  type Transport,
} from "./island-journey.js";
import type { VoyageView } from "./island-explore-hud.js";
import {
  findExplorer,
  findIslandOnMap,
  findNamed,
  frameSeconds,
  islandsOnMap,
  renderExplore,
} from "./island-explore-scene.test-support.js";

beforeAll(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
});

describe("carrying the Character by hot-air balloon", () => {
  it("shows them riding in the basket, with the balloon and its burner flame, then sets them down beside it", async () => {
    const adventure = findExploreAdventure("ember-isle");
    const island = findIslandOnMap("ember-isle");
    const journey = (phase: VoyagePhase): VoyageView => ({
      phase,
      transport: "balloon",
      fromIsland: island,
      toIsland: island,
      islands: islandsOnMap,
      regions: [],
    });
    const { renderer, sceneProps } = await renderExplore("ember-isle", {
      voyage: journey("docking"),
    });
    await renderer.advanceFrames(30, frameSeconds);
    expect(findNamed(renderer, "voyage-balloon")).toHaveLength(1);
    expect(findNamed(renderer, "voyage-balloon-livery")).toHaveLength(1);
    expect(findNamed(renderer, "voyage-balloon-glow")).toHaveLength(1);
    const onBoard = findJourneyCarriedSpot(
      adventure,
      "balloon",
      "docking",
      (30 * frameSeconds) / findLandPhaseSeconds("balloon", "docking"),
    );
    expect(onBoard.isInside).toBe(false);
    expect(findExplorer(renderer).visible).toBe(true);
    expect(findExplorer(renderer).position.y).toBeCloseTo(onBoard.y, 0);

    await renderer.update(
      <IslandExploreScene
        sceneProps={{ ...sceneProps, voyage: journey("leaving") }}
        isEffectsOn
        timeOfDay="day"
        weather="clear"
      />,
    );
    await renderer.advanceFrames(3, frameSeconds);

    const waiting = findJourneyWaitingSpot(adventure, "balloon");
    expect(findExplorer(renderer).visible).toBe(true);
    expect(findExplorer(renderer).position.x).toBeCloseTo(waiting.x, 0);
    expect(findExplorer(renderer).position.z).toBeCloseTo(waiting.z, 0);
  });
});

describe.each(["aeroplane", "helicopter"] as const satisfies Transport[])(
  "carrying the Character by %s",
  (transport) => {
    it("hides them inside while it flies, then sets them down beside it", async () => {
      const adventure = findExploreAdventure("ember-isle");
      const island = findIslandOnMap("ember-isle");
      const journey = (phase: VoyagePhase): VoyageView => ({
        phase,
        transport,
        fromIsland: island,
        toIsland: island,
        islands: islandsOnMap,
        regions: [],
      });
      const { renderer, sceneProps } = await renderExplore("ember-isle", {
        voyage: journey("docking"),
      });
      await renderer.advanceFrames(30, frameSeconds);
      const onBoard = findJourneyCarriedSpot(
        adventure,
        transport,
        "docking",
        30 * frameSeconds,
      );
      expect(onBoard.isInside).toBe(true);
      expect(findExplorer(renderer).visible).toBe(false);

      await renderer.update(
        <IslandExploreScene
          sceneProps={{ ...sceneProps, voyage: journey("leaving") }}
          isEffectsOn
          timeOfDay="day"
          weather="clear"
        />,
      );
      await renderer.advanceFrames(3, frameSeconds);

      const waiting = findJourneyWaitingSpot(adventure, transport);
      expect(findExplorer(renderer).visible).toBe(true);
      expect(findExplorer(renderer).position.x).toBeCloseTo(waiting.x, 0);
      expect(findExplorer(renderer).position.z).toBeCloseTo(waiting.z, 0);
    });
  },
);
