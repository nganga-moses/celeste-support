---
title: Vision
description: Send documents, charts, tables, and screenshots to Celeste alongside text.
sidebar:
  order: 7
---

Celeste Quartz, Cobalt, and Onyx can read images. Use them for scanned documents, charts, tables, diagrams, and UI screenshots.

```python
import base64

image = base64.b64encode(open("q4-revenue.png", "rb").read()).decode()

response = client.responses.create(
    model="celeste-quartz",
    input=[{
        "role": "user",
        "content": [
            {"type": "input_text", "text": "What's the trend in this chart?"},
            {"type": "input_image", "image_url": f"data:image/png;base64,{image}"},
        ],
    }],
)
```

Images are processed where Celeste runs, the same as text. Send them as base64 data URLs, because Celeste deployments often can't reach the internet to fetch images by URL.

Every Celeste model accepts images.
