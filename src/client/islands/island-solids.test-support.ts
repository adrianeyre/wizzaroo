// Everything solid on each Island, one Island a file in by-island/. Preparing an Island's obstacles takes minutes, so
// these run in the Island sweeps (`pnpm test:sweeps`), every day, rather than on every pull request.
import { beforeAll, describe, expect, it } from "vitest";
import {
  findExploreAdventure,
  findWalkSurface,
  findInteractionReach,
  listExploreInteractions,
  scalePlaceForExplore,
} from "./island-adventures.js";
import { listIslandRegions } from "../../curriculum/world-map.js";
import {
  listAttractionRides,
  listPlacedAttractions,
  toIslandPoint,
} from "./island-attractions.js";
import { findObstacleField } from "./island-explore.js";
import { obstacleBodyRadius } from "./island-obstacles.js";
import { buildExploreWorld } from "./island-transport.js";

// Preparing an Island's obstacles takes a minute or two, and Jungle Reach's about six on a CI runner.
export const prepareSolidsTimeoutMs = 600_000;

export const prepareSolids = (islandId: string) => {
  const world = buildExploreWorld(findExploreAdventure(islandId));
  const field = findObstacleField(world);
  field.prepareAll();
  const standingAt = (point: { x: number; z: number }) =>
    Math.max(0, findWalkSurface(world, point, Infinity).height);
  return { world, field, standingAt };
};

export const describeIslandSolids = (islandId: string): void => {
  describe(`everything solid on ${islandId}`, () => {
    // Built once, before the tests, rather than while Vitest collects them: preparing an Island's obstacles takes a minute.
    let world: ReturnType<typeof prepareSolids>["world"];
    let field: ReturnType<typeof prepareSolids>["field"];
    let standingAt: ReturnType<typeof prepareSolids>["standingAt"];
    beforeAll(() => {
      ({ world, field, standingAt } = prepareSolids(islandId));
    }, prepareSolidsTimeoutMs);

    it("leaves the Character's starting spot clear", () => {
      const start = world.adventure.start;
      expect(
        field.obstacles.isBlocked(start, standingAt(start), obstacleBodyRadius),
      ).toBe(false);
    });

    it("leaves the start of every ride clear, so every ride can be had", () => {
      const blocked = listAttractionRides(world.adventure)
        .map(({ attraction, ride }) => ({
          name: `${attraction.kind}: ${ride.name}`,
          start: toIslandPoint(attraction, ride.start),
        }))
        .filter(({ start }) =>
          field.obstacles.isBlocked(
            start,
            standingAt(start),
            obstacleBodyRadius,
          ),
        )
        .map(({ name }) => name);
      expect(blocked).toEqual([]);
    });

    it("makes every Attraction and Curiosity solid", () => {
      const hollow = listPlacedAttractions(islandId).filter((attraction) => {
        const { footprint } = attraction.model;
        let isAnyBlocked = false;
        for (let x = -footprint; x <= footprint && !isAnyBlocked; x += 0.25) {
          for (let z = -footprint; z <= footprint && !isAnyBlocked; z += 0.25) {
            const point = toIslandPoint(attraction, { x, z });
            isAnyBlocked = field.obstacles.isBlocked(
              point,
              standingAt(point),
              0.1,
            );
          }
        }
        return !isAnyBlocked;
      });
      expect(hollow.map(({ kind }) => kind)).toEqual([]);
    });

    it("lets the Character reach every place to visit from somewhere clear", () => {
      const places = listIslandRegions(islandId).map(scalePlaceForExplore);
      const isBlocked = (point: { x: number; z: number }) =>
        field.obstacles.isBlocked(point, standingAt(point), obstacleBodyRadius);
      const unreachable = listExploreInteractions(
        world.adventure,
        places,
      ).filter((interaction) => {
        const { position } = interaction;
        const reach = findInteractionReach(interaction);
        return [1.4, reach / 2, reach - 0.1]
          .flatMap((distance) =>
            Array.from({ length: 32 }, (_, step) => {
              const angle = (step / 32) * Math.PI * 2;
              return {
                x: position.x + Math.cos(angle) * distance,
                z: position.z + Math.sin(angle) * distance,
              };
            }),
          )
          .every(isBlocked);
      });
      expect(unreachable.map(({ id }) => id)).toEqual([]);
    });
  });
};
