---
title: Per-customer Knowledge Packs
description: Build a Knowledge Pack for each of your customers, load it into Engine, and keep every customer's answers separate.
sidebar:
  order: 7
---

If your product serves many customers, give each one a Knowledge Pack built from their own documents. Each request names the packs it may use, so one customer's material never appears in another's answers.

## Build a pack

```bash
celeste pack build ./acme-docs --namespace org:acme:kb -o acme.kpack
celeste pack verify acme.kpack
```

`celeste pack build` reads Markdown, OpenAPI specs, SQL schemas, and docstrings from Python, TypeScript, and Rust code.

## Load it into Engine

```bash
celeste engine push acme.kpack
```

The pack is live in under a second, with no restart and no dropped requests.

## Use it

```python
client.responses.create(
    model="celeste-quartz",
    input="How do I reset a user's two-factor authentication?",
    extra_body={"packs": ["org:acme:kb"]},
)
```

Choose a namespace per customer, such as `org:<customer>:kb`, and set `packs` from your own customer lookup on every request.

See [Knowledge Packs](/build/knowledge-packs/) for Role Pack IDs and citations.
