# Touba Showcase

[Français](README.fr.md) · [Touba language](https://toubalang.org/en/) · [Source code](https://github.com/touba-labs/touba)

[Support and refunds](support-refund/) is the runnable project from the [two-minute Touba demo](https://youtu.be/ijmirszLCkw). A support agent reads a fictional order, asks a support lead to approve a refund, and records the simulated outcome in a local execution trace.

Install Touba 1.5.0 and Node.js 24.22.3 or a newer 24.x release. From `support-refund/`, run:

```sh
npm run setup
npm test
```

The [project walkthrough](support-refund/README.md) shows how to run approval and rejection yourself and inspect the trace. The demo runs locally with scripted decisions and fictional data.

Licensed under [Apache 2.0](LICENSE).
