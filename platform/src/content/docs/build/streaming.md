---
title: Streaming
description: Stream Celeste's output as it's generated with server-sent events.
sidebar:
  order: 3
---

Set `stream: true` to receive output as it's generated. Celeste uses server-sent events in the same shape as OpenAI's, so your SDK's streaming helpers work unchanged.

```python
stream = client.responses.create(
    model="celeste-quartz",
    input="Explain how a heat pump works.",
    stream=True,
)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
```

With Chat Completions:

```python
stream = client.chat.completions.create(
    model="celeste-quartz",
    messages=[{"role": "user", "content": "Explain how a heat pump works."}],
    stream=True,
)
for chunk in stream:
    print(chunk.choices[0].delta.content or "", end="", flush=True)
```

## Responses events

| Event | When |
| --- | --- |
| `response.created` | The response has started |
| `response.output_text.delta` | A new piece of text is ready |
| `response.completed` | The response is finished. Includes the full response object. |

The stream ends with `data: [DONE]`.

## Chat Completions events

Chat Completions streams `chat.completion.chunk` objects, then `data: [DONE]`.

## Stopping a stream

Close the connection, or call `POST /v1/responses/{id}/cancel`. Celeste stops generating almost immediately and frees the hardware for the next request.
