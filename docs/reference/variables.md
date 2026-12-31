# Variables & Data Types

## Declarations

### `let` — Mutable Bindings

```pooria
let x be 42.
let name be "Alice".
```

Re-executing the same `let` (e.g., in a loop) creates a **fresh** binding each time.

### `fix` — Immutable Bindings

```pooria
fix PI be 3.14159.
fix MAX_SIZE be 100.
```

Assigning to a `fix` binding is a compile error.

### `set` — Assignment

```pooria
let x be 1.
set x to 2.               # change a variable
set items[0] to 99.       # change a list element
set point.x to 10.        # change a record field
```

Assigning to an undeclared name is a **compile error**.

### Type Annotations

```pooria
let n as Int be 42.
let ratio as Num be 0.5.
let name as Text be "POORIA".
let active as Bool be true.
let items as List[Int] be [1, 2, 3].
```

When omitted, the type is **inferred** from the initializer expression.

---

## Types

| Type | Meaning | Literal Example |
|------|---------|----------------|
| `Int` | 64-bit signed integer | `42`, `0xFF`, `1_000` |
| `Num` | IEEE-754 binary64 float | `3.14`, `2e10` |
| `Bool` | Boolean | `true`, `false` |
| `Text` | Immutable UTF-8 string | `"hello"` |
| `Void` | No value (function return) | — |
| `Nil` | The nil value | `nil` |
| `Any` | Top type, accepts anything | — |
| `Func` | Any function value | — |
| `Error` | Runtime error object | — |
| `List[T]` | Dynamic array of `T` | `[1, 2, 3]` |
| `Map[K, V]` | Hash map from `K` to `V` | `{"a": 1}` |

### Integer Literals

```pooria
42           # decimal
1_000        # with separators (ignored)
0xFF         # hexadecimal
0xdead_beef  # hex with separators
```

Integers are 64-bit signed (`Int`). Overflow on `+`, `-`, `*`, unary `-` raises a catchable `Error`.

### Float Literals

```pooria
3.14
1_0.5
2e10
6.02e-23
1.5E+3
```

A `.` is part of a number only when it sits *between* digits. `5.5` is one number; `5.` followed by space is the integer `5` and a statement terminator.

### String Literals

```pooria
"hello"
"line\n"
"tab\there"
"quote: \""
"back\\slash"
```

Strings are immutable UTF-8 sequences. They may span multiple lines.

### List Literals

```pooria
[1, 2, 3]              # List[Int]
["a", "b"]             # List[Text]
[1, 2.5]               # List[Num] (Int widens to Num)
[1, "s"]               # List[Any] (mixed types → Any)
[]                     # List[Any]
```

### Map[Any, Any] Literals

```pooria
{"a": 1, "b": 2}      # Map[Text, Int]
{1: "one", 2: "two"}  # Map[Int, Text]
```

Map[Any, Any] keys must be hashable: `Text`, `Int`, `Bool`, or `Nil`.

### Record Types

```pooria
type Point { x as Int, y as Int }
type Person { name as Text, age as Int }

let p be Point { x: 3, y: 7 }.
set p.y to 10.
```

Records are mutable **reference** values. `==` on records compares **identity** (not field values).

### Generic Types

```pooria
type Box[T] { v as T, tag as Text }
type Pair[A, B] { left as A, right as B }

let b be Box { v: 42, tag: "int" }.      # T inferred as Int
let p be Pair { left: 1, right: "hi" }.  # A=Int, B=Text
```

---

## Type Compatibility

### The Only Implicit Conversion: Int → Num

```pooria
let n as Num be 42.       # 42 (Int) → 42.0 (Num) automatically
```

The compiler emits an explicit `tonum` opcode at every widening site.

### Assignability Rules

| From | To | Allowed? |
|------|-----|----------|
| Same type | Same type | ✅ |
| `Int` | `Num` | ✅ (widening) |
| Any type | `Any` | ✅ |
| `Any` | Concrete type | ❌ (use `Conversion` module) |
| `List[Int]` | `List[Num]` | ❌ (invariant) |
| `List[T]` literal | `List[T]` annotation | ✅ (adapts) |

### Truthiness

Conditions of `if`/`while` must be exactly `Bool`. There is **no** truthiness coercion:

```pooria
# WRONG — compile error
if 1 then ... end

# CORRECT
if 1 != 0 then ... end
```

---

## Inference Rules

- `let x be e.` infers the type of `e`.
- An explicit `as T` annotation must be compatible with the expression type.
- Function parameters and record fields **require** declared types.
- The type of `e1 + e2` is the common type of the operands: `Int+Int→Int`, `Num+Num→Num`, `Text+Text→Text`. Mixed kinds are errors.
