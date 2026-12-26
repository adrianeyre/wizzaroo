import { configDefaults, defineConfig } from "vitest/config";
import { BaseSequencer, type TestSpecification } from "vitest/node";
import { relative } from "node:path";
import { readReleaseVersion } from "./src/release-version.js";

// The Island sweeps draw every Island model by model, minutes an Island: the sweeps project runs them, in the Island
// sweeps workflow and by `pnpm test:sweeps`, and `pnpm test` leaves them out.
const sweepTests = ["src/**/*.sweep.test.{ts,tsx}"];

// The integration suite runs against one Postgres container, minutes on its own: its own project, so CI can run it in
// parts beside the sharded node and dom projects.
const integrationTests = ["src/integration.test.ts"];

// Walking into something solid builds Meadow Isle's obstacles first, minutes of work on a CI runner: its own project, so
// CI gives it a runner of its own rather than let it hold up the node project's shards. Each Island's whole solids suite
// is a sweep, in by-island/*.solids.sweep.test.ts.
const solidsTests = ["src/client/islands/island-solids.test.ts"];

// Vitest's own sharding slices the files in the order of a hash of each path, which can leave several of the slowest
// files in one shard. The slowest are the Island scenes, which sit side by side by path (island-explore-*, by-island/),
// so dealing the files out in path order, one to each shard in turn, puts them in different shards.
class RoundRobinSequencer extends BaseSequencer {
  override shard(files: TestSpecification[]): Promise<TestSpecification[]> {
    const { shard } = this.ctx.config;
    if (shard === undefined) {
      return Promise.resolve(files);
    }
    const byPath = files
      .map((spec) => ({
        spec,
        key: `${relative(this.ctx.config.root, spec.moduleId)}:${spec.project.name}`,
      }))
      .toSorted((first, second) => (first.key < second.key ? -1 : 1));
    return Promise.resolve(
      byPath
        .filter((_, position) => position % shard.count === shard.index - 1)
        .map(({ spec }) => spec),
    );
  }
}

const domTests = [
  "src/client/parent/**/*.test.tsx",
  "src/client/staff/**/*.test.tsx",
  "src/client/family-device/**/*.test.tsx",
  "src/client/site-footer/**/*.test.tsx",
  "src/client/site-header/**/*.test.tsx",
  "src/client/focus-recovery.test.ts",
  "src/client/read-aloud-button.test.tsx",
  "src/client/voice-over/speaking-face.test.tsx",
  "src/client/full-screen.test.ts",
  "src/client/bay-games.test.tsx",
  "src/client/woods-games.test.tsx",
  "src/client/science-lab.test.tsx",
  "src/client/music-stage.test.tsx",
  "src/client/computing-lab.test.tsx",
  "src/client/puzzles/**/*.test.tsx",
  "src/client/checks/check-play.test.tsx",
  "src/client/crystal-cave-games.test.tsx",
  "src/client/history-world.test.tsx",
  "src/client/world-map-islands*.test.tsx",
  "src/client/islands/island-quest-hud.test.tsx",
  "src/client/islands/island-scene.test.tsx",
  "src/client/islands/island-explore-*.test.tsx",
  "src/client/islands/by-island/*.test.tsx",
  "src/client/islands/island-stage-props.test.tsx",
  "src/client/geography/**/*.test.tsx",
  "src/client/character/room-play*.test.tsx",
  "src/client/character/wardrobe-talk.test.tsx",
  "src/client/character/character-preview-sizing.test.tsx",
  "src/client/awards/awards-list-style.test.ts",
  "src/client/busy/**/*.test.tsx",
];

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(readReleaseVersion()),
  },
  test: {
    silent: false,
    sequence: { sequencer: RoundRobinSequencer },
    setupFiles: ["src/wait-for-timeout.test-support.ts"],
    // The Island scenes build whole 3D worlds, which takes up to a minute a test on a busy CI runner with coverage on, far
    // past the 5 s default.
    testTimeout: 120_000,
    env: {
      DATABASE_URL: "postgres://wizzaroo_app@localhost:54320/wizzaroo",
      PUBLIC_URL: "http://localhost:4310",
      EMAIL_BASE_URL: "http://localhost:4320",
      EMAIL_API_KEY: "ek_the-tests-email-platform-key",
      TOTP_SECRET_KEY: "7e57".repeat(16),
      TUNNEL_PROXY_ADDRESS: "172.30.0.2",
    },
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["**/*.test.{ts,tsx}", "**/*.test-support.{ts,tsx}"],
      // A CI shard covers only its own slice of the tests, so the thresholds are checked once, on the merged report.
      thresholds:
        process.env.CI && !process.env.VITEST_PARTIAL_RUN
          ? { statements: 88, branches: 70, functions: 80, lines: 88 }
          : undefined,
    },
    projects: [
      {
        extends: true,
        test: {
          name: "node",
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: [
            ...configDefaults.exclude,
            ...domTests,
            ...sweepTests,
            ...integrationTests,
            ...solidsTests,
          ],
          environment: "node",
        },
      },
      {
        extends: true,
        test: {
          name: "solids",
          include: solidsTests,
          environment: "node",
        },
      },
      {
        extends: true,
        test: {
          name: "integration",
          include: integrationTests,
          environment: "node",
        },
      },
      {
        extends: true,
        test: {
          name: "dom",
          include: domTests,
          exclude: [...configDefaults.exclude, ...sweepTests],
          environment: "happy-dom",
        },
      },
      {
        extends: true,
        test: {
          name: "sweeps",
          include: sweepTests,
          environment: "happy-dom",
          testTimeout: 1_800_000,
        },
      },
    ],
  },
});
