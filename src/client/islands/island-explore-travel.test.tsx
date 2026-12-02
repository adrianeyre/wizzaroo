// Getting about in explore mode on foot: boarding the ship, walking to friends and treasure, and swimming. The sights
// are in island-explore-sights.test.tsx, the crossings in island-explore-crossings.test.tsx and riding, hideaways,
// trains and Vehicles in island-explore-riding.test.tsx, so the four run side by side.
import { InstancedMesh } from "three";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { exploreScale, findExploreAdventure } from "./island-adventures.js";
import { IslandExploreScene } from "./island-explore.js";
import {
  findCarriedSpot,
  findPierWaitingSpot,
  type VoyagePhase,
} from "./island-voyage.js";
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

describe("IslandExploreScene", () => {
  it("carries the Character on board, then sets them down on the pier when the ship has landed them", async () => {
    const adventure = findExploreAdventure("frost-isle");
    const island = findIslandOnMap("frost-isle");
    const voyage = (phase: VoyagePhase): VoyageView => ({
      phase,
      transport: "ship",
      fromIsland: island,
      toIsland: island,
      islands: islandsOnMap,
      regions: [],
    });
    const { renderer, sceneProps } = await renderExplore("frost-isle", {
      voyage: voyage("docking"),
    });
    await renderer.advanceFrames(400, frameSeconds);
    const onBoard = findCarriedSpot(adventure, "docking", 1);
    expect(findExplorer(renderer).position.x).toBeCloseTo(onBoard.x);
    expect(findExplorer(renderer).position.y).toBeCloseTo(onBoard.y);

    await renderer.update(
      <IslandExploreScene
        sceneProps={{ ...sceneProps, voyage: voyage("leaving") }}
        isEffectsOn
        timeOfDay="day"
        weather="clear"
      />,
    );
    await renderer.advanceFrames(3, frameSeconds);

    const waiting = findPierWaitingSpot(adventure.dock);
    expect(findExplorer(renderer).position.x).toBeCloseTo(waiting.x, 0);
    expect(findExplorer(renderer).position.z).toBeCloseTo(waiting.z, 0);
    expect(findNamed(renderer, "voyage-ship")).toHaveLength(1);
  });

  it("walks the Character to a friend the Child clicks, and says hello on arrival", async () => {
    const [friend] = findExploreAdventure("sunscorch-sands").friends;
    const { renderer, record } = await renderExplore("sunscorch-sands", {
      start: { x: friend.position.x + 3, z: friend.position.z },
    });
    const [friends] = findNamed(renderer, "friends-camel");

    await renderer.fireEvent(friends, "click", {
      delta: 0,
      instanceId: 0,
      stopPropagation: () => undefined,
    });
    await renderer.advanceFrames(120, frameSeconds);

    expect(record.reached.map(({ kind, id }) => `${kind}:${id}`)).toContain(
      `friend:${friend.id}`,
    );
  });

  it("walks the Character forward while the stick is pushed, and reports what is nearby", async () => {
    const [sign] = findExploreAdventure("meadow-isle").signs;
    const { renderer, input, record } = await renderExplore("meadow-isle", {
      start: { x: sign.position.x + 1, z: sign.position.z },
    });
    await renderer.advanceFrames(2, frameSeconds);
    const before = findExplorer(renderer).position.clone();

    input.current.forward = 1;
    await renderer.advanceFrames(60, frameSeconds);

    expect(findExplorer(renderer).position.distanceTo(before)).toBeGreaterThan(
      1.5,
    );
    expect(record.nearby.length).toBeGreaterThan(0);
  });

  it("finds a treasure the Character stands on, once", async () => {
    const [treasure] = findExploreAdventure("starfall-isle").treasures;
    const { renderer, record } = await renderExplore("starfall-isle", {
      start: treasure.position,
    });

    await renderer.advanceFrames(3, frameSeconds);

    expect(record.foundTreasureIds).toContain(treasure.id);
  });

  it("stops drawing a treasure once it is found", async () => {
    const adventure = findExploreAdventure("frost-isle");
    const { renderer } = await renderExplore("frost-isle", {
      foundTreasureIds: adventure.treasures.slice(0, 3).map(({ id }) => id),
    });
    await renderer.advanceFrames(2, frameSeconds);

    const [gems] = findNamed(renderer, "treasure-gems");
    expect(gems.instance).toBeInstanceOf(InstancedMesh);
    expect(gems.instance instanceof InstancedMesh && gems.instance.count).toBe(
      adventure.treasures.length - 3,
    );
  });

  it("tells the HUD the Character is swimming in the sea", async () => {
    const { renderer, record } = await renderExplore("meadow-isle", {
      start: { x: 0, z: 19 * exploreScale },
    });
    await renderer.advanceFrames(3, frameSeconds);

    expect(record.statuses).toContain("swimming");
  });
});
