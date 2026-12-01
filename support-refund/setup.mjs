import { execFileSync } from "node:child_process";

const { cli } = JSON.parse(execFileSync("touba", ["version", "--json"], { encoding: "utf8" }));
if (cli !== "1.5.0") {
  console.error(`Install Touba 1.5.0 from https://toubalang.org/hub/telechargements/ (found ${cli}).`);
  process.exit(1);
}
const sdk = execFileSync("touba", ["sdk", "path", "javascript"], { encoding: "utf8" }).trim();
execFileSync(process.execPath, [
  process.env.npm_execpath, "install", "--offline", "--no-save", "--package-lock=false", "--no-audit", "--no-fund", sdk,
], { stdio: "inherit" });
execFileSync("touba", ["prepare", "--mode", "write", "--host-decisions", "host-decisions.json"], { stdio: "inherit" });
