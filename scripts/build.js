const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");

function ensureCleanDist() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });
}

function copySourceFiles() {
  const files = fs.readdirSync(SRC_DIR, { withFileTypes: true });
  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith(".js")) {
      continue;
    }
    fs.copyFileSync(path.join(SRC_DIR, file.name), path.join(DIST_DIR, file.name));
  }
}

function writeBuildInfo() {
  const now = new Date().toISOString();
  const contents = `Build completed at ${now}\n`;
  fs.writeFileSync(path.join(DIST_DIR, "BUILD_INFO.txt"), contents, "utf8");
}

function build() {
  ensureCleanDist();
  copySourceFiles();
  writeBuildInfo();
  console.log("Build completed. Files are available in dist/.");
}

build();
