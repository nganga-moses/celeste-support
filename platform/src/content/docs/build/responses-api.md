---
title: Responses API
description: Create responses, continue conversations, run work in the background, and control what's stored.
sidebar:
  order: 1
---

`POST /v1/responses` is the main way to call Celeste. It handles single questions, multi-turn conversations, tools, and long-running work.

## Create a response

```python
response = client.responses.create(
    model="celeste-quartz",
    instructions="You are a concise financial analyst.",
    input="Summarize the main risks in this quarter's board pack.",
)
print(response.output_text)
```

`output_text` is plain text or Markdown, the same as with OpenAI. For JSON that matches a schema, or Celeste's own structured format, see [Structured outputs](/build/structured-outputs/).

### Request fields

| Field | Type | Description |
| --- | --- | --- |
| `model` | string | A [model ID](/get-started/models/), such as `celeste-quartz` |
| `input` | string or array | Text, or an array of input items, including [images](/build/vision/) |
| `instructions` | string | System-level guidance for this response |
| `stream` | boolean | Stream output as it's generated. See [Streaming](/build/streaming/). |
| `background` | boolean | Run asynchronously and poll for the result |
| `previous_response_id` | string | Continue from an earlier response |
| `store` | boolean | Set `false` to keep nothing after the response is returned |
| `reasoning` | object | `{"effort": "auto" \| "low" \| "medium" \| "high" \| "xhigh"}`. See [Reasoning effort](/build/reasoning-effort/). |
| `tools` | array | Functions Celeste may call. See [Tool use](/build/tool-use/). |
| `text.format` | object | A JSON Schema for the output. See [Structured outputs](/build/structured-outputs/). |
| `max_output_tokens` | integer | Upper limit on generated tokens |
| `temperature` | number | Sampling temperature |
| `truncation` | string | `"auto"` drops the oldest context when a conversation outgrows the context window |
| `packs` | array | Role Packs or Knowledge Packs to ground the response. See [Knowledge Packs](/build/knowledge-packs/). |

## Continue a conversation

Pass the previous response's ID, and Celeste picks up with the full context:

```python
first = client.responses.create(model="celeste-quartz", input="Draft a launch email.")
second = client.responses.create(
    model="celeste-quartz",
    previous_response_id=first.id,
    input="Make it shorter and friendlier.",
)
```

## Run in the background

For long tasks, set `background: true`. The call returns straight away, and you poll for the result:

```python
job = client.responses.create(model="celeste-quartz", input=long_task, background=True)
result = client.responses.retrieve(job.id)
```

To stop a response that's running, call `POST /v1/responses/{id}/cancel`. Generation stops almost immediately.

## Zero data retention

Set `store: false` and nothing about the request is kept after the response is returned. Stored responses can be retrieved with `GET /v1/responses/{id}` and removed with `DELETE /v1/responses/{id}`.

On Celeste Engine, you can enforce zero retention for every request. See [Configuration](/engine/configuration/).
