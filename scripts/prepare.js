const { spawnSync } = require("node:child_process");
const { existsSync } = require("node:fs");
const { join } = require("node:path");

const projectRoot = join(__dirname, "..");
const gitDirectory = join(projectRoot, ".git");
const huskyBin = join(projectRoot, "node_modules", "husky", "bin.js");

if (!existsSync(gitDirectory) || !existsSync(huskyBin)) {
  console.log("Skipping Husky setup because this is not a fully installed Git checkout.");
  process.exit(0);
}

const result = spawnSync(process.execPath, [huskyBin], {
  cwd: projectRoot,
  stdio: "inherit",
});

if (result.error) {
  throw result.error;
}

if (result.status !== 0) {
  process.exit(result.status || 1);
}
