// The World Map: its budget, its Islands and Regions, and explore mode's things drawn on it. The Railway, the weather,
// hovering, textures and the camera are in world-map-islands-details.test.tsx, so the two run side by side.
import ReactThreeTestRenderer from "@react-three/test-renderer";
import { InstancedMesh, Vector3 } from "three";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { buildChildLimits } from "../curriculum/island-access.js";
import { worldMap } from "../curriculum/world-map.js";
import { WorldMapScene } from "./world-map-islands.js";
import {
  exploreScale,
  findExploreAdventure,
} from "./islands/island-adventures.js";
import { buildMapAttractionsGeometry } from "./islands/island-attractions-models.js";
import { placeIslandAttractions } from "./islands/island-attractions.js";
import {
  sceneTriangleBudget,
  sceneMeshBudget,
  listMeshes,
  countDrawnTriangles,
  findNamed,
  buildMapPlaces,
  renderMap,
  tapAt,
} from "./world-map-islands.test-support.js";

beforeAll(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
});

describe("WorldMapScene", () => {
  it("shows no Pet, Mount or Character, leaving the World Map to the Companion", async () => {
    const renderer = await renderMap();

    for (const name of ["pet", "mount", "character"]) {
      expect(findNamed(renderer, name), name).toEqual([]);
    }
    await renderer.unmount();
  });

  it.each([
    ["meadow-isle", "day", "clear"],
    ["meadow-isle", "night", "storm"],
    ["meadow-isle", "night", "snow"],
    ["frost-isle", "day", "clear"],
    ["sunscorch-sands", "night", "storm"],
    ["starfall-isle", "day", "rain"],
  ] as const)(
    `draws %s in full detail and every other Island as a low-detail shape, by %s in %s weather, within the budget of ${String(sceneTriangleBudget)} triangles and ${String(sceneMeshBudget)} meshes`,
    async (islandInViewId, timeOfDay, weather) => {
      const renderer = await renderMap({
        islandInViewId,
        yearGroup: 2,
        timeOfDay,
        weather,
      });

      const meshes = listMeshes(renderer);
      const triangles = meshes.reduce(
        (total, mesh) => total + countDrawnTriangles(mesh),
        0,
      );

      expect(triangles).toBeGreaterThan(0);
      expect(triangles).toBeLessThanOrEqual(sceneTriangleBudget);
      expect(meshes.length).toBeLessThanOrEqual(sceneMeshBudget);
      await renderer.unmount();
    },
  );

  it("stays within the budget at its busiest: Meadow Isle in a night storm, one Region chosen, another pointed at and a third closed by a Parent", async () => {
    const renderer = await renderMap({
      timeOfDay: "night",
      weather: "storm",
      hoveredRegionId: "cloud-castle",
      limits: buildChildLimits({
        turnedOffRegionKeys: ["meadow-isle/crystal-caves"],
      }),
    });

    const meshes = listMeshes(renderer);
    expect(
      meshes.reduce((total, mesh) => total + countDrawnTriangles(mesh), 0),
    ).toBeLessThanOrEqual(sceneTriangleBudget);
    expect(meshes.length).toBeLessThanOrEqual(sceneMeshBudget);
    expect(findNamed(renderer, "locked-covers")).toHaveLength(1);
    await renderer.unmount();
  });

  it("draws the five Islands out of view together, as one shape each, in each Island's own colours", async () => {
    const renderer = await renderMap({ islandInViewId: "frost-isle" });

    const shapes = listMeshes(renderer).find(
      ({ name }) => name === "distant-islands",
    );
    if (!(shapes instanceof InstancedMesh)) {
      throw new Error("the map drew no distant Islands");
    }
    expect(shapes.count).toBe(5);
    expect(countDrawnTriangles(shapes) / shapes.count).toBeLessThan(200);
    expect(findNamed(renderer, "island-frost-isle")).toHaveLength(1);
    expect(findNamed(renderer, "island-meadow-isle")).toHaveLength(0);
    await renderer.unmount();
  });

  it("draws Meadow Isle as today's land under a sky, with a river, forests, mountains' rocks, villages, a volcano, a lighthouse and a boat", async () => {
    const renderer = await renderMap();

    for (const name of [
      "terrain",
      "terrain-surface",
      "sky",
      "sun",
      "sea",
      "river",
      "bridge",
      "volcano",
      "lighthouse",
      "sailing-boat",
    ]) {
      expect(findNamed(renderer, name), name).toHaveLength(1);
    }
    const countInstances = (name: string) => {
      const [instanced] = findNamed(renderer, name);
      return instanced.instance instanceof InstancedMesh
        ? instanced.instance.count
        : 0;
    };
    expect(countInstances("pine-trees")).toBeGreaterThan(150);
    expect(countInstances("broadleaf-trees")).toBeGreaterThan(100);
    expect(countInstances("rocks")).toBeGreaterThan(20);
    expect(countInstances("cottages")).toBe(49);
    await renderer.unmount();
  });

  it("draws another Island's own landscape in place of Meadow Isle's volcano, river and villages", async () => {
    const renderer = await renderMap({ islandInViewId: "jungle-reach" });

    for (const name of ["terrain", "terrain-surface", "sky", "sun"]) {
      expect(findNamed(renderer, name), name).toHaveLength(1);
    }
    for (const name of ["volcano", "lighthouse", "river", "cottages"]) {
      expect(findNamed(renderer, name), name).toHaveLength(0);
    }
    expect(findNamed(renderer, "region-monkey-falls")).toHaveLength(1);
    await renderer.unmount();
  });

  it("puts every Region of the Island in view on its land, with cloud and a padlock over each one on a locked Island", async () => {
    const unlocked = await renderMap({ islandInViewId: "meadow-isle" });
    for (const region of buildMapPlaces("meadow-isle", 2, buildChildLimits({}))
      .regions) {
      expect(findNamed(unlocked, `region-${region.id}`)).toHaveLength(1);
      expect(findNamed(unlocked, `padlock-${region.id}`)).toHaveLength(0);
    }
    expect(findNamed(unlocked, "selection-marker")).toHaveLength(1);
    await unlocked.unmount();

    const lockedLimits = buildChildLimits({
      lockedIslandIds: ["sunscorch-sands"],
    });
    const locked = await renderMap({
      islandInViewId: "sunscorch-sands",
      yearGroup: 2,
      limits: lockedLimits,
    });
    for (const region of buildMapPlaces("sunscorch-sands", 2, lockedLimits)
      .regions) {
      expect(findNamed(locked, `region-${region.id}`)).toHaveLength(1);
      expect(findNamed(locked, `padlock-${region.id}`)).toHaveLength(1);
    }
    expect(findNamed(locked, "locked-covers")).toHaveLength(1);
    await locked.unmount();
  });

  it("raises a Subject heading over every Region, Checks over the Challenge Arena, but none over the Big Top", async () => {
    const renderer = await renderMap();

    for (const regionId of [
      "crystal-caves",
      "cloud-castle",
      "whispering-woods",
      "bubble-bay",
      "challenge-arena",
    ]) {
      expect(findNamed(renderer, `region-heading-${regionId}`)).toHaveLength(1);
    }
    expect(
      findNamed(renderer, "region-heading-brainwave-big-top"),
    ).toHaveLength(0);
    await renderer.unmount();
  });

  it.each(["meadow-isle", "jungle-reach", "starfall-isle"])(
    "draws the Challenge Arena on %s, with its trophy spinning once it is open",
    async (islandInViewId) => {
      const renderer = await renderMap({ islandInViewId, yearGroup: 6 });

      const [arena] = findNamed(renderer, "region-challenge-arena");
      expect(arena).toBeDefined();
      expect(arena.findAllByType("Mesh").length).toBeGreaterThan(0);
      expect(
        arena.findAll(({ instance }) => instance.name === "arena-trophy"),
      ).toHaveLength(1);
      await renderer.unmount();
    },
  );

  it("draws Meadow Isle's Challenge Arena with no trophy while a Parent has closed it", async () => {
    const renderer = await renderMap({
      limits: buildChildLimits({
        turnedOffRegionKeys: ["meadow-isle/challenge-arena"],
      }),
    });

    expect(findNamed(renderer, "padlock-challenge-arena")).toHaveLength(1);
    expect(findNamed(renderer, "arena-trophy")).toHaveLength(0);
    await renderer.unmount();
  });

  it("chooses a Region when its landmark or the land near it is tapped, but not when the Child was dragging the map", async () => {
    const onRegionChosen = vi.fn();
    const renderer = await renderMap({ onRegionChosen });
    const [crystalCaves] = findNamed(renderer, "region-crystal-caves");
    const [terrain] = findNamed(renderer, "terrain");

    await renderer.fireEvent(crystalCaves, "onClick", { ...tapAt, delta: 40 });
    await renderer.fireEvent(crystalCaves, "onClick", tapAt);
    await renderer.fireEvent(terrain, "onClick", {
      ...tapAt,
      point: new Vector3(-13, 0, 8),
    });

    expect(onRegionChosen.mock.calls).toEqual([
      ["crystal-caves"],
      ["bubble-bay"],
    ]);
    await renderer.unmount();
  });

  it("finds the Region tapped on an Island out in the sea, measuring from that Island's own middle", async () => {
    const onRegionChosen = vi.fn();
    const renderer = await renderMap({
      islandInViewId: "frost-isle",
      onRegionChosen,
    });
    const [terrain] = findNamed(renderer, "terrain");
    const frostIsle = worldMap.islands[1];

    await renderer.fireEvent(terrain, "onClick", {
      ...tapAt,
      point: new Vector3(
        frostIsle.seaPosition.x - 4,
        0,
        frostIsle.seaPosition.z + 10,
      ),
    });

    expect(onRegionChosen.mock.calls).toEqual([["icicle-inlet"]]);
    await renderer.unmount();
  });

  it("flies to an Island out of view when the Child taps its shape", async () => {
    const onIslandChosen = vi.fn();
    const renderer = await renderMap({ onIslandChosen });
    const [distantIslands] = findNamed(renderer, "distant-islands");

    await renderer.fireEvent(distantIslands, "onClick", {
      ...tapAt,
      instanceId: 1,
    });
    await renderer.fireEvent(distantIslands, "onClick", {
      ...tapAt,
      delta: 40,
      instanceId: 2,
    });

    expect(onIslandChosen.mock.calls).toEqual([["sunscorch-sands"]]);
    await renderer.unmount();
  });
});

