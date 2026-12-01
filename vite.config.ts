import { copyFileSync } from "node:fs"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [
    react(),
    {
      name: "copy-exact-framer-html",
      closeBundle() {
        copyFileSync("index.html", "dist/index.html")
      },
    },
  ],
  build: { modulePreload: false },
})
