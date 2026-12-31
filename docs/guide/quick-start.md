# Quick Start

Get up and running with POORIA in under five minutes.

## Prerequisites

Make sure you've [built POORIA from source](/guide/installation) and have the `por` binary available.

## Hello World

Create a file called `hello.pooria` (or `hello.por` — both extensions work;
`.pooria` is the canonical one and is tried first when importing):

```pooria
print("hello, POORIA").
```

Run it:

```bash
./por run hello.pooria
```

Output:
```
hello, POORIA
```

That's it. One line, one period.

## The Syntax in 30 Seconds

### Statements end with `.`

Every statement is a sentence:

```pooria
print("first").
print("second").
```

### Blocks use `then`/`do`...`end`

```pooria
if x > 0 then
  print("positive").
end

while running do
  tick().
end

for i from 1 to 10 do
  print(to_text(i)).
end
```

### No `=` operator

```pooria
let x be 1.          # mutable binding
set x to 2.          # assignment
fix PI be 3.14.      # immutable constant
```

### Functions

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end

print(to_text(add(3, 4))).    # 7
```

### Types

```pooria
let n as Int be 42.
let pi as Num be 3.14.
let name as Text be "POORIA".
let flag as Bool be true.
let items as List[Int] be [1, 2, 3].
let data as Map[Text, Int] be {"a": 1, "b": 2}.
```

### Modules

```pooria
use Math.

let root be Math.sqrt(2.0).
print(to_text(root)).
```

### Error handling

```pooria
attempt
  let x be 1 / 0.
rescue e as Error
  print(e.message).     # "division by zero"
end
```

## The Prelude

Eight names are available in every program without importing anything:

| Name | Signature | Purpose |
|------|-----------|---------|
| `print` | `print(v as Any) as Void` | Write value to stdout + newline |
| `input` | `input(prompt as Text) as Text` | Read a line from stdin |
| `len` | `len(v as Any) as Int` | Length of Text, List, or Map[Any, Any] |
| `type_of` | `type_of(v as Any) as Text` | Runtime type name |
| `to_text` | `to_text(v as Any) as Text` | Canonical string formatting |
| `to_int` | `to_int(v as Text) as Int` | Parse text to integer |
| `to_num` | `to_num(v as Text) as Num` | Parse text to float |

## CLI Quick Reference

```bash
por run   <file.por>    # compile and execute
por build <file.por>    # compile to .pbc bytecode file
por check <file.por>    # parse + analyze, don't run
por repl                # interactive REPL
por fmt   <file.por>    # format source code
por version             # print version
```

## Create a Project

```bash
por init my-app
cd my-app
por run src/main.pooria
```

This creates:
```
my-app/
  pooria.json          # project manifest
  src/main.pooria      # entry point
  pooria.lock          # lockfile (empty)
```

## What's Next?

- **[Beginner Course](/guide/beginner-course)** — learn POORIA step by step
- **[Language Reference](/reference/)** — full syntax and semantics
- **[Standard Library](/stdlib/)** — explore the 15 stdlib modules
- **[Tutorials](/tutorials/)** — build real projects
