import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // No manualChunks — the lazy(() => import("@/components/ui/hero-scene"))
    // in Home.tsx already triggers Rollup code-splitting. manualChunks was
    // forcing shared React internals into the three/react-three chunks,
    // making the entry depend on them and defeating lazy loading.
  },
});
