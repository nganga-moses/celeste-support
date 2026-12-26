---
title: Health and monitoring
description: Liveness and readiness checks, Prometheus metrics, and how to see what version is running.
sidebar:
  order: 4
---

| Endpoint | Port | Auth | Use for |
| --- | --- | --- | --- |
| `GET /health` | 8080 | None | Liveness. Returns `{"status":"ok"}` while the process is up. |
| `GET /readyz` | 8080 | None | Readiness. Healthy only when the model is loaded, the license is valid, and the server isn't draining. |
| `GET /metrics` | 9090 | Admin token | Prometheus metrics |

Point your load balancer's health check at `/readyz` so traffic only reaches servers that can answer.

## What version is running?

- `celeste status` lists each running server and its model version.
- `GET /readyz` and `GET /v1/models` include `celeste_version` for the running model.
- The `celeste_engine_build_info` metric is labeled with the version, so you can graph rollouts.

## What Engine sends to Harmonic Labs

Only what's needed to renew its license and check for updates: the Engine version, the model, the GPU class, and uptime. Never prompts, outputs, request counts, or the names of your Knowledge Packs.
