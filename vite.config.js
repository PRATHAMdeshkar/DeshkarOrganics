import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site uses the custom domain in CNAME, so assets are served from the domain root.
export default defineConfig({ plugins: [react()], base: "/" });
