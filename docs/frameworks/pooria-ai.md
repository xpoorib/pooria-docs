# POORIA AI

**Repo:** [`xpoorib/pooria-ai`](https://github.com/xpoorib/pooria-ai)

POORIA AI is a small, usable AI integration library written in POORIA. It uses
the real POORIA `HTTP`, `JSON`, `Files`, `Collections`, `Strings`, and `Time`
standard modules; there are **no fabricated model results, no required paid
services, and no native inference-engine dependencies**.

> **Status:** early, pre-1.0. Chat, embeddings, structured JSON parsing,
> tool-call proposal, local text ingestion, cosine similarity and a retrieval
> helper are implemented. Streaming, cancellation and direct llama.cpp/ONNX
> Runtime bindings are **not** implemented.

## Build and Test

This repository contains POORIA library source; the compiler/runtime lives in
[`xpoorib/pooria-language`](https://github.com/xpoorib/pooria-language). Build
that toolchain, then run:

```bash
git clone https://github.com/xpoorib/pooria-ai && cd pooria-ai
make -C /path/to/pooria-language
make check POR=/path/to/pooria-language/por
make test POR=/path/to/pooria-language/por
```

`make test` runs a POORIA program against a local, explicitly fake HTTP provider
in `tests/provider_contract.py`. It does **not** contact an AI vendor and does
not present fixture output as inference.

## Quick Start

Import from a checkout (the example path is relative to `examples/`):

```pooria
use "../src/AI.pooria".
use Files.
use Conversion.

let client be AI.configure("openai", Files.env_or("POORIA_AI_MODEL", "gpt-4o-mini")).
if not Conversion.expect_bool(client["ok"]) then
  print("Provider configuration failed: " + Conversion.expect_text(client["message"])).
else
  let history as List[Any] be [
    AI.message("system", "You are a concise assistant."),
    AI.message("user", "Explain POORIA in one sentence.")
  ].
  let answer be AI.chat(client, history).
  if Conversion.expect_bool(answer["ok"]) then
    print(answer["content"]).
  else
    print("AI request failed (" + Conversion.expect_text(answer["category"]) + ")").
  end
end
```

## Capabilities

| Feature | Status |
| --- | --- |
| Chat (completions) | ✅ Implemented |
| Embeddings | ✅ Implemented |
| Structured JSON parsing | ✅ Implemented |
| Tool-call proposal | ✅ Implemented |
| Local text ingestion | ✅ Implemented |
| Cosine similarity | ✅ Implemented |
| Retrieval helper (`AI.retrieve()`) | ✅ Implemented |
| Streaming | ❌ Not implemented |
| Cancellation | ❌ Not implemented |
| Direct llama.cpp / ONNX Runtime bindings | ❌ Not implemented |

## Modules

The framework is a single module, `AI`, providing:

- `AI.configure(provider, model)` — create a configured client
- `AI.message(role, content)` — build a message
- `AI.chat(client, history)` — run a chat completion
- `AI.embed(...)` — produce embeddings
- `AI.retrieve(...)` — similarity-based retrieval

## More

- [Repository](https://github.com/xpoorib/pooria-ai) — full API reference and the provider contract tests
