---
title: Chat Completions
description: Use the stateless Chat Completions endpoint for existing OpenAI integrations.
sidebar:
  order: 2
---

`POST /v1/chat/completions` is stateless: you send the whole conversation each time. Use it when you're moving an existing Chat Completions integration to Celeste. For new work, the [Responses API](/build/responses-api/) does more.

```ts
const completion = await client.chat.completions.create({
  model: "celeste-quartz",
  messages: [
    { role: "system", content: "Return concise, well-cited answers." },
    { role: "user", content: "Summarize customer feedback from Q4." },
  ],
});

console.log(completion.choices[0].message.content);
```

The message content is plain text or Markdown. For JSON output, set `response_format`. See [Structured outputs](/build/structured-outputs/).

## Supported parameters

`model`, `messages`, `stream`, `stream_options.include_usage`, `tools`, `tool_choice`, `response_format`, `reasoning_effort`, `max_tokens`, `max_completion_tokens`, `temperature`, and `packs`.

When Celeste reasons before answering, a summary of its reasoning is returned in `message.reasoning_content`.

## Streaming

With `stream: true`, you receive `chat.completion.chunk` events followed by `data: [DONE]`. On long streams, Celeste sends keep-alive comments so proxies don't close the connection. See [Streaming](/build/streaming/).
