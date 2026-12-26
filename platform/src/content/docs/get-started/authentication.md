---
title: Authentication
description: How to authenticate requests to the Celeste API on Celeste Engine.
sidebar:
  order: 2
---

Every request to `/v1/*` needs an `Authorization: Bearer` header with a client key, in the format `sk-celeste-…`. `GET /health` never needs a key.

## Client keys

Engine accepts one or more client keys, set with `CELESTE_ENGINE_API_KEYS` as a comma-separated list. Give each application its own key so you can rotate one without touching the others. Engine reloads keys without a restart. See [Configuration](/engine/configuration/).

```bash
export CELESTE_BASE_URL="https://celeste.internal.example.com/v1"
export CELESTE_API_KEY="sk-celeste-..."
```

## Rotate a key

1. Add the new key to `CELESTE_ENGINE_API_KEYS`, alongside the old one.
2. Move your application to the new key.
3. Remove the old key from the list.

## Keep keys out of source control

- Load keys from environment variables or your secret manager.
- Never ship a client key in a browser or mobile app. Call Engine from your backend.
- Anyone who can reach your Engine server and has a key can use it. Keep the server inside your network, or behind your own gateway.
