import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    server: { deps: { inline: ["zod"] } },
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", "dist/**"],
  },
});
