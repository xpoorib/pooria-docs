# Frequently Asked Questions

## General

### What is POORIA?

POORIA is a general-purpose, statically-typed programming language with its own compiler and execution engine — implemented from scratch in C11, with no foreign compiler frameworks, parser generators, or embedded runtimes.

### Why does POORIA use periods instead of semicolons?

POORIA's design reads statements as English sentences. Sentences end with periods. This is a deliberate design choice that makes code read naturally:

```pooria
let x be 42.
print(to_text(x)).
```

### Why is there no `=` operator?

POORIA distinguishes between **declaration** and **assignment** explicitly:

```pooria
let x be 1.       # declaration (new binding)
set x to 2.       # assignment (existing binding)
```

This eliminates the ambiguity of `=` in other languages (declaration vs. comparison vs. assignment).

### Is POORIA production-ready?

POORIA is at version **0.1.0** (pre-1.0) with no published releases. The compiler, VM, standard library, and package manager are functional and extensively tested (659+ unit tests, 112+ integration tests, 69+ package E2E tests). However, it is **experimental and pre-1.0 — not production-certified**.

### What platforms does POORIA support?

| Platform | Status |
|----------|--------|
| Linux (Ubuntu) | ✅ Supported and tested in CI |
| Windows (MSYS2/MinGW-w64) | ✅ Supported and tested in CI |
| macOS | ⚠️ Expected to work, untested |
| MSVC | ❌ Not supported |

## Syntax

### Why does `5.` sometimes mean the number 5 and sometimes member access?

The lexer uses the character after `.` to decide:
- `.` followed by a letter/underscore → member access (`p.x`)
- `.` followed by a digit after a number → float (`5.5`)
- otherwise → statement terminator (`set x to 5.`)

### How do I declare a constant?

Use `fix` instead of `let`:

```pooria
fix PI be 3.14159.
```

Assigning to a `fix` binding is a compile error.

### Can I use `if` without `else`?

Yes:

```pooria
if x > 0 then
  print("positive").
end
```

### How do I concatenate strings?

Use the `+` operator:

```pooria
let greeting be "Hello, " + name + "!".
```

## Types

### What's the difference between `Int` and `Num`?

- `Int` — 64-bit signed integer (exact arithmetic, overflow-checked)
- `Num` — IEEE-754 binary64 float (64-bit floating point)

The only implicit conversion is `Int → Num`:

```pooria
let n as Num be 42.    # 42 (Int) → 42.0 (Num)
```

### What is `Any`?

`Any` is the top type — it accepts any value. Use it when you need dynamic typing:

```pooria
let data as Any be JSON.parse("{\"a\": 1}").
```

To convert `Any` back to a concrete type, use the `Conversion` module:

```pooria
use Conversion.
let num be Conversion.expect_int(data).
```

### Are lists and maps mutable?

Yes. Both `List` and `Map[Any, Any]` are mutable reference types:

```pooria
let items be [1, 2, 3].
Collections.push(items, 4).    # items is now [1, 2, 3, 4]
```

Generic collections are **invariant**: `List[Int]` is not assignable to `List[Num]`.

### How does truthiness work?

It doesn't. Conditions of `if`/`while` must be exactly `Bool`:

```pooria
# WRONG
if 1 then ... end

# CORRECT
if 1 != 0 then ... end
```

## Modules

### How do I import the standard library?

```pooria
use Math.
use Strings.
use JSON.
```

### How do I import my own files?

```pooria
use "helpers".           # imports helpers.por
use "./utils/format".    # relative path
```

### Can modules have cyclic imports?

No. Cyclic imports are a compile error.

## Error Handling

### How do I catch errors?

```pooria
attempt
  risky_operation().
rescue e as Error
  print("Caught: " + e.message).
end
```

### What kinds of errors are there?

| Kind | Source |
|------|--------|
| `error` | User `raise` |
| `fault` | Runtime faults (division by zero, index OOB) |
| `io` | Filesystem errors |
| `json` | JSON parsing |
| `net` | Network errors |
| `http` | HTTP errors |
| `assertion` | `assert()` failures |

### Is there a `finally` block?

No. `finally` is not in 0.1. It's planned for a future version.

## Package Manager

### How do I create a new project?

```bash
por init my-app
cd my-app
```

### How do I add a dependency?

```bash
por install package-name --registry URL
```

### Is package installation safe?

Yes:
- Every artifact is verified with SHA-256
- Archives are extracted with traversal/symlink/bomb protections
- No package code or hooks run during install
- Tokens are never printed or placed on command lines

## Web & Networking

### Does POORIA support HTTPS?

For the HTTP **client** — yes, via system `curl`.

For the Web **server** — no TLS in 0.1. Terminate TLS at a reverse proxy (nginx, Caddy).

### Can POORIA handle concurrent requests?

The Web server handles one request at a time per process. It's a correctness-first framework for tools and services, not a high-concurrency server. Async runtime support is a staged plan in the roadmap.

## Contributing

### How can I contribute?

See the [Contributing Guide](/community/contributing). Key rules:
- No fake features — only ship what's demonstrated
- No weakened tests
- Every claim must have test evidence
