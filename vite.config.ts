import { cp, mkdir } from "node:fs/promises";
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        trips: resolve(import.meta.dirname, "mikrowyprawy/index.html"),
        posts: resolve(import.meta.dirname, "mikrowyprawy/posts/index.html"),
      },
    },
  },
  plugins: [{
    name: "preserve-guide-asset-paths",
    apply: "build",
    async closeBundle() {
      await Promise.all([
        mkdir("dist/mikrowyprawy", { recursive: true }),
        mkdir("dist/assets/licenses", { recursive: true }),
      ]);
      await Promise.all([
        cp("mikrowyprawy/images", "dist/mikrowyprawy/images", { recursive: true }),
        cp("mikrowyprawy/data", "dist/mikrowyprawy/data", { recursive: true }),
        cp(".nojekyll", "dist/.nojekyll"),
        cp("node_modules/@fontsource-variable/literata/LICENSE", "dist/assets/licenses/Literata-OFL.txt"),
        cp("node_modules/@fontsource-variable/source-sans-3/LICENSE", "dist/assets/licenses/Source-Sans-3-OFL.txt"),
      ]);
    },
  }],
});
