# Changelog

All notable changes to the POORIA language, compiler, VM, and standard library are documented here. POORIA is pre-1.0 with no published releases — this log tracks development milestones.

## Version 0.1.0 (Current)

### Language

- ✅ Statically-typed language with English-sentence syntax
- ✅ `Int` (64-bit), `Num` (IEEE-754), `Bool`, `Text`, `Void`, `Nil`, `Any`, `Func`, `Error`
- ✅ `List[T]` and `Map[K,V]` generic collections
- ✅ Record types with generic parameters (`type Box[T] { v as T }`)
- ✅ First-class functions and closures with cell-based capture
- ✅ `let`/`fix`/`set` binding model (no `=` operator)
- ✅ `if`/`else if`/`else`, `while`, `for...in`, `for...from...to`
- ✅ `attempt`/`rescue` error handling with `Error` type
- ✅ `raise` with text wrapping and runtime faults
- ✅ `break`, `continue`, `return` with proper handler stack cleanup
- ✅ Module system: `use Name.`, `use "path".`, `use package.`
- ✅ Exactly one implicit conversion: `Int → Num`
- ✅ No truthiness — conditions must be `Bool`
- ✅ Integer overflow checked (raises `fault`)
- ✅ Generic type and function declarations with inference

### Compiler

- ✅ Recursive-descent parser → AST
- ✅ Symbol table, scope resolver, type checker
- ✅ IR + custom bytecode ISA (~60 opcodes)
- ✅ Bytecode verifier (structure, control-flow, stack dataflow)
- ✅ `.pbc` file format with CRC32 protection
- ✅ Up to 10 syntax errors per file with resynchronization

### Virtual Machine

- ✅ Stack machine with call frames
- ✅ Cells and upvalues for closures
- ✅ Try/unwind error handling
- ✅ Stack overflow guards (16,384 values)
- ✅ Mark-and-sweep garbage collector

### Standard Library (15 Modules)

- ✅ `Math` — sqrt, trig, rounding, min/max, clamp
- ✅ `Strings` — find, replace, split, case, trim, join
- ✅ `Collections` — push, pop, sort, map_list, filter, reduce
- ✅ `IO` — line, die
- ✅ `Files` — read, write, directories, env, advisory locks
- ✅ `Time` — now, clock, elapsed, sleep, date
- ✅ `Conversion` — expect_int/num/text/bool/list/map/func
- ✅ `JSON` — parse, stringify, stringify_pretty, valid
- ✅ `Binary` — byte buffers, file I/O, encoding, CRC32
- ✅ `Encoding` — base64, hex
- ✅ `Net` — TCP listen, connect, accept, send, recv
- ✅ `HTTP` — GET, POST, PUT, DELETE client
- ✅ `Web` — HTTP server with routing, middleware, static files
- ✅ `API` — JSON REST envelopes, validation, error mapping
- ✅ `DB` — persistent key-value database with WAL and transactions

### Tools

- ✅ `por` CLI: run, build, check, dis, test, fmt, lint, doc, clean, repl
- ✅ Package manager: init, install, remove, update, list, search, info, verify, publish, validate
- ✅ VS Code extension with 89 tests
- ✅ REPL with persistent declarations

### Testing

- 659+ language unit tests
- 149+ package unit tests
- 112+ integration tests
- 69+ package manager E2E tests
- 21+ example programs
- 124+ spec conformance tests
- 8-target fuzz smoke tests

### Platforms

- ✅ Linux (Ubuntu) — CI tested
- ✅ Windows (MSYS2 UCRT64/MinGW-w64) — CI tested

### Not in 0.1

- ❌ `finally` blocks
- ❌ Nullable types (`T?`)
- ❌ Generic constraints/traits
- ❌ Explicit call-site type arguments
- ❌ Operator overloading
- ❌ Methods on records
- ❌ Import renaming
- ❌ Standalone LSP (`por lsp`)
- ❌ Debugger
- ❌ Self-hosting
- ❌ Async runtime (staged foundation documented)
- ❌ TLS in Web server
- ❌ WebSockets, HTTP/2
- ❌ MSVC support

## Version History

For the complete change log with test evidence, see [CHANGELOG.md](https://github.com/xpoorib/pooria-language/blob/main/CHANGELOG.md) in the language repository.

## Releases

| Release | Contents |
|---------|----------|
| [`packages-0.1.0`](https://github.com/xpoorib/pooria-language/releases/tag/packages-0.1.0) | Installable `framework`, `pooriadb`, `ecosystem` packages |
