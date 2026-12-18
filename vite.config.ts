import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function inputs(): Record<string, string> {
  const input: Record<string, string> = {
    main: resolve(__dirname, "index.html"),
  };
  const gallery = resolve(__dirname, "gallery.html");
  if (existsSync(gallery)) input.gallery = gallery;
  return input;
}

export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  build: { rollupOptions: { input: inputs() } },
});
