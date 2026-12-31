# Prelude

The prelude provides eight functions that are **always available** — no `use` statement needed.

## print

```pooria
print(v as Any) as Void
```

Write a value to stdout, formatted, followed by a newline.

```pooria
print("hello").              # hello
print(42).                   # 42
print([1, 2, 3]).            # [1, 2, 3]
print({"a": 1}).             # {"a": 1}
```

Container formatting is **depth-limited to 64** — self-referential structures print as `[...]` / `{...}` at the limit.

## input

```pooria
input(prompt as Text) as Text
```

Write `prompt` to stdout (no trailing newline), then read a line from stdin. The trailing newline is stripped.

```pooria
let name be input("Enter your name: ").
print("Hello, " + name + "!").
```

## len

```pooria
len(v as Any) as Int
```

Returns the length of:
- **Text** — number of code points (not bytes)
- **List** — number of elements
- **Map[Any, Any]** — number of key-value pairs

```pooria
print(to_text(len("hello"))).      # 5
print(to_text(len([1, 2, 3]))).    # 3
print(to_text(len({"a": 1}))).     # 1
```

## type_of

```pooria
type_of(v as Any) as Text
```

Returns the name of the runtime type.

```pooria
print(type_of(42)).          # Int
print(type_of(3.14)).        # Num
print(type_of("hi")).        # Text
print(type_of(true)).        # Bool
print(type_of(nil)).         # Nil
print(type_of([1])).         # List
print(type_of({"a":1})).     # Map[Any, Any]
print(type_of(print)).       # Func
```

## to_text

```pooria
to_text(v as Any) as Text
```

Canonical string formatting for any value.

```pooria
print(to_text(42)).          # "42"
print(to_text(3.14)).        # "3.14"
print(to_text(true)).        # "true"
print(to_text(nil)).         # "nil"
print(to_text([1, 2])).      # "[1, 2]"
```

## to_int

```pooria
to_int(v as Text) as Int
```

Parse a text value as an integer. Raises `fault` on invalid input.

```pooria
let n be to_int("42").       # 42
let neg be to_int("-7").     # -7

# Raises fault:
# to_int("hello")
# to_int("3.14")
```

## to_num

```pooria
to_num(v as Text) as Num
```

Parse a text value as a float. Raises `fault` on invalid input.

```pooria
let x be to_num("3.14").     # 3.14
let y be to_num("2e10").     # 2e10
let z be to_num("42").       # 42.0
```

## assert

```pooria
assert(cond as Bool, msg as Text) as Void
```

No-op when `cond` is `true`. Otherwise raises `"assertion failed: <msg>"` with kind `"assertion"`.

```pooria
let age be 25.
assert(age >= 0, "age must be non-negative").    # passes

assert(1 == 2, "math is broken").
# raises: "assertion failed: math is broken" (kind: "assertion")
```
