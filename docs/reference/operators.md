# Operators & Control Flow

## Operators

### Arithmetic Operators

| Operator | Operation | Operand Types | Result |
|----------|-----------|---------------|--------|
| `+` | Addition | `Int + Int`, `Num + Num` | Same type |
| `+` | Concatenation | `Text + Text` | `Text` |
| `-` | Subtraction | `Int - Int`, `Num - Num` | Same type |
| `*` | Multiplication | `Int * Int`, `Num * Num` | Same type |
| `/` | Division | `Int / Int`, `Num / Num` | Same type |
| `%` | Modulo | `Int % Int`, `Num % Num` | Same type |
| `-` (unary) | Negation | `-Int`, `-Num` | Same type |

#### Integer Division

Truncates toward zero:

```pooria
print(to_text(7 / 2)).     # 3
print(to_text(-7 / 2)).    # -3
```

#### Integer Modulo

Takes the sign of the dividend (C99 behavior):

```pooria
print(to_text(7 % 3)).     # 1
print(to_text(-7 % 3)).    # -1
print(to_text(7 % -3)).    # 1
```

#### Overflow

Integer `+`, `-`, `*` and unary `-` are **checked**: overflow raises a catchable `Error` of kind `fault`:

```pooria
attempt
  let huge be 9223372036854775807 + 1.   # overflow!
rescue e as Error
  print(e.message).    # "integer overflow in +"
end
```

Division by zero and modulo by zero raise `fault`.

### Comparison Operators

| Operator | Meaning | Operand Types | Result |
|----------|---------|---------------|--------|
| `==` | Equal | Compatible types | `Bool` |
| `!=` | Not equal | Compatible types | `Bool` |
| `<` | Less than | Both `Int`, both `Num`, or both `Text` | `Bool` |
| `<=` | Less or equal | Same as above | `Bool` |
| `>` | Greater than | Same as above | `Bool` |
| `>=` | Greater or equal | Same as above | `Bool` |

### Logical Operators

| Operator | Meaning | Operands | Result |
|----------|---------|----------|--------|
| `and` | Logical AND | `Bool` | `Bool` |
| `or` | Logical OR | `Bool` | `Bool` |
| `not` | Logical NOT | `Bool` | `Bool` |

`and` and `or` are **short-circuit**: `a and b` evaluates `b` only when `a` is `true`; `a or b` evaluates `b` only when `a` is `false`.

### Operator Precedence

From lowest to highest:

| Level | Operators | Associativity |
|-------|-----------|---------------|
| 1 | `or` | left |
| 2 | `and` | left |
| 3 | `not` (prefix) | unary |
| 4 | `==` `!=` `<` `<=` `>` `>=` | left |
| 5 | `+` `-` | left |
| 6 | `*` `/` `%` | left |
| 7 | `-` (prefix) | unary |
| 8 | `f(...)` `e[i]` `e.f` | postfix, left |

```pooria
not a and b          # == (not a) and b
x + y * 2 < limit    # == (x + (y * 2)) < limit
```

### Indexing

```pooria
# List indexing (0-based)
let items be [10, 20, 30].
print(to_text(items[0])).      # 10

# Map[Any, Any] indexing
let data be {"key": "value"}.
print(data["key"]).             # value

# Text indexing (code-point positions, not bytes)
let text be "hello".
print(text[0]).                 # h
```

Out-of-range list indexing and missing map keys raise `fault`.

### Member Access

```pooria
# Record fields
type Point { x as Int, y as Int }
let p be Point { x: 3, y: 7 }.
print(to_text(p.x)).           # 3

# Module members
use Math.
print(to_text(Math.sqrt(4.0))).  # 2

# Error fields
attempt
  raise "oops".
rescue e as Error
  print(e.message).             # oops
  print(e.kind).                # error
end
```

---

## Control Flow

### if / else if / else

```pooria
if condition then
  # ...
else if other_condition then
  # ...
else
  # ...
end
```

The whole `if`/`else if`/`else` chain shares a **single** `end`.

An `else` directly followed by `if` is parsed as a chain link, not a nested statement. An else block cannot *begin* with a nested `if`.

### while

```pooria
let i be 0.
while i < 10 do
  print(to_text(i)).
  set i to i + 1.
end
```

### for...from...to

A counted loop over `Int` bounds. The upper bound is **inclusive**:

```pooria
for i from 1 to 5 do
  print(to_text(i)).      # 1, 2, 3, 4, 5
end
```

With an explicit step:

```pooria
for i from 0 to 10 by 2 do
  print(to_text(i)).      # 0, 2, 4, 6, 8, 10
end
```

Counting down:

```pooria
for i from 5 to 1 by -1 do
  print(to_text(i)).      # 5, 4, 3, 2, 1
end
```

`by 0` is a runtime error.

### for...in

Iterates over collections:

- **`List[T]`** — each element (type `T`)
- **`Map[K,V]`** — each key (type `K`), values via `m[k]`
- **`Text`** — each character as a 1-character `Text`

```pooria
for item in [1, 2, 3] do
  print(to_text(item)).
end

for key in {"a": 1, "b": 2} do
  print(key).
end

for ch in "hello" do
  print(ch).
end
```

### break and continue

```pooria
for i from 1 to 100 do
  if i > 5 then
    break.
  end
  if i % 2 == 0 then
    continue.
  end
  print(to_text(i)).      # 1, 3, 5
end
```

- `break` leaves the innermost loop.
- `continue` starts the next iteration.
- Both may cross `attempt` boundaries safely.

### return

```pooria
function find(items as List[Int], target as Int) as Int
  for i from 0 to len(items) - 1 do
    if items[i] == target then
      return i.
    end
  end
  return -1.
end
```

`return` inside `rescue` is legal.

---

## Evaluation Order

Expressions evaluate strictly **left to right** (unless short-circuiting applies):

- Binary operators: left operand, then right
- Calls: callee, then arguments left to right
- Indexing `e[i]`: `e`, then `i`
- Member access `e.f`: `e`
- List literals: elements left to right
- Map[Any, Any] literals: each key then its value, pairs left to right
- Record literals: field values evaluated in **declaration order** of the type, not source order
