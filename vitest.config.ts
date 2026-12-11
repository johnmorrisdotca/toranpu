import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "src/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.types.ts", "src/**/*.data.ts"],
      reporter: ["text-summary", "html"],
      thresholds: { lines: 78, branches: 71, functions: 75, statements: 77 },
    },
    // The simulation plays hundreds of whole games; a slow CI runner needs more than the default five seconds for one.
    testTimeout: 60_000,
  },
});
