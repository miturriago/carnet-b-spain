// Servidor local sin dependencias: sirve la app y guarda el avance en data/progreso.json
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 4178;
const FILE = path.join(__dirname, "data", "progreso.json");
const PUBLIC = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
};
const HOSTS = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);
const send = (res, code, body = "", type = "application/json") => {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
};

async function readBody(req, max = 2_000_000) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > max) throw new Error("too large");
    chunks.push(c);
  }
  return Buffer.concat(chunks).toString("utf8");
}

let writing = Promise.resolve();
const persist = (data) =>
  (writing = writing.catch(() => {}).then(async () => {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE + ".tmp", JSON.stringify(data, null, 2));
    await fs.rename(FILE + ".tmp", FILE);
  }));

http
  .createServer(async (req, res) => {
    // Solo peticiones a localhost, para que otra web no pueda leer ni escribir el avance
    if (!HOSTS.has(req.headers.host)) return send(res, 403);
    const url = req.url.split("?")[0];
    try {
      if (url === "/api/progreso" && req.method === "GET") {
        const raw = await fs.readFile(FILE, "utf8").catch((e) => {
          if (e.code === "ENOENT") return "{}";
          throw e;
        });
        return send(res, 200, raw);
      }
      if (url === "/api/progreso" && req.method === "PUT") {
        if (!(req.headers["content-type"] || "").startsWith("application/json")) return send(res, 415);
        let data;
        try {
          data = JSON.parse(await readBody(req));
        } catch {
          return send(res, 400);
        }
        if (!data || typeof data !== "object" || Array.isArray(data)) return send(res, 400);
        await persist(data);
        return send(res, 204);
      }
      if (req.method === "GET" && PUBLIC[url]) {
        const [file, type] = PUBLIC[url];
        return send(res, 200, await fs.readFile(path.join(__dirname, file)), type);
      }
      send(res, 404);
    } catch (e) {
      console.error(e.message);
      send(res, 500);
    }
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Carnet B en http://localhost:${PORT}`));
