import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "app", "api");
const tempApiDir = path.join(root, ".cf-tmp-api");
const nextCacheDir = path.join(root, ".next");

let movedApi = false;

try {
  // Clean .next cache before static export so Turbopack font/route caches don't conflict across modes
  if (fs.existsSync(nextCacheDir)) {
    fs.rmSync(nextCacheDir, { recursive: true, force: true });
  }

  // Static export (output: "export") does not allow dynamic Route Handlers in app/api.
  // On Cloudflare Pages, /api/* is served natively by functions/api/*.ts.
  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, tempApiDir);
    movedApi = true;
  }

  const nextBin =
    process.platform === "win32"
      ? path.join(root, "node_modules", ".bin", "next.cmd")
      : path.join(root, "node_modules", ".bin", "next");

  const result = spawnSync(nextBin, ["build", "--webpack"], {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      CF_PAGES_EXPORT: "true",
    },
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  }
} finally {
  if (movedApi && fs.existsSync(tempApiDir)) {
    fs.renameSync(tempApiDir, apiDir);
  }
}
