import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vercel serves from the root; GitHub Pages serves from /Fast-React-App/
  base: process.env.VERCEL ? "/" : "/Fast-React-App/",
});