// Riding in view across the World Map, scuba diving, and the hideaways, trail lamps, trains and Vehicles on an Island.
import ReactThreeTestRenderer from "@react-three/test-renderer";
import { Scene, type Mesh } from "three";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { buildRegionsOnMap } from "../../curriculum/island-access.js";
import {
  buildAdventureWorld,
  findExploreAdventure,
  findWalkSurface,
} from "./island-adventures.js";
import { IslandExploreScene, listTrailLampPlaces } from "./island-explore.js";
import { VoyageCrossingScene } from "./island-voyage-scene.js";
import { findRailway, findStationPlatformSpot } from "./island-railway.js";
import type {
  IslandExploreSceneProps,
  TrainReport,
} from "./island-explore-hud.js";
import {
  everyIslandOpen,
  findExplorer,
  findIslandOnMap,
  findNamed,
  frameSeconds,
  islandsOnMap,
  isMesh,
  renderExplore,
} from "./island-explore-scene.test-support.js";

beforeAll(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
});

const listDrawnMeshes = (
  renderer: Awaited<ReturnType<typeof ReactThreeTestRenderer.create>>,
): Mesh[] => {
  const drawn: Mesh[] = [];
  renderer.scene.instance.traverseVisible((part) => {
    if (isMesh(part)) {
      drawn.push(part);
    }
  });
  return drawn;
};

describe("riding in view across the World Map", () => {
  it.each(["dragon", "surfboard", "windsurfer"] as const)(
    "draws the Character riding the %s, merged into a few meshes",
    async (transport) => {
      const renderer = await ReactThreeTestRenderer.create(
        <VoyageCrossingScene
          fromIsland={findIslandOnMap("meadow-isle")}
          toIsland={findIslandOnMap("frost-isle")}
          transport={transport}
          islands={islandsOnMap}
          regions={buildRegionsOnMap(islandsOnMap, everyIslandOpen)}
          isEffectsOn
          timeOfDay="day"
          weather="clear"
        />,
      );
      // The rider's stance is set from inside a frame, so the frames are
      // advanced inside act for React to draw the posed rider.
      await ReactThreeTestRenderer.act(async () => {
        await renderer.advanceFrames(6, frameSeconds);
      });

      const [rider] = findNamed(renderer, "craft-rider");
      expect(rider.instance.visible).toBe(true);
      const drawn = listDrawnMeshes(renderer);
      const figure = drawn.filter(({ name }) => name === "craft-rider-figure");
      expect(figure.length).toBeGreaterThan(0);
      expect(figure.length).toBeLessThanOrEqual(16);
      expect(drawn.length).toBeLessThanOrEqual(88);
    },
  );
});

describe("scuba diving between Islands", () => {
  it("swaps the World Map for the sea bed, the Character swimming under the water", async () => {
    const renderer = await ReactThreeTestRenderer.create(
      <VoyageCrossingScene
        fromIsland={findIslandOnMap("meadow-isle")}
        toIsland={findIslandOnMap("frost-isle")}
        transport="scuba"
        islands={islandsOnMap}
        regions={buildRegionsOnMap(islandsOnMap, everyIslandOpen)}
        isEffectsOn
        timeOfDay="day"
        weather="clear"
      />,
    );
    await renderer.advanceFrames(3, frameSeconds);

    expect(findNamed(renderer, "underwater-diver")).toHaveLength(1);
    expect(findNamed(renderer, "map-scuba")).toHaveLength(0);
    const scene = renderer.scene.instance;
    expect(scene instanceof Scene && scene.fog !== null).toBe(true);
  });
});

