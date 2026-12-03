import { defineConfig } from "vite";

// base "./" makes the build work from any folder, including a GitHub Pages sub-path.
// JSX is compiled by Vite's built-in esbuild (React 17+ automatic runtime), so no extra plugin is needed.
export default defineConfig({
  base: "./",
  esbuild: { jsx: "automatic" },
});
