import { computingGames } from "../../curriculum/computing-games.js";
import { englishGameTypes } from "../../curriculum/english-games.js";
import { geographyGames } from "../../curriculum/geography-games.js";
import { historyQuests } from "../../curriculum/history-quests.js";
import { labGames } from "../../curriculum/lab-games.js";
import { musicGameTypes } from "../../curriculum/music-games.js";
import { phonicsGames } from "../../curriculum/phonics-games.js";
import { yearGroups } from "../../curriculum/skills.js";
import {
  buildMathsExtraMission,
  buildMathsMission,
  mathsExtraGameTypes,
  mathsGameTypes,
} from "./maths-missions.js";
import {
  buildComputingMission,
  buildEnglishMission,
  buildGeographyGameMission,
  buildHistoryQuestMission,
  buildLabMission,
  buildMusicMission,
  buildPhonicsGameMission,
  type Mission,
  type MissionParts,
  type MissionQuestion,
} from "./mission.js";

export const buildParts = (seed = 7): MissionParts => {
  let state = seed;
  let count = 0;
  return {
    random: () => {
      state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;
      return state / 2_147_483_648;
    },
    buildId: () => `activity-${String((count += 1))}`,
  };
};

export const listQuestions = (mission: Mission): MissionQuestion[] =>
  mission.activities.flatMap(({ questions }) => questions);

/** One Mission of every Game that asks Questions, at every Year Group it has. */
export const everyMission = (seed = 7): [string, Mission][] => [
  ...mathsGameTypes.flatMap((gameType) =>
    yearGroups.map((level): [string, Mission] => [
      `${gameType} at Year ${String(level)}`,
      buildMathsMission(gameType, { ...buildParts(seed), level }),
    ]),
  ),
  ...mathsExtraGameTypes.flatMap((gameType) =>
    yearGroups.flatMap((level): [string, Mission][] => {
      const mission = buildMathsExtraMission(gameType, {
        ...buildParts(seed),
        level,
      });
      return mission === undefined
        ? []
        : [[`${gameType} at Year ${String(level)}`, mission]];
    }),
  ),
  ...englishGameTypes.flatMap((gameType) =>
    yearGroups.map((yearGroup): [string, Mission] => [
      `${gameType} at Year ${String(yearGroup)}`,
      buildEnglishMission(gameType, yearGroup, buildParts(seed)),
    ]),
  ),
  ...musicGameTypes.map((gameType): [string, Mission] => [
    gameType,
    buildMusicMission(gameType, buildParts(seed)),
  ]),
  ...computingGames.map(({ gameType }): [string, Mission] => [
    gameType,
    buildComputingMission(gameType, buildParts(seed)),
  ]),
  ...phonicsGames.map((game): [string, Mission] => [
    `phonics ${game.skillId}`,
    buildPhonicsGameMission(game, buildParts(seed)),
  ]),
  ...labGames.map((game): [string, Mission] => [
    `lab ${game.skillId}`,
    buildLabMission(game, buildParts(seed)),
  ]),
  ...geographyGames.map((game): [string, Mission] => [
    `geography ${game.title}`,
    buildGeographyGameMission(game, buildParts(seed)),
  ]),
  ...historyQuests.map((quest): [string, Mission] => [
    `history ${quest.title}`,
    buildHistoryQuestMission(quest, buildParts(seed)),
  ]),
];
