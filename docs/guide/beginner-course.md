# Beginner Programming Course

Welcome to the POORIA beginner course! This guide teaches you POORIA from the ground up, one concept at a time.

---

## Chapter 1: Your First Program

Every POORIA program is a sequence of sentences. Each sentence ends with a period (`.`).

```pooria
# This is a comment — it runs from # to end of line
print("Hello, world!").
```

Save this as `hello.por` and run:

```bash
por run hello.por
```

### Key Takeaway
- `print()` outputs a value followed by a newline.
- Every statement ends with `.`.
- Comments start with `#`.

---

## Chapter 2: Variables and Constants

### Declaring Variables

Use `let ... be ...` to declare a mutable variable:

```pooria
let name be "Alice".
let age be 30.
print(name).
print(to_text(age)).
```

### Changing Variables

Use `set ... to ...` to change an existing variable:

```pooria
let score be 0.
set score to 10.
print(to_text(score)).     # 10
```

::: warning No `=` operator
POORIA does not have an `=` operator. Trying `let x = 5` is a compile error. Always use `be` for declaration and `set ... to ...` for assignment.
:::

### Constants

Use `fix` for values that never change:

```pooria
fix PI be 3.14159.
fix GREETING be "Hello!".
# set PI be 4.       # COMPILE ERROR: cannot assign to a fix binding
```

### Type Annotations

Add `as Type` to be explicit about types:

```pooria
let count as Int be 0.
let ratio as Num be 0.75.
let label as Text be "result".
let active as Bool be true.
```

When you omit the annotation, POORIA infers the type from the value:

```pooria
let x be 42.         # inferred as Int
let y be "hi".       # inferred as Text
```

---

## Chapter 3: Data Types

### Int — 64-bit Signed Integers

```pooria
let a be 42.
let b be -7.
let c be 1_000_000.   # underscores for readability
let d be 0xFF.         # hexadecimal
```

### Num — IEEE-754 Floats

```pooria
let pi be 3.14.
let sci be 6.02e-23.
let half be 0.5.
```

The only implicit conversion in the language is `Int → Num`:

```pooria
let n as Num be 42.   # 42 (Int) widens to 42.0 (Num) automatically
```

### Bool — true / false

```pooria
let yes be true.
let no be false.
```

### Text — Immutable UTF-8 Strings

```pooria
let greeting be "Hello, world!".
let escaped be "tab:\there\nnewline".
```

### Nil

```pooria
let nothing be nil.
```

### Lists

```pooria
let numbers be [1, 2, 3, 4, 5].
let empty be [].
let names as List[Text] be ["Alice", "Bob"].

# Indexing (0-based)
print(names[0]).       # Alice
print(to_text(len(numbers))).  # 5
```

### Map[Any, Any]s

```pooria
let ages be {"Alice": 30, "Bob": 25}.
print(to_text(ages["Alice"])).   # 30
print(to_text(len(ages))).       # 2
```

---

## Chapter 4: Operators

### Arithmetic

```pooria
print(to_text(10 + 3)).    # 13
print(to_text(10 - 3)).    # 7
print(to_text(10 * 3)).    # 30
print(to_text(10 / 3)).    # 3   (integer division truncates)
print(to_text(10 % 3)).    # 1   (remainder)
```

Text concatenation uses `+`:

```pooria
print("Hello, " + "world!").   # Hello, world!
```

### Comparison

```pooria
print(to_text(5 == 5)).    # true
print(to_text(5 != 3)).    # true
print(to_text(5 < 10)).    # true
print(to_text(5 >= 5)).    # true
```

### Logical

```pooria
let a be true.
let b be false.
print(to_text(a and b)).   # false
print(to_text(a or b)).    # true
print(to_text(not a)).     # false
```

---

## Chapter 5: Control Flow

### if / else if / else

```pooria
let score be 85.

if score >= 90 then
  print("A").
else if score >= 80 then
  print("B").
else if score >= 70 then
  print("C").
else
  print("F").
end
```

The whole chain shares one `end`.

### while Loops

```pooria
let i be 0.
while i < 5 do
  print(to_text(i)).
  set i to i + 1.
end
```

### for...from...to Loops

Counted loops with inclusive upper bound:

```pooria
for i from 1 to 5 do
  print(to_text(i)).      # 1, 2, 3, 4, 5
end
```

With a step:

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

### for...in Loops

Iterate over collections:

```pooria
# Over a list
let fruits be ["apple", "banana", "cherry"].
for fruit in fruits do
  print(fruit).
end

# Over a text (each character)
for ch in "hello" do
  print(ch).
end

# Over a map (each key)
let scores be {"Alice": 95, "Bob": 87}.
for name in scores do
  print(name + ": " + to_text(scores[name])).
end
```

### break and continue

```pooria
for i from 1 to 100 do
  if i % 2 == 0 then
    continue.
  end
  if i > 10 then
    break.
  end
  print(to_text(i)).      # 1, 3, 5, 7, 9
end
```

---

## Chapter 6: Functions

### Declaring Functions

```pooria
function greet(name as Text) as Text
  return "Hello, " + name + "!".
end

print(greet("Alice")).     # Hello, Alice!
```

### Multiple Parameters

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end

print(to_text(add(3, 7))).    # 10
```

### Void Functions

Functions without `as <type>` return `Void`:

```pooria
function say_hello()
  print("Hello!").
end

say_hello().
```

### Closures (Anonymous Functions)

Functions are first-class values:

```pooria
let double be function(x as Int) as Int
  return x * 2.
