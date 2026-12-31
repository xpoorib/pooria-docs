# Compiler & Virtual Machine

POORIA's implementation is a classic multi-stage compiler front end feeding a custom bytecode verifier and a stack VM, all in C11 with no external dependencies beyond libc/libm.

## Architecture

```
source text
   │  src/source.c          line/column tracking, file + string sources
   ▼
lexer (src/lexer.c)         tokens; dual-`.` rule
   ▼
parser (src/parser.c)       recursive descent → AST (src/ast.h), arena-allocated
   ▼
sema (src/sema.c)           scopes, symbol table, type checker; annotates AST
   │                        with resolution (local/upval/global), slots,
   │                        signatures, record defs; inserts Int→Num widening
   ▼
IR (src/ir.h, src/lower.c)  stack IR with labels, forward/backward jumps,
   │                        try regions; lowered to relative bytecode
   ▼
codegen (src/codegen.c)     AST → IR → bytecode; closures capture cells,
   │                        records/iterators/loops emitted here
   ▼
image (src/bc.h/.c)         consts, protos, record defs, module defs
   │
   ├─► verifier (src/verify.c)   3 phases: linear decode+bounds, jump
   │                             boundaries, stack-depth dataflow
   ├─► format (src/format.c)     .pbc = 16-byte header + bounded payload
   ▼
VM (src/vm.c)               operand stack + call frames; run() dispatches
   ├─► values (src/value.c) tagged 16-byte Values
   ├─► GC (src/gc.c)        mark-sweep collector
   └─► natives (src/natives.c) ~70 primitives
```

## Front End

### Lexer (`src/lexer.c`)

Tokenizes source text into a stream of tokens. The **dual `.` rule** uses two characters of lookahead to disambiguate:

- `.letter` → member access
- `.digit` after a number → float continuation
- else → statement terminator

### Parser (`src/parser.c`)

Recursive-descent parser producing an arena-allocated AST. Reports up to **10 syntax errors** per file, resynchronizing at each statement's terminating `.`.

### Semantic Analysis (`src/sema.c`)

- Scope resolution (block-scoped locals, module globals)
- Symbol table construction
- Type checking and inference
- Insertion of `Int → Num` widening opcodes
- Closure capture analysis (local/upval/global resolution)

## Middle End

### IR (`src/ir.h`, `src/lower.c`)

A linear stack IR with labels, forward/backward jumps, and try regions. Lowered to relative bytecode offsets.

### Code Generation (`src/codegen.c`)

AST → IR → bytecode. Handles:
- Closure capture via `OP_BOX` (cell boxing)
- Record construction and field access
- Iterator protocol for `for...in`
- `for...from...to` counted loops
- Try/rescue regions with handler stack

## Bytecode Format (`.pbc`)

```
┌─────────────────────────────────────────┐
│ Header (16 bytes)                       │
│  Magic: "POBC" (4 bytes)               │
│  Version: u32                           │
│  Flags: u32                             │
│  Payload length: u32                    │
│  CRC32: u32                             │
├─────────────────────────────────────────┤
│ Payload (bounded by header length)      │
│  Constants pool                         │
│  Prototype table                        │
│  Record definitions                     │
│  Module definitions                     │
│  Bytecode instructions                  │
└─────────────────────────────────────────┘
```

- Magic must be `POBC` — other values are rejected.
- Version must match the compiler — images with any other version are rejected.
- CRC32 covers the payload.
- Verified on load: every `.pbc` is re-verified after header/CRC checks.

## Bytecode Verifier (`src/verify.c`)

Three verification phases:

1. **Linear decode + bounds**: instruction structure, operand bounds (slots, constants, protos, modules, captures)
2. **Jump boundaries**: all jump targets land on instruction boundaries
3. **Stack-depth dataflow**: stack depth agreement at merge points, no underflow, no fall-off-end, under a 16,384 stack-depth limit (the verifier's check, distinct from the runtime operand stack)

Nothing executes unverified.

## Virtual Machine (`src/vm.c`)

### Execution Model

1. Module global tables are initialized
2. Module top levels run in **dependency order**
3. The main module executes

### Stack Machine

- One operand stack (1,048,576 values max — `1 << 20`)
- Call frames holding local variable slots
- Closures with captured cells
- Per-frame error handler stacks

### Instruction Set

~60 opcodes including:

| Category | Opcodes |
|----------|---------|
| Constants | `CONST`, `NIL`, `TRUE`, `FALSE` |
| Arithmetic | `ADD`, `SUB`, `MUL`, `DIV`, `MOD`, `NEG` |
| Comparison | `EQ`, `NEQ`, `LT`, `LE`, `GT`, `GE` |
| Logic | `NOT` |
| Variables | `GET_LOCAL`, `SET_LOCAL`, `GET_GLOBAL`, `SET_GLOBAL` |
| Closures | `BOX`, `MAKE_CLOSURE`, `GET_UPVAL`, `SET_UPVAL` |
| Control flow | `JUMP`, `JUMP_IF_FALSE`, `LOOP` |
| Functions | `CALL`, `RETURN` |
| Collections | `MAKE_LIST`, `MAKE_MAP`, `INDEX_GET`, `INDEX_SET` |
| Records | `MAKE_RECORD`, `GET_FIELD`, `SET_FIELD` |
| Errors | `RAISE`, `PUSH_HANDLER`, `POP_HANDLER` |
| Conversion | `TONUM` |
| I/O | `PRINT` |
| Modules | `IMPORT`, `GET_MEMBER` |

## Runtime Values (`src/value.c`)

Tagged 16-byte `Value` structs:

- **Inline**: `Nil`, `Bool`, `Int`, `Num` (scalar + type tag)
- **Heap objects**: `Text`, `List`, `Map[Any, Any]`, `Record`, `Closure`, `Cell`, `Module`, `Error`, `Iterator`

## Garbage Collector (`src/gc.c`)

Mark-and-sweep:
- **Roots**: VM stack, call frames, module globals, error handler stack
- **Mark**: trace all reachable objects from roots
- **Sweep**: free unreachable objects
- Cycles are collected naturally

## Native Functions (`src/natives.c`)

~70 primitives bound by name through the native registry:
- Math: `sqrt`, `sin`, `cos`, `pow`, etc.
- Strings: `length`, `find`, `replace`, etc.
- Collections: `push`, `pop`, `sort`, etc.
- IO: `print`, `input`
- Files: `read`, `write`, `exists`, etc.
- Time: `now`, `clock`, `sleep`, etc.
