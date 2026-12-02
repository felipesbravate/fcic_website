import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  // Vitest runs plain modules, so the React Router plugin is only for the app.
  plugins: mode === "test" ? [] : [reactRouter()],
  // public/assets holds the club's images; keep Vite's own bundles apart.
  build: { assetsDir: "_app" },
  test: { include: ["app/**/*.test.js"] },
}));
