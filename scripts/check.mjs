#!/usr/bin/env node
/* Build + unit tests + optional Hallmark sloplint (set SLOPLINT to sloplint.mjs). */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const run = (cmd, args, env) => execFileSync(cmd, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });

run("node", ["scripts/build.mjs"]);
run("node", ["--test", "tests/site.test.mjs"]);

const sloplint = process.env.SLOPLINT;
if (sloplint) {
  run("node", [sloplint, "out/local/en/index.html", "out/local/fa/index.html", "out/local/styles", "--genre", "editorial"]);
} else {
  console.log("SLOPLINT not set; skipping Hallmark static sweep.");
}
