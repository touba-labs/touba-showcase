import {
  ToubaHandlerError,
  createToolResult,
  defineTool,
  toubaSdkMetadata,
} from "@touba/sdk";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { orders } from "./orders.mjs";

const TOOL_REF = "tool:shop.support/Refund";
export const TOUBA_HANDLER_SDK = toubaSdkMetadata();
export const TOUBA_HANDLER_GENERATED_BY = {
  "tool": "touba handler stub",
  "version": "1.5.0"
};
const REQUIRED_GRANTS = [];
const REQUIRED_SECRET_HANDLES = [];
const INPUT_SIGNATURE = [
  {
    "name": "order_id",
    "type_ref": "builtin:Text"
  },
  {
    "name": "amount",
    "type_ref": "builtin:Int"
  }
];
const OUTPUT_TYPE = "builtin:Text";

export async function run({ request, context }) {
  const { order_id, amount } = request;
  const order = orders.get(order_id);
  if (!order || order.days_late <= 7 || amount !== order.amount) {
    throw new ToubaHandlerError("RefundNotEligible", "The order and amount do not meet the refund rule.");
  }
  // One local record per effect makes retries observable without issuing another refund.
  const key = context.effect.effect_id;
  const file = `.touba/refunds/${createHash("sha256").update(key).digest("hex")}.json`;
  const record = JSON.stringify({ order_id, amount, key }) + "\n";
  mkdirSync(".touba/refunds", { recursive: true });
  try {
    writeFileSync(file, record, { flag: "wx" });
  } catch (error) {
    if (error.code !== "EEXIST" || readFileSync(file, "utf8") !== record) throw error;
  }
  return createToolResult(`Refund of ${amount} recorded for ${order_id}`, {
    effectReceipt: context.createEffectReceipt({ outcome: "applied", receipt_ref: `refund:${order_id}` }),
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await defineTool({
    toolRef: TOOL_REF,
    requiredGrants: REQUIRED_GRANTS,
    requiredSecretHandles: REQUIRED_SECRET_HANDLES,
    inputSignature: INPUT_SIGNATURE,
    outputType: OUTPUT_TYPE,
    run,
  });
}
