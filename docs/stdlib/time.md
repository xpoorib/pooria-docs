# Time

```pooria
use Time.
```

Clock, date, and timing functions.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `Time.now` | `() as Int` | Wall-clock milliseconds since epoch |
| `Time.clock` | `() as Num` | **Monotonic** seconds (for measuring elapsed time) |
| `Time.elapsed` | `(start as Num) as Num` | Seconds since a `clock()` reading |
| `Time.sleep` | `(ms as Int) as Void` | Sleep for N milliseconds (rejects negative values) |
| `Time.date` | `() as Map[Any, Any]` | Local time as a map |

## date() Map[Any, Any]

`Time.date()` returns a `Map[Any, Any]` with these keys:

| Key | Type | Description |
|-----|------|-------------|
| `"year"` | `Int` | Full year (e.g. 2026) |
| `"month"` | `Int` | 1–12 |
| `"day"` | `Int` | 1–31 |
| `"hour"` | `Int` | 0–23 |
| `"minute"` | `Int` | 0–59 |
| `"second"` | `Int` | 0–59 |
| `"weekday"` | `Int` | 0 = Sunday, 6 = Saturday |

## Examples

### Current Time

```pooria
use Time.

let ms be Time.now().
print("Epoch ms: " + to_text(ms)).

let d be Time.date().
print(to_text(d["year"]) + "-" + to_text(d["month"]) + "-" + to_text(d["day"])).
```

### Measuring Elapsed Time

```pooria
use Time.

fix start be Time.clock().

# ... do work ...
Time.sleep(100).

fix elapsed be Time.elapsed(start).
print("Took " + to_text(elapsed) + " seconds").
```

### Simple Timer

```pooria
use Time.

print("Starting in 3...").
Time.sleep(1000).
print("2...").
Time.sleep(1000).
print("1...").
Time.sleep(1000).
print("Go!").
```

## Notes

- `now()` uses the system wall clock — it can jump backward (NTP, timezone changes).
- `clock()` is **monotonic** — suitable for measuring durations.
- `sleep()` rejects negative values with a fault.
