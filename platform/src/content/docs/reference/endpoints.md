---
title: Endpoints
description: Every Celeste API endpoint on Celeste Engine.
sidebar:
  order: 1
---

## Base URL

`https://<your-engine-host>/v1`

All `/v1/*` endpoints need `Authorization: Bearer <key>`. See [Authentication](/get-started/authentication/).

## Celeste API

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/v1/responses` | [Create a response](/build/responses-api/) |
| `GET` | `/v1/responses/{id}` | Retrieve a stored response |
| `DELETE` | `/v1/responses/{id}` | Delete a stored response |
| `GET` | `/v1/responses/{id}/input_items` | List the input items of a response |
| `POST` | `/v1/responses/{id}/cancel` | Cancel a running or background response |
| `POST` | `/v1/chat/completions` | [Create a chat completion](/build/chat-completions/) |
| `GET` | `/v1/models` | List available models |

## Health

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Liveness. No key needed. |
| `GET` | `/readyz` | Readiness and running version. No key needed. |

## Celeste Engine operations port

Served on port `9090` and protected by `CELESTE_ADMIN_TOKEN`. Keep it inside your network.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/metrics` | Prometheus metrics |
| `GET` | `/admin/v1/packs` | List loaded Knowledge Packs |
| `POST` | `/admin/v1/packs/mount` | Load a Knowledge Pack. `celeste engine push` calls this for you. |
| `DELETE` | `/admin/v1/packs/{namespace}` | Unload a Knowledge Pack |
