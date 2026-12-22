import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    // Vite 8's default drops iOS below 16.4, which then loses the mobile layout.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
  },
});
