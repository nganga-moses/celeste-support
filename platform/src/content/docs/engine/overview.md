---
title: Celeste Engine overview
description: Run the Celeste API on a GPU server in your own cloud, with the setup of a hosted API and the costs and privacy of self-hosting.
sidebar:
  order: 1
---

Celeste Engine runs the Celeste API on a GPU server in your own AWS, Google Cloud, or Azure account, or on your own hardware. Your application code doesn't change: point it at Engine's URL instead of the local API.

## Why Engine

- **No per-token bill.** You pay for your GPU server and a Celeste Engine license for each GPU, however much you use it.
- **Your data stays in your cloud.** Prompts, documents, and outputs never leave your account. Engine only checks its license with us.
- **No infrastructure work.** One command sets up the server, secrets, and health checks, and Engine keeps itself up to date.
- **Built for multi-customer products.** Load a Knowledge Pack per customer and keep each one's answers separate.

## How it works

1. You install the `celeste` CLI and sign in with your Harmonic Labs account.
2. `celeste deploy` creates the GPU server in your cloud account, stores the license and API key in your secret manager, and checks the server is ready.
3. Your app calls Engine with the OpenAI SDK, using an `sk-celeste-…` key.
4. Engine renews its license in the background and keeps Role Packs current. It keeps serving for up to 72 hours if it can't reach us.

:::note[Early access]
Celeste Engine is in early access. [Request access](https://www.harmoniclabs.io/early-access?product=engine) to get started.
:::

## Next steps

- [Deploy Celeste Engine](/engine/deploy/)
- [Configuration](/engine/configuration/)
- [Per-customer Knowledge Packs](/engine/knowledge-packs/)
