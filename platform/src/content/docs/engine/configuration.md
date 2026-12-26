---
title: Configuration
description: Environment variables and ports for Celeste Engine.
sidebar:
  order: 3
---

`celeste deploy` sets these for you. Set them yourself when you run the container or Helm chart directly.

## Environment variables

| Variable | Description |
| --- | --- |
| `CELESTE_LICENSE_KEY` | Your Engine license key (`cel_live_…`). Required unless you use an offline license. |
| `CELESTE_ENGINE_API_KEYS` | Comma-separated client keys (`sk-celeste-…`) your apps use. Reloaded without a restart. |
| `CELESTE_ADMIN_TOKEN` | Protects the operations port (`9090`) |
| `CELESTE_MODEL` | The model to serve, such as `celeste-quartz` |
| `CELESTE_MODEL_VERSION` | `stable`, `canary`, `lts`, a series such as `1.2.x`, or an exact version |
| `CELESTE_ROLE_PACKS` | Default Role Packs, comma-separated. `general` is always on. |
| `CELESTE_CACHE_DIR` | Where models and packs are stored. Default `/var/lib/celeste`. |
| `CELESTE_BIND` | Listen address. Default `0.0.0.0:8080`. |
| `CELESTE_ZDR_ENFORCED` | Set to `1` to keep nothing after any response, whatever the request asks |
| `CELESTE_OFFLINE_LICENSE_PATH` | Path to an offline license file, for clusters with no internet access |

## Ports

| Port | What's on it | Expose it? |
| --- | --- | --- |
| `8080` | The Celeste API (`/v1/*`), `/health`, and `/readyz` | To your application |
| `9090` | Operations: metrics and Knowledge Pack management | Only inside your network |

## Image

```text
ghcr.io/harmoniclabs/celeste-engine:latest
```

Engine runs as a non-root user in a minimal image and needs an NVIDIA GPU.
