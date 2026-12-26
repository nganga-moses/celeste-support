---
title: Errors
description: The error format Celeste returns, and what each common error means.
sidebar:
  order: 2
---

Errors use the same shape as OpenAI's, so your SDK raises them as usual.

```json
{
  "error": {
    "message": "The model celeste-onyx is not available on this server.",
    "type": "invalid_request_error",
    "code": "model_not_found"
  }
}
```

## Common errors

| Status | `type` / `code` | What it means | What to do |
| --- | --- | --- | --- |
| `400` | `invalid_request_error` | The request is malformed or uses an unsupported value | Check the `message` for the field at fault |
| `401` | `authentication_error` | The key is missing or wrong | Check the key is in `CELESTE_ENGINE_API_KEYS`. See [Authentication](/get-started/authentication/). |
| `404` | `model_not_found` | That model isn't available where you're calling | Call `GET /v1/models` to see what's available |
| `404` | `invalid_request_error` | No stored response has that ID | It may have been deleted, or sent with `store: false` |
| `500` | `inference_error` | Generation failed | Retry. If it keeps happening, check the server logs. |
| `500` | `state_store_error` | A stored response couldn't be saved or read | Retry, or send the request with `store: false` |

## Readiness codes (Celeste Engine)

When `GET /readyz` returns `503`, its `code` says why the server isn't taking traffic.

| `code` | What it means |
| --- | --- |
| `draining` | The server is shutting down and finishing in-flight requests |
| `lease_expired` | The license has expired and the server can't renew it. See [Licensing](/engine/licensing-and-offline/). |
| `backend_not_ready` | The model is still loading |

If you pin a version that doesn't exist, `celeste deploy` stops with `model_version_not_found` before anything is created.

## Rate limits

There are no provider rate limits or quotas. If requests queue up, you've reached what your hardware can serve. Add GPUs or servers to serve more.