describe("Island hideaways and trail lamps", () => {
  it.each(islandsOnMap.map(({ id }) => [id]))(
    "lights the trails of %s with lamps standing on dry ground",
    (islandId) => {
      const world = buildAdventureWorld(findExploreAdventure(islandId));
      const lamps = listTrailLampPlaces(world);
      expect(lamps.length).toBeGreaterThan(10);
      lamps.forEach((lamp) => {
        expect(findWalkSurface(world, lamp, Infinity).kind).toBe("ground");
      });
    },
  );

  it("walks the Character to a hideaway when the Child clicks one", async () => {
    const [hideaway] = findExploreAdventure("meadow-isle").hideaways;
    const { renderer, record } = await renderExplore("meadow-isle", {
      start: { x: hideaway.position.x + 3, z: hideaway.position.z },
    });
    const [dens] = findNamed(renderer, "hideaways");

    await renderer.fireEvent(dens, "click", {
      delta: 0,
      instanceId: 0,
      stopPropagation: () => undefined,
    });
    await renderer.advanceFrames(120, frameSeconds);

    expect(record.reached.map(({ kind, id }) => `${kind}:${id}`)).toContain(
      `hideaway:${hideaway.id}`,
    );
  });

  it("lets the Character get on the train at a Station, ride it and get off at the next", async () => {
    const railway = findRailway("meadow-isle");
    const station = railway.stations[1];
    const platform = findStationPlatformSpot(railway, station);
    const reports: TrainReport[] = [];
    const { renderer, sceneProps } = await renderExplore("meadow-isle", {
      start: platform,
    });
    const withRide = (ride: IslandExploreSceneProps["ride"]) => (
      <IslandExploreScene
        sceneProps={{
          ...sceneProps,
          ride,
          onTrainChanged: (report) => {
            reports.push(report);
          },
        }}
        isEffectsOn
        timeOfDay="day"
        weather="clear"
      />
    );
    await renderer.update(withRide(undefined));
    for (let second = 0; second < 90; second++) {
      await renderer.advanceFrames(1, 1);
      const last = reports.at(-1);
      if (last?.kind === "at-station" && last.isTrainWaiting) {
        break;
      }
    }
    expect(reports.at(-1)).toMatchObject({
      kind: "at-station",
      stationIndex: 1,
      isTrainWaiting: true,
    });

    await renderer.update(withRide("train"));
    await renderer.advanceFrames(2, frameSeconds);
    expect(reports.at(-1)?.kind).toBe("riding");
    expect(findExplorer(renderer).visible).toBe(false);

    for (let second = 0; second < 200; second++) {
      await renderer.advanceFrames(1, 1);
      const last = reports.at(-1);
      if (last?.kind === "riding" && last.waitingAtStationIndex === 2) {
        break;
      }
    }
    expect(reports.at(-1)).toMatchObject({
      kind: "riding",
      waitingAtStationIndex: 2,
    });

    await renderer.update(withRide(undefined));
    await renderer.advanceFrames(2, frameSeconds);
    const next = findStationPlatformSpot(railway, railway.stations[2]);
    expect(findExplorer(renderer).visible).toBe(true);
    expect(findExplorer(renderer).position.x).toBeCloseTo(next.x, 0);
    expect(findExplorer(renderer).position.z).toBeCloseTo(next.z, 0);
  });

  it("puts a Vehicle on the map beside the Character, drives it and parks it", async () => {
    const trail = findExploreAdventure("meadow-isle")
      .trails.flatMap((points) =>
        points.slice(1).map((to, index) => ({ from: points[index], to })),
      )
      .toSorted(
        (first, second) =>
          Math.hypot(second.to.x - second.from.x, second.to.z - second.from.z) -
          Math.hypot(first.to.x - first.from.x, first.to.z - first.from.z),
      )[0];
    const nearVehicle: boolean[] = [];
    const { renderer, sceneProps, input } = await renderExplore("meadow-isle", {
      start: trail.from,
    });
    const vehicle = {
      itemId: "vehicle-sports-car",
      name: "Sports Car",
      look: { model: "sports-car" as const, colour: "#d50000" },
      placedCount: 1,
    };
    const withVehicle = (ride: IslandExploreSceneProps["ride"]) => (
      <IslandExploreScene
        sceneProps={{
          ...sceneProps,
          vehicle,
          ride,
          onNearVehicleChanged: (isNear) => {
            nearVehicle.push(isNear);
          },
        }}
        isEffectsOn
        timeOfDay="day"
        weather="clear"
      />
    );
    await renderer.update(withVehicle(undefined));
    await renderer.advanceFrames(3, frameSeconds);
    expect(findNamed(renderer, "placed-vehicle")[0].instance.visible).toBe(
      true,
    );
    expect(nearVehicle.at(-1)).toBe(true);

    await renderer.update(withVehicle("vehicle"));
    await renderer.advanceFrames(2, frameSeconds);
    const parked = findNamed(
      renderer,
      "placed-vehicle",
    )[0].instance.position.clone();
    input.current.forward = 1;
    await renderer.advanceFrames(60, frameSeconds);
    input.current.forward = 0;
    const driven = findNamed(renderer, "placed-vehicle")[0].instance.position;
    expect(
      Math.hypot(driven.x - parked.x, driven.z - parked.z),
    ).toBeGreaterThan(3);
    const explorer = findExplorer(renderer).position;
    expect(
      Math.hypot(explorer.x - driven.x, explorer.z - driven.z),
    ).toBeLessThan(1);

    await renderer.update(withVehicle(undefined));
    await renderer.advanceFrames(2, frameSeconds);
    const stillParked = findNamed(renderer, "placed-vehicle")[0].instance
      .position;
    expect(stillParked.x).toBeCloseTo(driven.x, 1);
    expect(nearVehicle.at(-1)).toBe(true);
  });
});
