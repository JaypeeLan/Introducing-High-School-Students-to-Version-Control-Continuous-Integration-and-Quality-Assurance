const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const ROOT = process.cwd();
const TARGET_DIRS = ["src", "tests", "scripts"];
const MAX_LINE_LENGTH = 100;

function collectJsFiles(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(collectJsFiles(fullPath));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith(".js")) {
      files.push(fullPath);
    }
  }

  return files;
}

function lintFile(filePath) {
  const issues = [];
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split("\n");

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const lineNumber = index + 1;

    if (/\t/.test(line)) {
      issues.push(`${filePath}:${lineNumber} contains a tab character`);
    }

    if (/\s+$/.test(line)) {
      issues.push(`${filePath}:${lineNumber} contains trailing whitespace`);
    }

    if (line.length > MAX_LINE_LENGTH) {
      issues.push(
        `${filePath}:${lineNumber} exceeds ${MAX_LINE_LENGTH} characters (${line.length})`
      );
    }
  }

  const syntaxCheck = spawnSync(process.execPath, ["--check", filePath], {
    encoding: "utf8"
  });
  if (syntaxCheck.status !== 0) {
    const message = (syntaxCheck.stderr || syntaxCheck.stdout || "Syntax error").trim();
    issues.push(`${filePath}: syntax check failed -> ${message}`);
  }

  return issues;
}

let allFiles = [];
for (const targetDir of TARGET_DIRS) {
  allFiles = allFiles.concat(collectJsFiles(path.join(ROOT, targetDir)));
}

let allIssues = [];
for (const filePath of allFiles) {
  allIssues = allIssues.concat(lintFile(filePath));
}

if (allIssues.length > 0) {
  console.error("Lint failed with the following issues:");
  for (const issue of allIssues) {
    console.error(`- ${issue}`);
  }
  process.exit(1);
}

console.log(`Lint passed for ${allFiles.length} files.`);
