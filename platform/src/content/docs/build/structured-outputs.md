---
title: Structured outputs
description: Make Celeste's output follow a JSON Schema, or ask for the Celeste turn format.
sidebar:
  order: 5
---

Celeste answers in plain text by default. Give it a JSON Schema and its output always matches it. The schema is enforced while the output is generated, so you never need retries or repair code.

## Set a schema

```python
response = client.responses.create(
    model="celeste-quartz",
    input="Extract the parties, start date, and renewal terms from this contract: ...",
    text={
        "format": {
            "type": "json_schema",
            "name": "contract_terms",
            "schema": {
                "type": "object",
                "properties": {
                    "parties": {"type": "array", "items": {"type": "string"}},
                    "start_date": {"type": "string"},
                    "renewal": {"type": "string"},
                },
                "required": ["parties", "start_date", "renewal"],
                "additionalProperties": False,
            },
        }
    },
)
terms = json.loads(response.output_text)
```

With Chat Completions, use `response_format` with the same `json_schema` object. For JSON without a schema, use `{"type": "json_object"}`.

## The Celeste turn format

If you're building an assistant or agent interface, you can ask Celeste for its own small format. It tells your app whether Celeste answered, needs more information, or is pushing back, so you don't have to guess from the text.

```python
response = client.responses.create(
    model="celeste-quartz",
    input="When does this contract renew? ...",
    text={"format": {"type": "celeste_turn_v1"}},
)
turn = json.loads(response.output_text)
```

With Chat Completions, set `response_format` to `{"type": "celeste_turn_v1"}`.

The output looks like this:

```json
{
  "intent": "answer",
  "response": "The contract renews automatically for 12 months unless either party gives 60 days' notice.",
  "follow_ups": ["Do you want the notice deadline added to your calendar?"],
  "citations": []
}
```

| Field | Description |
| --- | --- |
| `intent` | `answer`, `clarify` (the request is ambiguous; `follow_ups` lists questions), `pushback` (the premise looks wrong), or `abstain` (Celeste doesn't have the information) |
| `response` | The answer, as Markdown |
| `follow_ups` | Optional. Clarifying questions or suggested next steps. |
| `citations` | Optional. Where the answer came from, when it used your documents or [Knowledge Packs](/build/knowledge-packs/) |

To show the answer, render `response`.
