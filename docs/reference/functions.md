# Functions

## Named Functions

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end
```

- Every parameter requires a type annotation (`as Type`).
- The return type is specified with `as Type` after the parameter list.
- A function without `as <type>` returns `Void`.
- `return.` returns nothing (from a `Void` function).
- Falling off the end of a `Void` function returns implicitly.
- Falling off the end of a non-`Void` function is a **compile error**.

### Calling Functions

```pooria
add(3, 4).
print(to_text(add(3, 4))).     # 7
```

Argument count and types are checked at compile time.

### Hoisted Signatures

Top-level function **signatures are hoisted**: named functions in a module are visible to each other regardless of declaration order, enabling mutual recursion and forward calls.

Execution stays top-to-bottom — the closure is created when its declaration line runs, so *calling* a function before that line has executed raises a runtime error.

```pooria
# This works — signatures are hoisted
function a()
  b().
end

function b()
  print("hello").
end

a().     # prints "hello"
```

---

## Anonymous Functions (Closures)

Functions are first-class values. An anonymous function is an expression:

```pooria
let double be function(x as Int) as Int
  return x * 2.
end.

print(to_text(double(5))).    # 10
```

Note the `end.` — the period is needed because this is an expression statement.

### Passing Functions as Arguments

```pooria
function apply(f as Func, x as Int) as Int
  return f(x).
end

let inc be function(n as Int) as Int
  return n + 1.
end.

print(to_text(apply(inc, 5))).    # 6
```

### Closures Capture by Reference

Closures capture enclosing locals **by reference** (boxed cells). Mutations inside the closure are visible outside:

```pooria
let counter be 0.

let inc be function()
  set counter to counter + 1.
end.

let get be function() as Int
  return counter.
end.

inc().
inc().
inc().
print(to_text(get())).     # 3
```

---

## Generic Functions

Named functions may declare type parameters:

```pooria
function id[T](x as T) as T
  return x.
end

function make_pair[A, B](a as A, b as B) as Pair[A, B]
  return Pair { left: a, right: b }.
end
```

### Inference

Type parameters are inferred from argument types:

```pooria
let x be id(42).         # T inferred as Int
let y be id("hello").    # T inferred as Text
```

### Rules

- Type parameters may appear on `type` and `function` declarations only.
- Parameters may not shadow built-in type names (`Int`, `Num`, etc.).
- A value of type `T` may be stored, passed, compared, and returned — nothing else.
- `Any` does not flow *into* `T`. Arithmetic on `T` is rejected.
- Generic record types are **invariant** in their type arguments.
- Type parameters are **erased** at runtime — no monomorphisation.
- No explicit call-site type arguments in 0.1 (`f[Int](x)` is not syntax).

---

## Native Functions

Declared with `native` — implemented by the POORIA runtime:

```pooria
native sqrt(x as Num) as Num.
```

The name must exist in the VM's native registry or the program fails to load. You typically encounter native declarations inside standard library modules.

---

## The Prelude

Seven functions are always available without any `use` statement:

```pooria
print(v as Any) as Void          # write to stdout + newline
input(prompt as Text) as Text    # read a line from stdin
len(v as Any) as Int             # length of Text, List, or Map[Any, Any]
type_of(v as Any) as Text        # runtime type name
to_text(v as Any) as Text        # canonical string formatting
to_int(v as Text) as Int         # parse text → Int (raises on bad input)
to_num(v as Text) as Num         # parse text → Num (raises on bad input)
```

Plus `assert`:

```pooria
assert(cond as Bool, msg as Text) as Void
# No-op when cond is true; raises "assertion failed: <msg>" otherwise
```

---

## Record Types

```pooria
type Point { x as Int, y as Int }
```

Creating instances:

```pooria
let origin be Point { x: 0, y: 0 }.
let p be Point { x: 3, y: 7 }.
```

Accessing fields:

```pooria
print(to_text(p.x)).      # 3
```

Mutating fields:

```pooria
set p.y to 10.
```

### Generic Records

```pooria
type Box[T] { v as T, tag as Text }
type Pair[A, B] { left as A, right as B }
```

Type parameters are inferred from the record literal:

```pooria
let b be Box { v: 42, tag: "int" }.       # T = Int
let p be Pair { left: 1, right: "hi" }.   # A = Int, B = Text
```

### Identity Comparison

`==` on records compares **identity**, not field values:

```pooria
let a be Point { x: 1, y: 2 }.
let b be Point { x: 1, y: 2 }.
print(to_text(a == b)).    # false (different objects)
print(to_text(a == a)).    # true  (same object)
```

---

## Functional Programming with Collections

The `Collections` module provides higher-order functions:

```pooria
use Collections.

let nums be [1, 2, 3, 4, 5].

# map_list — transform each element
let doubled be Collections.map_list(nums, function(x as Int) as Int
  return x * 2.
end).

# filter — keep elements matching a predicate
let evens be Collections.filter(nums, function(x as Int) as Bool
  return x % 2 == 0.
end).

# reduce — fold into a single value
let total be Collections.reduce(nums, 0, function(acc as Int, x as Int) as Int
  return acc + x.
end).

# any / all — existential/universal quantifiers
let has_neg be Collections.any(nums, function(x as Int) as Bool
  return x < 0.
end).
```