end.

print(to_text(double(5))).    # 10
```

### Closures Capture by Reference

```pooria
let counter be 0.
let inc be function()
  set counter to counter + 1.
end.

inc().
inc().
inc().
print(to_text(counter)).     # 3
```

---

## Chapter 7: Record Types

Define your own data structures:

```pooria
type Point { x as Int, y as Int }

let p be Point { x: 3, y: 7 }.
print(to_text(p.x)).       # 3

set p.y to 10.
print(to_text(p.y)).       # 10
```

Records are mutable reference values. `==` on records compares identity, not field values.

---

## Chapter 8: Error Handling

### Raising Errors

```pooria
function divide(a as Int, b as Int) as Int
  if b == 0 then
    raise "division by zero".
  end
  return a / b.
end
```

### Catching Errors

```pooria
attempt
  let result be divide(10, 0).
rescue e as Error
  print("Caught: " + e.message).     # Caught: division by zero
end
```

All runtime faults (division by zero, index out of range, etc.) are catchable as `Error` values:

```pooria
attempt
  let items be [1, 2, 3].
  let x be items[99].
rescue e as Error
  print(e.message).      # index out of range
  print(e.kind).         # fault
end
```

---

## Chapter 9: Modules

### Using the Standard Library

```pooria
use Math.

let root be Math.sqrt(16.0).
print(to_text(root)).     # 4

let s be Math.sin(0.0).
print(to_text(s)).        # 0
```

```pooria
use Strings.

let msg be "Hello, World!".
let upper be Strings.upper(msg).
print(upper).             # HELLO, WORLD!
```

### Importing Your Own Files

```pooria
use "helpers".
# imports helpers.por from the same directory
```

---

## Chapter 10: Putting It All Together

Here's a complete program that uses many concepts from this course:

```pooria
use Strings.
use Collections.

type Student { name as Text, grade as Int }

function letter_grade(score as Int) as Text
  if score >= 90 then
    return "A".
  else if score >= 80 then
    return "B".
  else if score >= 70 then
    return "C".
  else
    return "F".
  end
end

let students be [
  Student { name: "Alice", grade: 92 },
  Student { name: "Bob", grade: 78 },
  Student { name: "Carol", grade: 85 }
].

for s in students do
  print(s.name + ": " + letter_grade(s.grade)).
end
```

Output:
```
Alice: A
Bob: C
Carol: B
```

---

---

## Chapter 11: Frameworks, Step by Step

POORIA is not just a language — it is a whole ecosystem of **frameworks**. A
framework is a library of POORIA modules (and usually a native runtime) that lets
you build a specific kind of application. Here is a quick taste of each; the
full [Frameworks section](/frameworks/) documents all of them.

### Web: a simple server

```pooria
use Web.

let app be Web.app().

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>Hello from POORIA!</h1>").
end).

Web.serve(app, "127.0.0.1", 8080).
```

### UI: a button

```pooria
use ui.

let app be ui.app("Hello", 480, 320).
let body as Int be ui.view(app, {"kind": "vbox", "props": {"padding": 16.0}}).
let lbl as Int be ui.view(body, {"kind": "label", "props": {"text": "Hello!"}}).
let btn as Int be ui.view(body, {"kind": "button", "props": {"text": "Click me"}}).
ui.on(btn, "click", function(ev as Map[Any, Any]) as Void
  ui.set_prop(lbl, "text", "Clicked!").
end).
ui.run(app).
```

### GPU: multiply two matrices

```pooria
use GPU.
use GPUMatrix.

let gpu be GPU.open().
let a be GPUMatrix.random(gpu, 512, 512, 1, -1.0, 1.0).
let b be GPUMatrix.random(gpu, 512, 512, 2, -1.0, 1.0).
let c be GPUMatrix.multiply(a, b).
print(GPU.greatest(c.data)).
GPU.close(gpu).
```

### Game: draw a rectangle

```pooria
use Game.
use Draw.

Game.open("demo", 640, 480).

function update(dt as Num) as Void
  # game logic based on delta time
end.

function draw() as Void
  Draw.clear(0x191928FF).        # dark blue (RRGGBBAA)
  Draw.rect(100.0, 100.0, 200.0, 120.0, 0x3399FFFF).   # blue
end.

Game.run(update, draw).
Game.close().
```

> Each framework ships its **own build of the `por` toolchain** (e.g.
> `bin/por-pui`, `bin/por-gpu`). Build the framework you need and use its binary
> to compile and run your program. Details are on each framework's page.

---

## Course Summary

| Concept | Syntax |
|---------|--------|
| Variable declaration | `let x be value.` |
| Constant declaration | `fix PI be 3.14.` |
| Assignment | `set x to value.` |
| Type annotation | `let x as Int be 42.` |
| Function | `function name(params) as Type ... end` |
| Closure | `function(params) as Type ... end` |
| Record | `type Name { field as Type }` |
| If/else | `if cond then ... else ... end` |
| While loop | `while cond do ... end` |
| For loop (count) | `for i from 1 to n do ... end` |
| For loop (iter) | `for x in collection do ... end` |
| Error handling | `attempt ... rescue e as Error ... end` |
| Module import | `use ModuleName.` / `use "path".` |

## What's Next?

- **[Language Reference](/reference/)** — complete syntax specification
- **[Standard Library](/stdlib/)** — explore all 15 modules
- **[Tutorials](/tutorials/)** — build real projects
