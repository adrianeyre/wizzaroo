// What the World Map's tests share: the budgets, and drawing the map with a Child's Islands and Regions.
import ReactThreeTestRenderer, {
  type ReactThreeTest,
} from "@react-three/test-renderer";
import { BufferGeometry, InstancedMesh, Mesh } from "three";
import {
  buildChildLimits,
  buildIslandsOnMap,
  buildRegionsOnMap,
  type ChildLimits,
  type RegionOnMap,
} from "../curriculum/island-access.js";
import type { YearGroup } from "../curriculum/skills.js";
import { WorldMapScene } from "./world-map-islands.js";
import type { TimeOfDay, Weather } from "./world-map-sky.js";

export const sceneTriangleBudget = 510_000;
export const sceneMeshBudget = 88;
export const largestTextureSide = 512;
export const sceneTextureBytesBudget = 4 * 1024 * 1024;
export const bytesPerTexel = 4;
export const mipmapShare = 4 / 3;

export const isMesh = (value: unknown): value is Mesh => value instanceof Mesh;

export const listMeshes = (renderer: ReactThreeTest.Renderer): Mesh[] =>
  [
    ...renderer.scene.findAllByType("Mesh"),
    ...renderer.scene.findAllByType("InstancedMesh"),
  ]
    .map(({ instance }) => instance)
    .filter(isMesh);

export const countTriangles = (geometry: BufferGeometry): number =>
  (geometry.index?.count ?? geometry.getAttribute("position").count) / 3;

export const countDrawnTriangles = (mesh: Mesh): number =>
  countTriangles(mesh.geometry) *
  (mesh instanceof InstancedMesh ? mesh.count : 1);

export const findNamed = (renderer: ReactThreeTest.Renderer, name: string) =>
  renderer.scene.findAll(({ instance }) => instance.name === name);

export interface MapHandlers {
  islandInViewId?: string;
  yearGroup?: YearGroup;
  limits?: ChildLimits;
  hoveredRegionId?: string;
  timeOfDay?: TimeOfDay;
  weather?: Weather;
  isEffectsOn?: boolean;
  onRegionChosen?: (regionId: string) => void;
  onRegionHovered?: (regionId: string | undefined) => void;
  onIslandChosen?: (islandId: string) => void;
}

export const buildMapPlaces = (
  islandInViewId: string,
  yearGroup: YearGroup,
  limits: ChildLimits,
) => {
  const islands = buildIslandsOnMap(yearGroup, limits);
  const regions: RegionOnMap[] = buildRegionsOnMap(islands, limits).filter(
    ({ islandId }) => islandId === islandInViewId,
  );
  return { islands, regions };
};

export const renderMap = ({
  islandInViewId = "meadow-isle",
  yearGroup = 1,
  limits = buildChildLimits({}),
  hoveredRegionId,
  timeOfDay,
  weather,
  isEffectsOn,
  onRegionChosen = () => undefined,
  onRegionHovered = () => undefined,
  onIslandChosen = () => undefined,
}: MapHandlers = {}) => {
  const { islands, regions } = buildMapPlaces(
    islandInViewId,
    yearGroup,
    limits,
  );
  return ReactThreeTestRenderer.create(
    <WorldMapScene
      islands={islands}
      islandInViewId={islandInViewId}
      regions={regions}
      selectedRegionId={regions[0].id}
      hoveredRegionId={hoveredRegionId}
      onRegionChosen={onRegionChosen}
      onRegionHovered={onRegionHovered}
      onIslandChosen={onIslandChosen}
      timeOfDay={timeOfDay}
      weather={weather}
      isEffectsOn={isEffectsOn}
    />,
  );
};

export const tapAt = { delta: 1, stopPropagation: () => undefined };
