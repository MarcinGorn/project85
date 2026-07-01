import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/project85/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "Project 85",
        short_name: "Project 85",
        description: "Personal offline fitness PWA",
        theme_color: "#050507",
        background_color: "#050507",
        display: "standalone",
        start_url: "/project85/",
        scope: "/project85/",
        icons: [
          {
            src: "/project85/icon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,json}"]
      }
    })
  ],
  resolve: {
    alias: {
      "@": "/src"
    }
  }
});
