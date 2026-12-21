# Strings

```pooria
use Strings.
```

Text manipulation functions. All indices and lengths are in **code points**, not bytes.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `Strings.length` | `(t as Text) as Int` | Number of code points |
| `Strings.slice` | `(t as Text, from as Int, to as Int) as Text` | Substring [from, to) |
| `Strings.find` | `(t as Text, sub as Text) as Int` | Index of first occurrence, -1 if absent |
| `Strings.contains` | `(t as Text, sub as Text) as Bool` | Whether `t` contains `sub` |
| `Strings.replace` | `(t as Text, old as Text, new as Text) as Text` | Replace all occurrences |
| `Strings.split` | `(t as Text, sep as Text) as List[Text]` | Split by separator |
| `Strings.upper` | `(t as Text) as Text` | Uppercase |
| `Strings.lower` | `(t as Text) as Text` | Lowercase |
| `Strings.trim` | `(t as Text) as Text` | Strip leading/trailing whitespace |
| `Strings.starts_with` | `(t as Text, prefix as Text) as Bool` | Starts with prefix? |
| `Strings.ends_with` | `(t as Text, suffix as Text) as Bool` | Ends with suffix? |
| `Strings.join` | `(parts as List[Text], sep as Text) as Text` | Join with separator |
| `Strings.repeat` | `(t as Text, count as Int) as Text` | Repeat N times |
| `Strings.reverse` | `(t as Text) as Text` | Reverse code points |
| `Strings.capitalize` | `(t as Text) as Text` | Capitalize first character |
| `Strings.count` | `(t as Text, sub as Text) as Int` | Count non-overlapping occurrences |

## Edge Semantics

### slice

`Strings.slice(t, from, to)` clamps out-of-range values:
- `from < 0` → 0
- `to > len` → len
- `to < from` → empty string

```pooria
Strings.slice("hello", 1, 4).     # "ell"
Strings.slice("hello", -1, 3).    # "hel"
Strings.slice("hello", 3, 100).   # "lo"
```

### find

Returns a code-point index, `-1` when absent. Empty needle → 0.

```pooria
Strings.find("hello world", "world").  # 6
Strings.find("hello", "xyz").          # -1
Strings.find("hello", "").             # 0
```

### replace

With an empty pattern returns the text unchanged:

```pooria
Strings.replace("hello", "", "x").     # "hello"
Strings.replace("hello", "l", "r").    # "herro"
```

### split

`split(t, "")` splits into single code points. Other splits keep empty fields:

```pooria
Strings.split("a,b,c", ",").     # ["a", "b", "c"]
Strings.split("a,,b", ",").      # ["a", "", "b"]
Strings.split("abc", "").        # ["a", "b", "c"]
```

### count

Counts **non-overlapping** occurrences. Returns 0 for an empty sub (never hangs):

```pooria
Strings.count("banana", "an").   # 2
Strings.count("hello", "xyz").   # 0
Strings.count("hello", "").      # 0
```

### repeat

Guards: negative count, count > 10⁷, or result > 10⁸ bytes raise `fault`.

## Examples

```pooria
use Strings.

let msg be "  Hello, World!  ".
print(Strings.trim(msg)).                         # "Hello, World!"
print(Strings.upper(msg)).                        # "  HELLO, WORLD!  "
print(Strings.lower(Strings.trim(msg))).          # "hello, world!"

let csv be "a,b,c,d".
let parts be Strings.split(csv, ",").
for p in parts do
  print(p).
end

let joined be Strings.join(["one", "two", "three"], " - ").
print(joined).                                    # "one - two - three"

print(to_text(Strings.contains("hello", "ell"))). # true
print(to_text(Strings.starts_with("hello", "he"))). # true
```
