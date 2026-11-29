import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    env: {
      NODE_ENV: "test",
    },
setupFiles: ["./src/shared/database/test-setup.ts"]
  },
});