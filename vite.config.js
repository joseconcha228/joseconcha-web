import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

const PRETTY_ROUTES = {
  "/mibodaviva": "/mibodaviva/index.html",
  "/mibodaviva/crear": "/mibodaviva/crear/index.html",
  "/mibodaviva/maria-y-jose": "/mibodaviva/maria-y-jose/index.html",
  "/mibodaviva/tienda": "/mibodaviva/tienda/index.html",
  "/mibodaviva/ver": "/mibodaviva/ver/index.html",
  "/auspiciadores": "/auspiciadores/index.html",
};

const RESERVED_WEDDING_PATHS = new Set(["crear", "maria-y-jose", "tienda", "ver"]);

function prettyUrlPlugin() {
  const rewrite = (req, _res, next) => {
    const raw = req.url || "/";
    const qIndex = raw.indexOf("?");
    const path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    const search = qIndex === -1 ? "" : raw.slice(qIndex);
    const normalized = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
    const target = PRETTY_ROUTES[normalized];
    if (target) {
      req.url = target + search;
      next();
      return;
    }
    const weddingMatch = normalized.match(/^\/mibodaviva\/([^/]+)$/);
    if (weddingMatch && !RESERVED_WEDDING_PATHS.has(weddingMatch[1])) {
      req.url = "/mibodaviva/ver/index.html" + search;
    }
    next();
  };

  return {
    name: "mbv-pretty-urls",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  root: ".",
  publicDir: "public",
  plugins: [prettyUrlPlugin()],
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        mibodaviva: resolve(root, "mibodaviva/index.html"),
        crear: resolve(root, "mibodaviva/crear/index.html"),
        demo: resolve(root, "mibodaviva/maria-y-jose/index.html"),
        tienda: resolve(root, "mibodaviva/tienda/index.html"),
        ver: resolve(root, "mibodaviva/ver/index.html"),
        auspiciadores: resolve(root, "auspiciadores/index.html"),
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 4173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
