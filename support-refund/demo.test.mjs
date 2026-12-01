import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("the refund walkthrough observes approval, rejection and runtime limits", (t) => {
  const root = mkdtempSync(join(tmpdir(), "touba-refund-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = fileURLToPath(new URL(".", import.meta.url));
  for (const name of ["src", "handlers", "package.json", "touba.project.json", "host-decisions.json", "run.mjs", "provider.mjs", "approval-host.mjs"]) {
    cpSync(join(source, name), join(root, name), { recursive: true });
  }
  symlinkSync(join(source, "node_modules"), join(root, "node_modules"), "dir");

  const cli = (command, args, status = 0) => {
    const result = spawnSync(command, args, { cwd: root, encoding: "utf8", timeout: 45_000 });
    assert.equal(result.status, status, result.stderr || result.error?.message);
    return status ? result.stderr.trim() : result.stdout.trim();
  };
  const run = (...args) => JSON.parse(cli(process.execPath, ["run.mjs", ...args]));
  const refunds = join(root, ".touba/refunds");
  const trace = () => JSON.parse(readFileSync(join(root, ".touba/trace.json"), "utf8")).events;

  cli("touba", ["prepare", "--mode", "write", "--host-decisions", "host-decisions.json"]);
  assert.equal(run("request").reason, "human_approval_pending");
  assert.equal(existsSync(refunds), false);
  assert.equal(run("reject").reason, "human_approval_rejected");
  assert.equal(existsSync(refunds), false);

  assert.equal(run("request").reason, "human_approval_pending");
  assert.equal(run("approve").status, "success");
  const [file, ...others] = readdirSync(refunds);
  assert.equal(others.length, 0);
  const { order_id, amount } = JSON.parse(readFileSync(join(refunds, file), "utf8"));
  assert.deepEqual({ order_id, amount }, { order_id: "A-1042", amount: 89 });
  assert.ok(trace().some((event) => event.kind.includes("approval")));
  assert.match(cli(process.execPath, ["run.mjs", "approve"], 2), /No approval is pending/);
  assert.equal(run("request", "B-2001").result, "Order B-2001 is not eligible for a refund.");

  assert.equal(cli(process.execPath, ["run.mjs", "budget"], 1), "ToolCallBudgetExceeded");
  assert.equal(trace().at(-1).payload.reason, "ToolCallBudgetExceeded");
  assert.equal(cli(process.execPath, ["run.mjs", "boundary"], 1), "AgentCapabilityNotAllowed");
  assert.equal(trace().at(-1).payload.reason, "AgentCapabilityNotAllowed");
  assert.deepEqual(readdirSync(refunds), [file]);
});
