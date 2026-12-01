// Demo approval adapter: a real app plugs in its identity provider here.
export const initiatorRef = "support-agent";
export function attestHumanApproval({ request, decision }) {
  return { request_id: request.request_id, run_id: request.run_id, decision,
    subject_ref: "maya.lead", roles: ["support-lead"] };
}
