# JSON

```pooria
use JSON.
```

Parse and serialize JSON. The reader/writer is depth-limited, strict, and fuzz-tested.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `JSON.parse` | `(text as Text) as Any` | Parse JSON text → POORIA value |
| `JSON.stringify` | `(value as Any) as Text` | POORIA value → compact JSON text |
| `JSON.stringify_pretty` | `(value as Any) as Text` | POORIA value → 2-space indented JSON |
| `JSON.valid` | `(text as Text) as Bool` | `true` when text parses; never faults |

## Type Mapping

### parse: JSON → POORIA

| JSON | POORIA |
|------|--------|
| `null` | `nil` |
| `true` / `false` | `Bool` |
| Integer numbers (within ±9·10¹⁵) | `Int` |
| Other numbers | `Num` |
| Strings | `Text` (UTF-8, `\uXXXX` and surrogate pairs decoded) |
| Arrays | `List` |
| Objects | `Map[Text, …]` (insertion-deduplicated keys) |

### stringify: POORIA → JSON

| POORIA | JSON |
|--------|------|
| `nil` | `null` |
| `Bool` | `true` / `false` |
| `Int` | Number |
| `Num` | Number |
| `Text` | String |
| `List` | Array |
| `Map[Any, Any]` | Object |
| Record | Object (field names as keys) |

Functions, errors, modules, and iterators are **not** representable.

## Limits

- Nesting deeper than **64 levels** is rejected.
- Invalid input raises a catchable `fault` with kind `"json"`.
- Compact output, no trailing newline.
- Map[Any, Any] keys are rendered as text (`Text` as-is; `Int`, `Bool`, `Nil`, `Num` in their JSON spelling).

## Dynamic Access

A parsed value is `Any`. Index it (`d["key"]` yields `Any`) or narrow it with the `Conversion` module:

```pooria
use JSON.
use Conversion.

let data be JSON.parse("{\"items\": [1, 2, 3]}").
let obj be Conversion.expect_map(data).
let items be Conversion.expect_list(obj["items"]).
```

## Examples

### Parsing

```pooria
use JSON.

let text be "{\"name\": \"Alice\", \"scores\": [95, 87, 92]}".
let data be JSON.parse(text).
print(data["name"]).                  # Alice
```

### Stringifying

```pooria
use JSON.

let record be {"name": "Bob", "age": 25, "active": true}.
print(JSON.stringify(record)).
# {"name":"Bob","age":25,"active":true}

print(JSON.stringify_pretty(record)).
# {
#   "name": "Bob",
#   "age": 25,
#   "active": true
# }
```

### Validation

```pooria
use JSON.

print(to_text(JSON.valid("{\"a\": 1}"))).   # true
print(to_text(JSON.valid("{bad json"))).    # false
```

### Error Handling

```pooria
use JSON.

attempt
  let data be JSON.parse("{invalid}").
rescue e as Error
  print("JSON error: " + e.message).
  print("Kind: " + e.kind).             # "json"
end
```
