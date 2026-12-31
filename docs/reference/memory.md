# Memory Management

POORIA uses a **mark-and-sweep garbage collector**. There is no manual memory management — the GC handles all object lifetimes automatically.

## Value Model

Values in POORIA are either **immutable scalars** or **references**:

### Scalars (inline, no heap allocation)

| Type | Description |
|------|-------------|
| `Int` | 64-bit signed integer |
| `Num` | IEEE-754 binary64 float |
| `Bool` | `true` or `false` |
| `Nil` | The nil value |

### References (heap-allocated, GC-managed)

| Type | Description |
|------|-------------|
| `Text` | Immutable UTF-8 string |
| `List` | Dynamic array |
| `Map[Any, Any]` | Hash map |
| Record | User-defined struct |
| `Function`/Closure | Function value with captured cells |
| `Cell` | Boxed mutable reference (for closure captures) |
| `Module` | Module object |
| `Error` | Runtime error value |
| `Iterator` | Collection iterator |

## Garbage Collection

### Roots

The GC traces from:
- The VM operand stack
- All call frame local variables
- Module global tables
- The error handler stack

### Mark Phase

Starting from the roots, the GC marks every reachable object. Objects not reached are unreachable.

### Sweep Phase

Unreachable objects are freed. Memory is returned to the allocator.

### Cycle Collection

The mark-and-sweep approach naturally handles **cyclic references**:

```pooria
# This does not leak — the GC collects cycles
let a be [nil].
let b be [a].
set a[0] to b.
# a and b reference each other; GC handles it
```

## Memory Safety

### No Dangling Pointers

POORIA values never expose raw pointers. All object references go through the GC.

### No Use-After-Free

The GC only collects unreachable objects. If you hold a reference, the object stays alive.

### Overflow Guards

The VM operand stack is capped at **1,048,576 values** (`1 << 20`). Exceeding this limit raises a catchable `Error` (`operand stack overflow`) rather than corrupting memory. (The separate **16,384** limit is the bytecode *verifier's* stack-depth agreement check during loading, not the runtime operand stack cap — see [Compiler & VM](/tools/compiler).)

### Depth Limits

To prevent stack overflow in the compiler:
- Expression nesting: max 12,000 levels (parsing), 16,000 levels (type analysis)
- Block nesting: max 10,000 levels
- Exceeding these limits produces a diagnostic, not a crash

### Print Depth Limit

Container formatting (`print`, `to_text`, diagnostics) is **depth-limited to 64**. A self-referential list prints as `[...]` at the limit rather than recursing forever.

## Closures and Cells

When a closure captures a local variable, that variable is **boxed** into a `Cell` object:

```pooria
let x be 10.
let get be function() as Int
  return x.       # x is captured via a Cell
end.
```

The Cell is a GC-managed reference. As long as the closure (or any other reference) holds the Cell, the captured value stays alive.

## REPL Memory

The REPL keeps a live `CompileSession` across snippets. The VM's `Image` grows as new protos, records, and modules are added. Live objects reference these by **index**, not pointer, so reallocation is safe.

## Implementation Notes

- Values are **tagged 16-byte** `Value` structs (scalar + type tag).
- The GC is **stop-the-world**: no concurrent collection in 0.1.
- There is no generational collection or compacting — acceptable for the current workload scale.
- Binary buffers are `List[Int]` with elements in 0..255, not a separate opaque type. This reuses the existing GC and list infrastructure at the cost of 16 bytes per byte value.
