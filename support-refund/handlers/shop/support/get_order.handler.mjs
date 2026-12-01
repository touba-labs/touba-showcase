import {
  ToubaHandlerError,
  defineTool,
  toubaSdkMetadata,
} from "@touba/sdk";
import { pathToFileURL } from "node:url";
import { orders } from "./orders.mjs";

const TOOL_REF = "tool:shop.support/GetOrder";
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
  }
];
const OUTPUT_TYPE = "type:shop.support/Order";

export async function run({ request }) {
  const order = orders.get(request);
  if (!order) throw new ToubaHandlerError("OrderNotFound", "unknown order");
  return order;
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
