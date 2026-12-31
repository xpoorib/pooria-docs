# Modules & Imports

## Importing Modules

```pooria
use_stmt := "use" ( IDENT | STRING ) "."
```

Three forms of import:

### Standard Library

```pooria
use Math.
use Strings.
use Collections.
use JSON.
use Web.
```

Imports a built-in module embedded at compile time. Members are accessed with qualified names:

```pooria
use Math.
print(to_text(Math.sqrt(16.0))).    # 4
```

### Local Files

```pooria
use "helpers".
use "./utils/math_helpers".
```

Imports a file relative to the importing file. The `.por` extension is appended when missing. Quoted imports from inside an installed package may not escape that package's directory.

### Packages

```pooria
use framework.
use hello.
```

Resolves to a package installed by `por install`. The version is pinned by `pooria.lock`. Members are accessed as `name.member`:

```pooria
use hello.
print(hello.greet("world")).
```

## Module Rules

1. **Imports are resolved at compile time.** Cyclic imports are an error.
2. **A module's top level runs exactly once**, before the importing program's top level continues (dependency order).
3. **All top-level declarations are exported** — `let`, `fix`, `function`, `type`, `native` at the top level of a module are reachable as `Name.member`.
4. **You must `use` before referring** — a name from an imported module is unresolved without the import.
5. **Package code cannot escape** — quoted relative imports from inside an installed package that resolve outside the package directory are a compile error.

## Module Execution Order

When a program starts:

1. The compiler resolves all `use` statements.
2. Dependencies are compiled and their top-level items executed in **dependency order**.
3. The main module's top-level items execute.

```pooria
# main.por
use Math.               # Math's top level runs first
use "helpers".          # helpers.por runs next
# Now main.por's top level runs
print("main started").
```

## The 15 Standard Library Modules

| Module | Import | Purpose |
|--------|--------|---------|
| `Math` | `use Math.` | Numeric functions |
| `Strings` | `use Strings.` | Text manipulation |
| `Collections` | `use Collections.` | List/Map[Any, Any] operations |
| `IO` | `use IO.` | Console I/O |
| `Files` | `use Files.` | Filesystem operations |
| `Time` | `use Time.` | Clocks and dates |
| `Conversion` | `use Conversion.` | `Any` → concrete type |
| `JSON` | `use JSON.` | JSON parse/stringify |
| `Binary` | `use Binary.` | Byte buffers, encoding |
| `Encoding` | `use Encoding.` | Base64, hex codecs |
| `Net` | `use Net.` | TCP sockets |
| `HTTP` | `use HTTP.` | HTTP client |
| `Web` | `use Web.` | HTTP server framework |
| `API` | `use API.` | JSON REST layer |
| `DB` | `use DB.` | Persistent key-value DB |

## Cross-Module Calls

All cross-module calls are **qualified**. A bare name resolves only within the same module or the prelude:

```pooria
use Math.

# CORRECT — qualified
let x be Math.sqrt(2.0).

# WRONG — bare name (compile error: unresolved)
let x be sqrt(2.0).
```
