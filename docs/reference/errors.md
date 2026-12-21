# Error Handling

POORIA uses `raise` and `attempt`/`rescue` for structured error handling. Every runtime fault produces a catchable `Error` value.

## The Error Type

```pooria
type Error { message as Text, kind as Text }
```

| Field | Type | Description |
|-------|------|-------------|
| `message` | `Text` | Human-readable error description |
| `kind` | `Text` | Error category: `"error"`, `"fault"`, `"io"`, `"json"`, `"net"`, `"http"`, `"fs"`, `"assertion"` |

## Raising Errors

### Raising Text (kind = "error")

```pooria
raise "something went wrong".
```

A `Text` argument is wrapped into an `Error` with `kind: "error"`.

### Runtime Faults (kind = "fault")

The following operations raise `Error` values with `kind: "fault"` when they fail:

- Division by zero: `"division by zero"`
- Modulo by zero: `"modulo by zero"`
- Integer overflow: `"integer overflow in +"`, `"integer overflow in *"`, etc.
- Index out of range: `"index out of range"`
- Missing map key: `"key not found"`
- Bad arguments to native functions

```pooria
attempt
  let x be 1 / 0.
rescue e as Error
  print(e.message).    # "division by zero"
  print(e.kind).       # "fault"
end
```

## Catching Errors

### attempt / rescue

```pooria
attempt
  # code that might raise
  let data be JSON.parse("{bad json").
rescue e as Error
  # handle the error
  print("Parse failed: " + e.message).
end
```

### Bare rescue (no binding)

```pooria
attempt
  risky_operation().
rescue
  print("something failed").
end
```

### Propagation

If no `attempt` block catches the error, the program stops with exit code 1 and prints:

```
pooria: uncaught error (kind): message
  at function_name (line N)
  at ...
```

## Error Kinds

| Kind | Source | Example |
|------|--------|---------|
| `"error"` | User `raise "msg"` | `raise "not found"` |
| `"fault"` | Runtime faults | Division by zero, index OOB |
| `"io"` | Filesystem errors | File not found |
| `"json"` | JSON parsing | Invalid JSON input |
| `"net"` | Network errors | Connection refused |
| `"http"` | HTTP errors | Invalid URL scheme |
| `"fs"` | File lock/env errors | Lock timeout |
| `"assertion"` | `assert()` failures | `assert(false, "msg")` |

## Common Patterns

### Guard Clauses

```pooria
function parse_age(text as Text) as Int
  attempt
    let age be to_int(text).
    if age < 0 then
      raise "age cannot be negative".
    end
    return age.
  rescue e as Error
    print("Invalid age: " + e.message).
    return -1.
  end
end
```

### Error Propagation

Errors inside `rescue` blocks propagate outward:

```pooria
attempt
  attempt
    raise "inner".
  rescue e as Error
    raise "outer: " + e.message.   # propagates to the outer attempt
  end
rescue e as Error
  print(e.message).                # "outer: inner"
end
```

### Safe Division

```pooria
function safe_divide(a as Int, b as Int) as Any
  attempt
    return a / b.
  rescue e as Error
    return nil.
  end
end
```

### JSON with Error Handling

```pooria
use JSON.

let input be "{\"name\": \"Alice\", \"age\": 30}".

attempt
  let data be JSON.parse(input).
  print(data["name"]).
rescue e as Error
  print("JSON error: " + e.message).
end
```

## Limitations

::: warning Not in 0.1
- **`finally` blocks** — not yet implemented. Cleanup must go at the end of both the `attempt` and `rescue` blocks.
- **Nullable types (`T?`)** — not yet. Use `Any` and check with `type_of()`, or use the `Conversion` module's `expect_*` functions.
:::
