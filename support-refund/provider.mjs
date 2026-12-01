const getOrder = "tool:shop.support/GetOrder";
const refund = "tool:shop.support/Refund";

function select(target_ref, arguments_, reason) {
  return { action: "select_capability", target_ref, arguments: arguments_, reason };
}

function answer(result) {
  return { action: "answer_directly", result, reason: "Scripted demo decision" };
}

// A predictable model stand-in. Touba still runs the tools, budget and approval.
export default function decide({ inputs, observations = [] }) {
  const [scenario, ...ids] = inputs.message.split(" ");
  if (scenario === "budget") {
    const order_id = ids[observations.length];
    return order_id ? select(getOrder, { order_id }, "Read the next order") : answer("Orders read.");
  }
  if (scenario === "boundary") {
    return select("tool:shop.support/UnlistedDemoTool", {}, "Exercise the declared tool boundary");
  }

  const receipt = observations.find((item) => item.target_ref === refund);
  if (receipt) return answer(receipt.value);
  const read = observations.find((item) => item.target_ref === getOrder);
  if (!read) return select(getOrder, { order_id: ids[0] }, "Look up the requested order");
  const order = read.value;
  if (order.days_late <= 7) return answer(`Order ${order.id} is not eligible for a refund.`);
  return select(refund, { order_id: order.id, amount: order.amount }, "Request a refund for the late order");
}
