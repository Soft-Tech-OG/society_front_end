import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    federation({
      name: "societyos",

      remotes: {
        auth: {
          type: "module",
          name: "auth",
          entry: "http://localhost:5001/remoteEntry.js",
          entryGlobalName: "auth",
          shareScope: "default",
        },
      },

      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "react-router-dom": { singleton: true },
        "@mui/material": { singleton: true },
        "@emotion/react": { singleton: true },
        "@emotion/styled": { singleton: true },
      },
    }),

    react(),
  ],

  server: {
    port: 5000,
    strictPort: true,
  },

  build: {
    target: "esnext",
  },

  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    css: true,
  },
});
