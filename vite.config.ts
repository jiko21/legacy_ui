/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig(({ mode }) => mode === "docs" ? {
  base: "./",
  build: {
    outDir: "dist-docs",
    rolldownOptions: {
      input: ["index.html", "example/button.html", "example/rainbow-text.html"],
    },
  },
} : {
  plugins: [dts({ tsconfigPath: "./tsconfig.build.json" })],
  test: {
    include: ["src/**/*.test.ts"],
  },
  build: {
    lib: {
      entry: "src/index.ts",
      cssFileName: "style",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
    },
    sourcemap: true,
  },
});
