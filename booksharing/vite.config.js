import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  //LOKALNIE: front (5173) wysyla /api/... i /socket.io do backendu (3000) przez proxy vite
  //dzieki temu w kodzie adresy sa wzgledne ("/api/books"), a na produkcji
  //front i backend sa pod jednym adresem (Render), wiec dziala bez zmian
  server: {
    proxy: {
      "/api": "http://localhost:3000",
      "/socket.io": {
        target: "http://localhost:3000",
        ws: true,
      },
    },
  },
});
