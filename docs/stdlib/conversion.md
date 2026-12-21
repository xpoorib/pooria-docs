# Conversion

```pooria
use Conversion.
```

Checked, explicit conversions from `Any` into concrete types. POORIA never flows `Any` into a concrete type implicitly — these functions perform the conversion at runtime.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `Conversion.expect_int` | `(v as Any) as Int` | Convert to Int; faults if not Int |
| `Conversion.expect_num` | `(v as Any) as Num` | Convert to Num; also accepts Int (widens) |
| `Conversion.expect_text` | `(v as Any) as Text` | Convert to Text; faults if not Text |
| `Conversion.expect_bool` | `(v as Any) as Bool` | Convert to Bool; faults if not Bool |
| `Conversion.expect_list` | `(v as Any) as List[Any]` | Returns same list typed as `List[Any]` |
| `Conversion.expect_map` | `(v as Any) as Map[Any, Any]` | Returns same map typed as `Map[Any, Any]` |
| `Conversion.expect_func` | `(v as Any) as Func` | Accept closures and natives |

## Behavior

- Returns the value when it has the required type.
- `expect_num` also accepts `Int` and widens it.
- `expect_list`/`expect_map` return the **same** object (no copy), typed as `List[Any]`/`Map[Any, Any]`.
- Otherwise raises a catchable `fault` naming the actual type: `"expected Int, got Text"`.

## Examples

### Working with JSON Data

```pooria
use JSON.
use Conversion.

let data be JSON.parse("{\"name\": \"Alice\", \"age\": 30}").
let obj be Conversion.expect_map(data).

let name be Conversion.expect_text(obj["name"]).
let age be Conversion.expect_int(obj["age"]).

print(name + " is " + to_text(age) + " years old").
# Alice is 30 years old
```

### Safe Conversion with Error Handling

```pooria
use Conversion.

function safe_int(v as Any) as Int
  attempt
    return Conversion.expect_int(v).
  rescue e as Error
    return 0.
  end
end

print(to_text(safe_int(42))).       # 42
print(to_text(safe_int("hello")).   # 0 (fault caught)
```

### Working with List[Any]

```pooria
use Conversion.

let items as List[Any] be [1, 2, 3].
let typed be Conversion.expect_list(items).
# typed is List[Any] — same object, no copy

for item in typed do
  let n be Conversion.expect_int(item).
  print(to_text(n * 2)).
end
```
