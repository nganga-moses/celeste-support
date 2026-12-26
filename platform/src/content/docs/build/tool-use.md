---
title: Tool use
description: Let Celeste call your functions, then return the results so it can finish the task.
sidebar:
  order: 4
---

Define functions Celeste is allowed to call. When it needs one, the response contains a `function_call` item instead of a final answer. Your code runs the function and sends the result back.

```python
tools = [{
    "type": "function",
    "name": "get_invoice",
    "description": "Look up an invoice by its number.",
    "parameters": {
        "type": "object",
        "properties": {"number": {"type": "string"}},
        "required": ["number"],
    },
}]

response = client.responses.create(
    model="celeste-quartz",
    input="Has invoice INV-2041 been paid?",
    tools=tools,
)

for item in response.output:
    if item.type == "function_call":
        result = get_invoice(**json.loads(item.arguments))
        response = client.responses.create(
            model="celeste-quartz",
            previous_response_id=response.id,
            input=[{
                "type": "function_call_output",
                "call_id": item.call_id,
                "output": json.dumps(result),
            }],
            tools=tools,
        )

print(response.output_text)
```

## Valid arguments, every time

Celeste checks tool-call arguments against each function's `parameters` schema as it generates them, so the arguments you receive always parse and match the schema.

## Tips

- Write descriptions for the model, not for people. Say when to use the tool and when not to.
- Celeste can request several calls in one turn. Run them in parallel and return all the outputs together.
- With no per-token charge, long agent loops with many tool calls cost only time.
