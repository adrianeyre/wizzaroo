// The voyages and flights across the World Map between Islands.
import ReactThreeTestRenderer from "@react-three/test-renderer";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { buildRegionsOnMap } from "../../curriculum/island-access.js";
import { VoyageCrossingScene } from "./island-voyage-scene.js";
import { placeOnMap } from "./island-voyage.js";
import { placeCraftOnMap, type Transport } from "./island-journey.js";
import {
  countDrawnTriangles,
  everyIslandOpen,
  findIslandOnMap,
  findNamed,
  frameSeconds,
  islandsOnMap,
  listMeshes,
} from "./island-explore-scene.test-support.js";

beforeAll(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
});

describe("VoyageCrossingScene", () => {
  const worldMapMeshBudget = 88;
  const worldMapTriangleBudget = 510_000;

  it.each([
    ["meadow-isle", "sunscorch-sands"],
    ["starfall-isle", "frost-isle"],
  ])(
    "sails the ship across the World Map from %s to %s within the World Map's budget",
    async (fromId, toId) => {
      const renderer = await ReactThreeTestRenderer.create(
        <VoyageCrossingScene
          fromIsland={findIslandOnMap(fromId)}
          toIsland={findIslandOnMap(toId)}
          transport="ship"
          islands={islandsOnMap}
          regions={buildRegionsOnMap(islandsOnMap, everyIslandOpen)}
          isEffectsOn
          timeOfDay="day"
          weather="clear"
        />,
      );
      await renderer.advanceFrames(2, frameSeconds);

      const meshes = listMeshes(renderer);
      expect(findNamed(renderer, "map-ship")).toHaveLength(1);
      expect(meshes.length).toBeLessThanOrEqual(worldMapMeshBudget);
      expect(
        meshes.reduce((total, mesh) => total + countDrawnTriangles(mesh), 0),
      ).toBeLessThanOrEqual(worldMapTriangleBudget);

      await renderer.advanceFrames(15 * 60, frameSeconds);
      const [ship] = findNamed(renderer, "map-ship");
      const destination = placeOnMap(
        { islandId: toId, seaPosition: findIslandOnMap(toId).seaPosition },
        "docking",
        0,
      );
      expect(
        Math.hypot(
          ship.instance.position.x - destination.x,
          ship.instance.position.z - destination.z,
        ),
      ).toBeLessThan(0.5);
    },
  );
});

describe.each([
  "aeroplane",
  "helicopter",
  "balloon",
  "dragon",
  "blimp",
] as const satisfies Transport[])("VoyageCrossingScene by %s", (transport) => {
  it("flies across the World Map within its budget and arrives where it comes in to land", async () => {
    const renderer = await ReactThreeTestRenderer.create(
      <VoyageCrossingScene
        fromIsland={findIslandOnMap("meadow-isle")}
        toIsland={findIslandOnMap("jungle-reach")}
        transport={transport}
        islands={islandsOnMap}
        regions={buildRegionsOnMap(islandsOnMap, everyIslandOpen)}
        isEffectsOn
        timeOfDay="day"
        weather="clear"
      />,
    );
    await renderer.advanceFrames(2, frameSeconds);

    expect(findNamed(renderer, `map-${transport}`)).toHaveLength(1);
    expect(listMeshes(renderer).length).toBeLessThanOrEqual(88);

    await renderer.advanceFrames(10 * 60, frameSeconds);
    const [craft] = findNamed(renderer, `map-${transport}`);
    const destination = placeCraftOnMap(
      {
        islandId: "jungle-reach",
        seaPosition: findIslandOnMap("jungle-reach").seaPosition,
      },
      transport,
      "docking",
      0,
    );
    expect(
      Math.hypot(
        craft.instance.position.x - destination.x,
        craft.instance.position.y - destination.y,
        craft.instance.position.z - destination.z,
      ),
    ).toBeLessThan(0.5);
  });
});
