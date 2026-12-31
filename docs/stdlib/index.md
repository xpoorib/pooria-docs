# Standard Library

POORIA ships with **15 standard library modules** embedded at build time from `lib/*.por`. Each module is loaded on demand with `use ModuleName.` and its members are accessed **qualified** — `Module.member()`.

## Module Overview

### Core Modules

| Module | Import | Description |
|--------|--------|-------------|
| **[Math](/stdlib/math)** | `use Math.` | Numeric functions: sqrt, trig, rounding, min/max |
| **[Strings](/stdlib/strings)** | `use Strings.` | Text manipulation: find, replace, split, case |
| **[Collections](/stdlib/collections)** | `use Collections.` | List/Map[Any, Any] operations: sort, map, filter, reduce |
| **[IO](/stdlib/io)** | `use IO.` | Console I/O: line(), die() |
| **[Files](/stdlib/files)** | `use Files.` | Filesystem: read, write, directories, locks, env |
| **[Time](/stdlib/time)** | `use Time.` | Clocks: now, clock, sleep, date |
| **[Conversion](/stdlib/conversion)** | `use Conversion.` | Checked Any→T conversions |

### Data Modules

| Module | Import | Description |
|--------|--------|-------------|
| **[JSON](/stdlib/json)** | `use JSON.` | JSON parse/stringify |
| **[Binary](/stdlib/binary)** | `use Binary.` | Byte buffers, file I/O, encoding, checksums |
| **[Encoding](/stdlib/encoding)** | `use Encoding.` | Base64, hex codecs |

### Networking Modules

| Module | Import | Description |
|--------|--------|-------------|
| **[Net](/stdlib/net)** | `use Net.` | TCP sockets: listen, connect, send, recv |
| **[HTTP](/stdlib/http)** | `use HTTP.` | HTTP client: GET, POST, PUT, DELETE |

### Application Stack

| Module | Import | Description |
|--------|--------|-------------|
| **[Web](/stdlib/web)** | `use Web.` | HTTP server: routing, middleware, static files |
| **[API](/stdlib/api)** | `use API.` | JSON REST envelopes, validation, error mapping |
| **[DB](/stdlib/db)** | `use DB.` | Persistent key-value database with WAL and transactions |

## The Prelude (Always Available)

These eight functions require no `use` statement:

```pooria
print(v as Any) as Void              # stdout + newline
input(prompt as Text) as Text        # stdin line
len(v as Any) as Int                 # Text codepoints, List items, Map[Any, Any] entries
type_of(v as Any) as Text            # runtime type name
to_text(v as Any) as Text            # canonical formatting
to_int(v as Text) as Int             # parse (raises on bad input)
to_num(v as Text) as Num             # parse (raises on bad input)
assert(cond as Bool, msg as Text) as Void  # raises "assertion failed: <msg>"
```

## Error Convention

All native functions raise catchable `Error` values:

- **`fault`** — bad arguments, bounds violations, type mismatches
- **`io`** — filesystem failures
- **`json`** — JSON parse errors
- **`net`** — network errors
- **`http`** — HTTP transport errors

Catch them with `attempt`/`rescue`:

```pooria
attempt
  let content be Files.read("missing.txt").
rescue e as Error
  print("Error: " + e.message).    # "Error: no such file..."
  print("Kind: " + e.kind).        # "Kind: io"
end
```
