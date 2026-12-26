---
title: Reasoning effort
description: Control how much Celeste thinks before it answers.
sidebar:
  order: 6
---

Celeste can reason before it answers. More reasoning helps with hard problems such as multi-step maths, tricky code, and careful document review. It takes more time, but with no per-token charge it never costs more money.

| Effort | Use for |
| --- | --- |
| `auto` | Let Celeste decide based on the request. A good default. |
| `low` | Quick lookups, formatting, and classification |
| `medium` | Everyday analysis and writing |
| `high` | Hard reasoning, debugging, and long documents |
| `xhigh` | The hardest problems, when time matters less than getting it right |

```python
client.responses.create(
    model="celeste-quartz",
    reasoning={"effort": "high"},
    input="Find the bug in this function and explain why it happens: ...",
)
```

With Chat Completions, use `reasoning_effort: "high"`.

A short summary of the reasoning is returned with the response: as a `reasoning` item in `output` on the Responses API, and as `message.reasoning_content` on Chat Completions.
