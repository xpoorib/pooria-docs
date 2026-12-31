# POORIA AI Integration

<span class="badge badge-experimental">Experimental</span>

::: info Integration Guide
This guide covers how to integrate POORIA with AI-powered development tools and workflows.
:::

## Overview

POORIA's design principles — clear English-sentence syntax, comprehensive standard library, and strict error reporting — make it well-suited for AI-assisted development:

- **Predictable syntax** — sentence-based structure with `.` terminators is easy for language models to generate correctly
- **Strong type system** — static types catch errors before runtime, reducing AI-generated code failures
- **Rich error messages** — detailed diagnostics with file/line/col help AI tools self-correct
- **Standard library** — 15 built-in modules reduce the need for external dependencies

## AI-Assisted Development

### Code Generation

POORIA's consistent syntax makes it a good target for code generation:

```pooria
# AI-generated: REST API endpoint
use Web.
use API.
use JSON.

function handle_create_user(req as Map[Any, Any]) as Map[Any, Any]
  let body be API.body_object(req).
  let missing be API.missing_fields(body, ["name", "email"]).
  if len(missing) > 0 then
    return API.bad_request("Missing: " + JSON.stringify(missing)).
  end
  return API.created(body).
end
```

### Code Review

POORIA's strict type system provides natural guardrails for AI-generated code:

- Type mismatches are caught at compile time
- Missing `use` statements are reported
- Undeclared variables cause compile errors
- Integer overflow is detected and reported

### Testing with AI

Use `por test` to verify AI-generated test files:

```pooria
# tests/math_test.por
use Math.

assert(Math.sqrt(4.0) == 2.0, "sqrt(4) should be 2").
assert(Math.abs(-5.0) == 5.0, "abs(-5) should be 5").
assert(Math.floor(3.7) == 3, "floor(3.7) should be 3").
print("all math tests passed").
```

## VS Code + AI

The [POORIA VS Code extension](/tools/vscode) integrates with AI coding assistants:

- Syntax highlighting helps AI tools understand POORIA code structure
- Diagnostics provide feedback on AI-generated code
- Completion supports AI-assisted editing
- Hover information provides type context

## Prompt Guidelines

When using AI tools to generate POORIA code, include these guidelines in your prompts:

1. **Every statement ends with `.`** (period)
2. **No `=` operator** — use `let x be value.` and `set x to value.`
3. **Blocks use `then`/`do`...`end`**, not braces
4. **Types follow `as`** — `let x as Int be 42.`
5. **Modules require `use`** — `use Math.` before `Math.sqrt()`
6. **The prelude** has: `print`, `input`, `len`, `type_of`, `to_text`, `to_int`, `to_num`
7. **No implicit conversions** except `Int → Num`
8. **No truthiness** — conditions must be `Bool`

## Future Directions

As POORIA's tooling matures, planned features will further enhance AI integration:

- **Standalone LSP** — better editor support across all IDEs
- **`por doc`** — auto-generated API documentation for AI context
- **Interactive debugger** — step-through execution for debugging AI-generated code
