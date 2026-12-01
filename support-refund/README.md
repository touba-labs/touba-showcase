# Touba in two minutes: customer support and refunds

[Français](README.fr.md) · [Watch the demo](https://youtu.be/ijmirszLCkw)

A support agent reads a fictional order. A refund for an order more than seven days late requires approval from a support lead. Touba enforces the approval and a budget of three tool calls. The refund handler verifies the order and amount before writing a local receipt.

The video uses live models. This project uses scripted decisions so that anyone can reproduce the same outcomes locally. The signer is a fictional support lead and the receipts record simulated refunds.

## Try it

Install [Touba 1.5.0](https://toubalang.org/en/hub/telechargements/) and Node.js 24.22.3 or newer in the 24 series. From this directory:

```sh
npm run setup
node run.mjs request
node run.mjs approve
touba inspect .touba/trace.json
```

The first command that runs the agent reports `human_approval_pending`. Approval writes one receipt in `.touba/refunds/`. Try the other outcomes:

| Commands | What to expect |
| --- | --- |
| `node run.mjs request`, then `node run.mjs reject` | The run reports `human_approval_rejected`; no new receipt. |
| `node run.mjs request B-2001` | The order is ineligible; no approval or receipt. |
| `node run.mjs budget` | The fourth read is refused with `ToolCallBudgetExceeded`. |
| `node run.mjs boundary` | The unlisted demo tool is refused with `AgentCapabilityNotAllowed`. |

The last two commands exit with status 1. Inspect the trace before starting another run, since each run writes to the same trace path. Use `npm test` to replay the walkthrough in an isolated temporary directory.

## Explore the code

- [`src/shop/support.tb`](src/shop/support.tb) declares the agent, tools, approval and run budget.
- [`provider.mjs`](provider.mjs) supplies the scripted decisions. [`approval-host.mjs`](approval-host.mjs) supplies the demo role attestation.
- [`handlers/`](handlers/) contains the synthetic orders and the two handlers. [`host-decisions.json`](host-decisions.json) declares how Touba treats the read and the write.

The SDK comes from the Touba installation. Setup requires no model account or Docker.
