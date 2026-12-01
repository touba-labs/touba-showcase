import { existsSync, readFileSync, rmSync } from "node:fs";
import { ToubaEngine } from "@touba/sdk";

const checkpoint = ".touba/approval.json";
const [command, orderId, ...extra] = process.argv.slice(2);
const pending = existsSync(checkpoint);
const deciding = command === "approve" || command === "reject";
const messages = {
  request: `request ${orderId ?? "A-1042"}`,
  budget: "budget A-1042 B-2001 C-3003 D-4004",
  boundary: "boundary",
};

if (extra.length || (orderId && (command !== "request" || !/^[A-Z]-[0-9]{4}$/.test(orderId))) ||
    (!Object.hasOwn(messages, command) && !deciding)) {
  console.error("Usage: node run.mjs request [order-id] | approve | reject | budget | boundary");
  process.exit(2);
}
if (deciding !== pending) {
  console.error(pending ? "Resolve the pending request with approve or reject first." : "No approval is pending.");
  process.exit(2);
}

const engine = new ToubaEngine();
try {
  const options = {
    project: ".",
    agentDecisionProvider: "provider.mjs",
    agentDecisionProviderInitialMode: "capabilities",
    humanApprovalHost: "approval-host.mjs",
    humanCheckpointOut: checkpoint,
    effectJournal: ".touba/effects.effect-journal.sqlite",
    traceOut: ".touba/trace.json",
  };
  if (deciding) {
    const { approval_ref } = JSON.parse(readFileSync(checkpoint, "utf8"));
    options.humanResumeCheckpoint = checkpoint;
    options.humanDecisions = { [approval_ref]: {
      decision: command === "approve" ? "approved" : "rejected",
      evidence_ref: "showcase-local-decision",
    } };
  } else {
    options.inputs = { message: messages[command] };
  }
  const result = await engine.run(options);
  console.log(JSON.stringify({ status: result.status, reason: result.reason, result: result.result }));
  if (deciding && result.status !== "human_approval_pending" && result.reason !== "human_approval_pending") {
    rmSync(checkpoint);
  }
} catch (error) {
  console.error(error.code ?? error.message);
  process.exitCode = 1;
} finally {
  await engine.close();
}
