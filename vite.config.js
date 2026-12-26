import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// One self-contained index.html, so dist/index.html also opens with a double click.
export default defineConfig({ base: "./", plugins: [react(), viteSingleFile()], build: { chunkSizeWarningLimit: 4000 } });
