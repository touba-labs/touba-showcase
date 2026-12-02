<div align="center">

<img src="assets/touba-logo.svg" alt="" width="76" height="76">

<h1>Touba Showcase</h1>

<p><strong>Real use cases for governed AI agents, written in Touba and runnable on your machine.</strong></p>

[![Touba](https://img.shields.io/badge/Touba-1.5.0-2f63c6?style=flat-square&labelColor=1f2328)](https://toubalang.org/en/hub/telechargements/)
[![License](https://img.shields.io/badge/license-Apache%202.0-2f63c6?style=flat-square&labelColor=1f2328)](LICENSE)
[![Use cases welcome](https://img.shields.io/badge/use%20cases-welcome-2f63c6?style=flat-square&labelColor=1f2328)](#share-your-use-case)

<a href="README.fr.md">Français</a> &nbsp;·&nbsp;
<a href="https://toubalang.org/en/">Touba language</a> &nbsp;·&nbsp;
<a href="https://toubalang.org/en/docs/">Documentation</a> &nbsp;·&nbsp;
<a href="https://toubalang.org/en/hub/telechargements/">Downloads</a> &nbsp;·&nbsp;
<a href="https://github.com/touba-labs/touba">Source code</a> &nbsp;·&nbsp;
<a href="https://discord.gg/Td2eWZaS5Y">Discord</a>

</div>

<br>

Each project in this repository takes a concrete task in a given domain and
shows what the agent **may** do, where a **person** decides, and what the
execution **trace** keeps.

The collection grows with the community. If Touba governs an agent in your
field, [share your use case](#share-your-use-case).

## Use cases

| Use case | Domain | What Touba enforces | Video |
| --- | --- | --- | --- |
| [Support and refunds](support-refund/) | Customer support | Refunds for orders more than seven days late require approval from a support lead. The run allows three tool calls and refuses tools outside the agent’s declared capabilities. | [2 min](https://youtu.be/ijmirszLCkw) |

> [!NOTE]
> More use cases are on the way. Yours can be next.

## Quick start

Install [Touba 1.5.0](https://toubalang.org/en/hub/telechargements/) and the
tools listed in the use case README. For Support and refunds, that is Node.js
24.22.3 or a newer 24.x release. Then, from the use case directory:

```sh
cd support-refund
npm run setup   # prepare the local project
npm test        # replay every outcome in a temporary directory
```

The projects run locally with fictional data and scripted decisions. No model
account, payment or external service is involved.

<details>
<summary><b>Walk through each outcome of Support and refunds</b></summary>
<br>

```sh
node run.mjs request             # pauses for the support lead's approval
node run.mjs approve             # writes one simulated refund receipt
touba inspect .touba/trace.json  # reads the execution trace
```

| Commands | What to expect |
| --- | --- |
| `node run.mjs request`, then `node run.mjs approve` | The run pauses with `human_approval_pending`, then writes one receipt in `.touba/refunds/`. |
| `node run.mjs request`, then `node run.mjs reject` | The run reports `human_approval_rejected` and writes no receipt. |
| `node run.mjs request B-2001` | The order is ineligible: no approval, no receipt. |
| `node run.mjs budget` | The fourth read is refused with `ToolCallBudgetExceeded`. |
| `node run.mjs boundary` | The unlisted tool is refused with `AgentCapabilityNotAllowed`. |

The [project walkthrough](support-refund/README.md) explains each step and the
code behind it.

</details>

## Inside a use case

Every project follows the same layout, so you can read one and find your way
in the next.

```text
support-refund/
├── README.md               scenario, commands and expected results
├── touba.project.json      Touba project manifest
├── src/shop/support.tb     agent, tools, approval and run limits
├── handlers/               host code for each tool, with fictional data
├── provider.mjs            scripted model decisions
├── approval-host.mjs       simulated approver identity and role
├── host-decisions.json     how Touba treats each read and write
├── run.mjs                 one command per outcome
├── setup.mjs               local setup
└── demo.test.mjs           replays every outcome
```

Start with the `.tb` source: it declares what the agent may do. The handlers
show what the host application does once Touba authorizes a call.

## Share your use case

A good use case starts from a real task in your domain, such as support,
finance, health or operations. It includes something that must stay under
control, such as a human approval, a budget, a secret, a memory or a tool the
agent must not use. It shows both the path that succeeds and the action that
Touba stops.

1. **Propose.** [Open an issue](https://github.com/touba-labs/touba-showcase/issues/new)
   that describes the domain, the agent's task, the rules it must follow and what
   the trace should show. A short description is enough to start.
2. **Build.** Add a directory next to `support-refund/` that follows the same layout.
3. **Check.** Make sure the project meets every point of the list below.
4. **Submit.** Open a pull request. Maintainers review each use case before it
   joins the collection.

A use case is ready when it:

- uses fictional data only;
- contains a `touba.project.json`, its Touba sources under `src/` and handlers written in JavaScript or Python;
- runs with the current Touba release without a model account, using scripted decisions as [`provider.mjs`](support-refund/provider.mjs) does;
- documents a setup command and a test command;
- has a test that replays at least one action that Touba refuses or pauses;
- has a README in English that covers the scenario, what Touba enforces, the commands and the expected results. A French version is welcome.

> [!IMPORTANT]
> Never include real people, customer records, credentials or secrets.
> Contributions are published under this repository's license.

## Community

- **Discussion.** Join the [Touba Labs Discord](https://discord.gg/Td2eWZaS5Y), or follow
  [LinkedIn](https://www.linkedin.com/company/touba-labs/), [YouTube](https://youtube.com/@toubalabs),
  [TikTok](https://www.tiktok.com/@touba.labs/) and [X](https://x.com/toubalabs?s=11).
- **The language.** Questions about Touba itself belong in the
  [language repository](https://github.com/touba-labs/touba), which explains
  [how to contribute](https://github.com/touba-labs/touba/blob/dev/CONTRIBUTING.md).
- **Security.** Report vulnerabilities as described in the
  [Touba security policy](https://github.com/touba-labs/touba/blob/dev/SECURITY.md), never in a public issue.
- **Conduct.** Participation follows the [code of conduct](https://github.com/touba-labs/touba/blob/dev/CODE_OF_CONDUCT.md).

## License

The use cases in this repository are open-source software under the
[Apache License 2.0](LICENSE).

<br>

<div align="center">
<sub>Touba Showcase is maintained by Touba Labs &nbsp;·&nbsp; <a href="https://toubalang.org/en/">toubalang.org</a></sub>
</div>
