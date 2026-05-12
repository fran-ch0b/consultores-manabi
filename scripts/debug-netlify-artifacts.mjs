/**
 * Evidencia de despliegue (hipótesis H1–H3): qué carpetas existen tras el build.
 * Escribe una línea NDJSON en debug-3fb847.log (no registrar secretos).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const logFile = path.join(root, "debug-3fb847.log");

function exists(p) {
  try {
    fs.accessSync(p);
    return true;
  } catch {
    return false;
  }
}

const data = {
  sessionId: "3fb847",
  runId: process.env.DEBUG_RUN_ID || "build-post",
  hypothesisId: "H1-H3",
  location: "scripts/debug-netlify-artifacts.mjs",
  message: "artefactos post-build para Netlify",
  timestamp: Date.now(),
  data: {
    cwd: root,
    hasDotNext: exists(path.join(root, ".next")),
    hasOut: exists(path.join(root, "out")),
    hasPublic: exists(path.join(root, "public")),
    nextStandalone: exists(path.join(root, ".next", "standalone")),
  },
};

fs.appendFileSync(logFile, JSON.stringify(data) + "\n", "utf8");
