# Introduction to POORIA

**POORIA** is a general-purpose, statically-typed programming language with its own compiler and execution engine — implemented from scratch in C11, with no foreign compiler frameworks, parser generators, or embedded runtimes.

## Why POORIA?

POORIA is designed around a few core ideas:

- **Readability through sentences.** Every statement ends with a period (`.`), and blocks open with English words (`then`, `do`) and close with `end`. There is no `=` operator anywhere in the language.
- **Honest engineering.** Nothing is claimed that isn't demonstrated. The specification is normative, features are test-covered, and the roadmap is explicit about what's not yet done.
- **Complete stack.** POORIA ships its own web framework, REST API layer, and persistent database. A web service runs with no Node, Python, or external server.
- **Verified execution.** Every bytecode file is structurally verified before it can run — operand bounds, jump targets, and stack-depth agreement.

## A Quick Taste

```pooria
# FizzBuzz, in POORIA
for i from 1 to 100 do
  if i % 15 == 0 then
    print("FizzBuzz").
  else if i % 3 == 0 then
    print("Fizz").
  else if i % 5 == 0 then
    print("Buzz").
  else
    print(to_text(i)).
  end
end
```

Notice:
- Statements end with `.`
- Blocks use `then`...`end` and `do`...`end`
- There is no `=` — values are given with `let x be 1.` and changed with `set x to 2.`
- The prelude exposes exactly eight names: `print`, `input`, `len`, `type_of`, `to_text`, `to_int`, `to_num`, `assert`

## Key Features

| Feature | Description |
|---------|-------------|
| **Static typing** | `Int`, `Num`, `Bool`, `Text`, `List[T]`, `Map[K,V]`, records, generics |
| **Dynamic escape** | `Any` type for dynamic code; values are still tagged at runtime |
| **Implicit widening** | Exactly one: `Int → Num`, applied by the compiler at every widening site |
| **Error handling** | `raise` and `attempt`...`rescue` with catchable `Error` values |
| **Closures** | First-class functions with captured cells (shared mutation) |
| **Modules** | `use Math.` for stdlib, `use "path".` for files, `use name.` for packages |
| **Memory** | Mark-and-sweep garbage collector; no manual memory management |
| **Execution** | Compiled to custom bytecode (`.pbc`), executed by the POORIA VM |

## Language Status

::: tip Pre-1.0
POORIA is at version **0.1.0** with no published releases. The language, compiler, VM, standard library, and package manager are functional and extensively tested. See the [roadmap](https://github.com/xpoorib/pooria-language/blob/main/ROADMAP.md) for what's planned.
:::

| Component | Status |
|-----------|--------|
| Compiler + VM | ✅ Functional |
| Standard Library (15 modules) | ✅ Embedded and tested |
| Package Manager | ✅ Full lifecycle |
| VS Code Extension | ✅ 89 tests |
| Standalone LSP | ❌ Not yet (see roadmap) |
| Debugger | ❌ Not yet (see roadmap) |
| Self-hosting | ❌ Staged plan in roadmap |

## Where to Go Next

- **[Installation](/guide/installation)** — build POORIA from source
- **[Quick Start](/guide/quick-start)** — write and run your first program
- **[Beginner Course](/guide/beginner-course)** — learn POORIA step by step
- **[Language Reference](/reference/)** — detailed syntax and semantics
- **[Standard Library](/stdlib/)** — all 15 modules documented
