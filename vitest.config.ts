import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  test: { include: ["tests/**/*.test.ts"], /* A busy laptop can take a while to start the stand-in database. */ testTimeout: 30_000, hookTimeout: 60_000 },
});
