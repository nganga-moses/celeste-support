---
title: Knowledge Packs
description: Ground Celeste's answers in Role Packs or your own documents with the packs field.
sidebar:
  order: 8
---

A Knowledge Pack is a signed bundle of reference material and step-by-step procedures that Celeste can draw on. Use packs to answer from a customer's own documents without running a vector database or a retrieval pipeline.

There are two kinds:

- **Role Packs** from Harmonic Labs, covering a field such as finance, law, or software.
- **Your own Knowledge Packs**, built from your documents.

## Choose packs per request

Add `packs` to a request. Celeste only uses the packs you name, along with `general`, which is always on.

```python
client.responses.create(
    model="celeste-quartz",
    input="Walk me through a three-statement model for a SaaS company.",
    extra_body={"packs": ["finance_and_quant"]},
)
```

## Role Pack IDs

| ID | Role Pack |
| --- | --- |
| `general` | General *(always on)* |
| `product_and_growth` | Product, Strategy & Growth |
| `operations_and_people` | Operations & People |
| `finance_and_quant` | Finance, Accounting & Quant |
| `legal_and_compliance` | Legal, Policy & Compliance |
| `software_and_data` | Software, Systems & Data |
| `security_and_risk` | Security & Risk |
| `design_and_ux` | Design, UX & Creative |
| `science_and_research` | Science & Academic Research |
| `medicine_and_life_sciences` | Medicine & Life Sciences |

## Your own packs

Your packs are named with a namespace, such as `org:acme:kb`. Requests only see the packs they name, so one customer's pack never shows up in another customer's answers.

- On your own computer, build packs in Kaos or Tyko from **Settings → Knowledge Packs**.
- On Celeste Engine, build packs with the CLI and load them while the server is running. See [Per-customer Knowledge Packs](/engine/knowledge-packs/).

When an answer uses a pack, the sources are attached as `annotations` on the output, and the answer text stays clean. With the Responses API, they're in `output[i].content[0].annotations`. With Chat Completions, they're in `choices[0].message.annotations`.
