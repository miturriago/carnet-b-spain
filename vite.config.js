import { defineConfig } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Escribe en dist/sw.js la lista de archivos de esta build y una versión sacada de su contenido.
// Así cada despliegue renueva la caché del móvil sin tener que subir VERSION a mano.
const swAssets = () => ({
  name: "sw-assets",
  apply: "build",
  writeBundle(opts, bundle) {
    const files = Object.keys(bundle).map(f => "/" + f);
    const version = createHash("sha1").update(files.sort().join()).digest("hex").slice(0, 10);
    const sw = opts.dir + "/sw.js";
    writeFileSync(sw, readFileSync(sw, "utf8").replace('"__VERSION__"', JSON.stringify(version)).replace("[/*__ASSETS__*/]", JSON.stringify(files)));
  },
});

export default defineConfig({
  server: { port: 4178 },
  preview: { port: 4178 },
  build: { target: "es2020" },
  plugins: [swAssets()],
});
