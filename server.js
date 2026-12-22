// Servidor local sin dependencias para probar la app. El progreso se guarda en Firebase (ver firebase.js).
// Firebase Auth acepta "localhost" por defecto, así que el login con Google funciona aquí.
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 4178;
const JS = "text/javascript; charset=utf-8";
const PUBLIC = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", JS],
  "/firebase.js": ["firebase.js", JS],
  "/firebase-config.js": ["firebase-config.js", JS],
  "/icon.svg": ["icon.svg", "image/svg+xml"],
  "/icons/apple-touch-icon.png": ["icons/apple-touch-icon.png", "image/png"],
  "/icons/icon-192.png": ["icons/icon-192.png", "image/png"],
  "/icons/icon-512.png": ["icons/icon-512.png", "image/png"],
  "/icons/maskable-512.png": ["icons/maskable-512.png", "image/png"],
  "/manifest.webmanifest": ["manifest.webmanifest", "application/manifest+json"],
  "/sw.js": ["sw.js", JS],
  "/og.png": ["og.png", "image/png"],
};

http
  .createServer(async (req, res) => {
    const url = req.url.split("?")[0];
    const hit = req.method === "GET" && PUBLIC[url];
    if (!hit) {
      res.writeHead(404);
      return res.end();
    }
    try {
      const [file, type] = hit;
      const body = await fs.readFile(path.join(__dirname, file));
      res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
      res.end(body);
    } catch (e) {
      console.error(e.message);
      res.writeHead(500);
      res.end();
    }
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Carnet B en http://localhost:${PORT}`));
