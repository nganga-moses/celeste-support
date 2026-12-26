---
title: OpenAI compatibility
description: Which parts of the OpenAI API Celeste supports, what's different, and what Celeste adds.
sidebar:
  order: 4
---

Celeste follows the OpenAI wire format, so the official OpenAI SDKs and most OpenAI-compatible tools work by changing the base URL and key.

## Supported

| Endpoint | Notes |
| --- | --- |
| `POST /v1/responses` | Including streaming, background runs, tools, structured outputs, and vision |
| `GET /v1/responses/{id}` | Retrieve a stored response |
| `DELETE /v1/responses/{id}` | Delete a stored response |
| `GET /v1/responses/{id}/input_items` | List a response's inputs |
| `POST /v1/responses/{id}/cancel` | Stop a running response |
| `POST /v1/chat/completions` | Including streaming and tools |
| `GET /v1/models` | Lists the models available where you're running |

## Not supported

- Embeddings (`/v1/embeddings`). Use [Knowledge Packs](/build/knowledge-packs/) to ground answers in your documents instead of running a vector database.
- Audio endpoints (`/v1/audio/*`).
- Legacy completions (`/v1/completions`).
- Files, assistants, batches, and fine-tuning endpoints.

## What's different

- **No usage billing.** There's no per-token charge, so there's no reason to use batch queues or tune prompts for cache hits.
- **No provider rate limits.** Throughput depends on your hardware.
- **Optional structured format.** Answers are plain text by default, as with OpenAI. Celeste can also return its own structured format, which says whether it answered, needs more information, or is pushing back. See [The Celeste turn format](/build/structured-outputs/#the-celeste-turn-format).

## What Celeste adds

| Field | What it does |
| --- | --- |
| `packs` | Ground a request in Role Packs or your own Knowledge Packs. See [Knowledge Packs](/build/knowledge-packs/). |
| `reasoning.effort: "auto"` and `"xhigh"` | Additional reasoning levels. See [Reasoning effort](/build/reasoning-effort/). |

With the Python SDK, pass Celeste-only fields through `extra_body`:

```python
client.responses.create(
    model="celeste-quartz",
    input="What's our refund policy for annual plans?",
    extra_body={"packs": ["org:acme:kb"]},
)
```
