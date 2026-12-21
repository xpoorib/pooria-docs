# Language Reference

This section provides a complete reference for the POORIA programming language version 0.1.0. All information is drawn from the normative [language specification](https://github.com/xpoorib/pooria-language/blob/main/docs/language-spec.md).

## Design Identity

| Decision | Choice |
|----------|--------|
| Statement terminator | `.` (full stop) — statements read as sentences |
| Block delimiters | intro word (`then` / `do`) ... `end` |
| Assignment | `set x to 10.` — there is no `=` operator |
| Declaration | `let x be 10.` / constant `fix PI be 3.14.` |
| Comments | `#` to end of line |
| Namespacing | `Module.member` (a `.` directly before an identifier) |
| Module import | `use Math.` |
| Logic words | `and`, `or`, `not` |
| Types | named with `as`: `let n as Int be 3.` |
| Execution | compiled to custom bytecode (`.pbc`), executed by the POORIA VM |

## Reserved Keywords

```
use      type     function native   as
let      fix      be       set      to
if       then     else     while    do
for      in       from     by
return   break    continue raise
attempt  rescue   end
and      or       not
true     false    nil
```

## Sections

- **[Variables & Data Types](/reference/variables)** — declarations, types, and inference
- **[Operators & Control Flow](/reference/operators)** — all operators, if/while/for, break/continue
- **[Functions](/reference/functions)** — named functions, closures, generics, records
- **[Modules & Imports](/reference/modules)** — the module system
- **[Error Handling](/reference/errors)** — raise, attempt/rescue, Error values
- **[Memory Management](/reference/memory)** — GC, value model, lifetimes
- **[Grammar (EBNF)](/reference/grammar)** — the complete formal grammar

## Feature Status

| Feature | Status | Version |
|---------|--------|---------|
| Static types | ✅ Implemented | 0.1 |
| Generics | ✅ Implemented | 0.1 |
| Closures | ✅ Implemented | 0.1 |
| Records | ✅ Implemented | 0.1 |
| Error handling | ✅ Implemented | 0.1 |
| Module system | ✅ Implemented | 0.1 |
| GC | ✅ Implemented | 0.1 |
| `finally` blocks | ❌ Not in 0.1 | Planned |
| Nullable types (`T?`) | ❌ Not in 0.1 | Planned |
| Operator overloading | ❌ Not in 0.1 | Planned |
| Methods on records | ❌ Not in 0.1 | Planned |
| Standalone LSP | ❌ Not yet | Planned |
| Debugger | ❌ Not yet | Planned |
