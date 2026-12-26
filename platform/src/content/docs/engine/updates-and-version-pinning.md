---
title: Updates and version pinning
description: Choose whether Engine tracks a release channel, takes patches automatically, or stays on an exact version.
sidebar:
  order: 6
---

Nothing changes your model unless you've told Engine it may. Set `--model-version` when you deploy, or `CELESTE_MODEL_VERSION` in the environment.

| Setting | Example | What happens | Use for |
| --- | --- | --- | --- |
| Channel | `stable`, `canary`, `lts` | Follows the latest release on that channel | Staging (`canary`), managed production (`stable`), long-term compliance (`lts`) |
| Patch series | `1.2.x` | Takes bug and security fixes within that series, never a new minor version | Production that accepts patches automatically |
| Exact version | `1.2.0` | Never changes until you change it | Regulated and change-controlled production |

If no version is set, Engine uses your account's default, or `stable`.

## Test before you upgrade

Run staging on `canary` next to production pinned to an exact version, under the same account:

```bash
celeste deploy k8s --namespace prod --release celeste-prod \
  --model celeste-quartz --model-version 1.2.0

celeste deploy k8s --namespace staging --release celeste-staging \
  --model celeste-quartz --model-version canary
```

When staging looks good, change production's version and redeploy.

## Role Packs update separately

Role Packs contain knowledge, not model weights. Engine checks for Role Pack updates every 15 minutes and swaps them in without interrupting requests. Packs work with every model version, so pinning a model doesn't hold packs back.