const listOnMapIslands = [
  "meadow-isle",
  "frost-isle",
  "sunscorch-sands",
  "jungle-reach",
  "ember-isle",
  "starfall-isle",
];

const renderMapWithProgress = (
  islandInViewId: string,
  foundTreasureIds: readonly string[],
) => {
  const { islands, regions } = buildMapPlaces(
    islandInViewId,
    6,
    buildChildLimits({}),
  );
  return ReactThreeTestRenderer.create(
    <WorldMapScene
      islands={islands}
      islandInViewId={islandInViewId}
      regions={regions}
      selectedRegionId={undefined}
      hoveredRegionId={undefined}
      onRegionChosen={() => undefined}
      onRegionHovered={() => undefined}
      onIslandChosen={() => undefined}
      foundTreasureIds={foundTreasureIds}
    />,
  );
};

describe("everything from explore mode on the World Map", () => {
  it.each(listOnMapIslands)(
    "draws %s's trails, watchtowers, signs, dens, lamps, bounce pads, treasure, race rings, Friends, Wonders, Attractions, Curiosities and Quest in miniature",
    async (islandInViewId) => {
      const renderer = await renderMap({ islandInViewId, yearGroup: 6 });
      const adventure = findExploreAdventure(islandInViewId);

      const [onMap] = findNamed(renderer, "island-adventure-on-map");
      expect(onMap.instance.scale.x).toBeCloseTo(1 / exploreScale);
      [
        "trails",
        "watchtower",
        "fact-sign",
        "hideaway",
        "trail-lamps",
        "bounce-pad",
        "treasure-gems",
        "race-rings",
        `friends-${adventure.friendKind.look}`,
        "wonders",
        "map-attractions",
        "quest-islanders",
        "quest-things",
        "quest-finds",
      ].forEach((name) => {
        expect(findNamed(renderer, name).length, name).toBeGreaterThan(0);
      });
      await renderer.unmount();
    },
  );

  it("draws every Attraction and Curiosity, in far detail and standing still, as one mesh reaching each of them", async () => {
    const adventure = findExploreAdventure("meadow-isle");
    const geometry = buildMapAttractionsGeometry(adventure);
    geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    if (box === null) {
      throw new Error("the Attractions have no size");
    }

    expect(geometry.groups.length).toBeGreaterThan(1);
    for (const { centre, ground } of placeIslandAttractions(adventure)) {
      expect(box.containsPoint(new Vector3(centre.x, ground, centre.z))).toBe(
        true,
      );
    }
    const renderer = await renderMap({ yearGroup: 6 });
    expect(findNamed(renderer, "map-attractions")).toHaveLength(1);
    expect(findNamed(renderer, "attractions")).toEqual([]);
    await renderer.unmount();
  });

  it("leaves off the treasure the Child has already found, as explore mode does", async () => {
    const adventure = findExploreAdventure("frost-isle");
    const found = adventure.treasures.slice(0, 2).map(({ id }) => id);
    const renderer = await renderMapWithProgress("frost-isle", found);
    await renderer.advanceFrames(1, 1 / 60);

    const [gems] = findNamed(renderer, "treasure-gems");
    const gemMesh: unknown = gems.instance;
    if (!(gemMesh instanceof InstancedMesh)) {
      throw new Error("the map has no treasure mesh");
    }
    expect(gemMesh.count).toBe(adventure.treasures.length - 2);
    await renderer.unmount();
  });

  it("leaves a tap on any of them to fall through to the Region underneath", async () => {
    const renderer = await renderMap({ yearGroup: 6 });

    for (const name of [
      "watchtowers",
      "fact-signs",
      "hideaways",
      `friends-${findExploreAdventure("meadow-isle").friendKind.look}`,
      "quest-islanders",
      "quest-things",
      "quest-finds",
    ]) {
      const [thing] = findNamed(renderer, name);
      expect(thing.props.onClick, name).toBeUndefined();
    }
    await renderer.unmount();
  });
});
