// Runs Vitest. On Windows, VS Code can open the folder as "c:\..." instead of
// "C:\...", which makes Vitest fail with "failed to find the runner".
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const folder = fs.realpathSync.native(import.meta.dirname).replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const { status } = spawnSync(process.execPath, ["node_modules/vitest/vitest.mjs", ...process.argv.slice(2)], {
  cwd: folder,
  stdio: "inherit",
});
process.exit(status ?? 1);
