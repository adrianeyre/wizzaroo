// The sights explore mode shows the Character: first person, lookouts, the cave's lantern, waterfalls, bridges and the
// lighthouse.
import { PointLight } from "three";
import { beforeAll, describe, expect, it, vi } from "vitest";
import {
  buildTrailBridges,
  exploreScale,
  findExploreAdventure,
} from "./island-adventures.js";
import { lighthousePosition } from "../world-map-terrain.js";
import { findCave } from "./island-wonders.js";
import {
  findExplorer,
  findNamed,
  frameSeconds,
  renderExplore,
} from "./island-explore-scene.test-support.js";

beforeAll(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
});

describe("IslandExploreScene", () => {
  it("hides the Character's body in first person and at the top of a lookout", async () => {
    const firstPerson = await renderExplore("meadow-isle", {
      cameraView: "first-person",
    });
    await firstPerson.renderer.advanceFrames(2, frameSeconds);
    expect(findExplorer(firstPerson.renderer).visible).toBe(false);

    const climbed = await renderExplore("meadow-isle", {
      climbedLookoutId: "lighthouse",
    });
    await climbed.renderer.advanceFrames(2, frameSeconds);
    expect(findExplorer(climbed.renderer).visible).toBe(false);

    const behind = await renderExplore("meadow-isle");
    await behind.renderer.advanceFrames(2, frameSeconds);
    expect(findExplorer(behind.renderer).visible).toBe(true);
  });

  it("lights the lantern in the Character's hand inside Ember Isle's cave, and keeps it hidden outside", async () => {
    const cave = findCave(findExploreAdventure("ember-isle"));
    if (cave === undefined) {
      throw new Error("No cave on Ember Isle");
    }
    const inside = await renderExplore("ember-isle", { start: cave.centre });
    await inside.renderer.advanceFrames(2, frameSeconds);
    const [lantern] = findNamed(inside.renderer, "lantern");
    expect(lantern.instance.visible).toBe(true);
    const lanternLights = inside.renderer.scene
      .findAllByType("PointLight")
      .map(({ instance }) => instance)
      .filter((light) => light instanceof PointLight);
    expect(lanternLights.some(({ intensity }) => intensity > 1)).toBe(true);

    const outside = await renderExplore("ember-isle");
    await outside.renderer.advanceFrames(2, frameSeconds);
    const [unlit] = findNamed(outside.renderer, "lantern");
    expect(unlit.instance.visible).toBe(false);
  });

  it("draws the waterfall Jungle Reach's Character can walk behind", async () => {
    const { renderer } = await renderExplore("jungle-reach");
    expect(findNamed(renderer, "walk-behind-falls")).toHaveLength(1);
    expect(findNamed(renderer, "falls-pool")).toHaveLength(1);
  });

  it("draws the bridges built over Ember Isle's lava, and on Meadow Isle only those out to its far reaches", async () => {
    const ember = await renderExplore("ember-isle");
    expect(findNamed(ember.renderer, "trail-bridges")).toHaveLength(1);
    const meadow = await renderExplore("meadow-isle");
    expect(findNamed(meadow.renderer, "trail-bridges")).toHaveLength(1);
    const meadowBridges = buildTrailBridges(
      findExploreAdventure("meadow-isle"),
    );
    expect(meadowBridges.length).toBeGreaterThan(0);
    meadowBridges.forEach(({ from, to }) => {
      expect(Math.min(Math.abs(from.x), Math.abs(to.x))).toBeGreaterThan(
        70 * exploreScale,
      );
    });
  });

  it("walks, or swims, out to the lighthouse when the Child clicks it, and climbs it on arrival", async () => {
    const { renderer, record } = await renderExplore("meadow-isle", {
      start: {
        x: lighthousePosition.x * exploreScale - 8.8,
        z: lighthousePosition.z * exploreScale - 3.2,
      },
    });
    const [lighthouse] = findNamed(renderer, "lookout-lighthouse");

    await renderer.fireEvent(lighthouse, "click", {
      delta: 0,
      stopPropagation: () => undefined,
    });
    await renderer.advanceFrames(240, frameSeconds);

    expect(record.reached.map(({ kind, id }) => `${kind}:${id}`)).toContain(
      "lookout:lighthouse",
    );
  });
});
