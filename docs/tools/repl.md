# REPL

The POORIA REPL (Read-Eval-Print Loop) provides an interactive environment for experimenting with the language.

## Starting the REPL

```bash
por repl
```

## Features

### Persistent Declarations

Variables, functions, and types declared in the REPL persist across snippets:

```pooria
> let x be 42.
42
> let y be x + 8.
50
> print(to_text(y)).
50
```

### Expression Evaluation

Expressions are evaluated and their result is printed:

```pooria
> 1 + 2.
3
> "hello" + " world".
"hello world"
> [1, 2, 3].
[1, 2, 3]
```

### Function Definitions

```pooria
> function double(n as Int) as Int
    return n * 2.
  end
> double(21).
42
```

### Module Imports

```pooria
> use Math.
> Math.sqrt(16.0).
4
```

### Error Handling

```pooria
> 1 / 0.
pooria: uncaught error (fault): division by zero

> attempt
    1 / 0.
  rescue e as Error
    print(e.message).
  end
division by zero
```

## How It Works

The REPL maintains a live `CompileSession` across snippets:

- The main module's symbols and global slots persist
- The semantic analyzer re-seeds module scope from stored symbols
- The VM keeps a stable `Image` while its arrays grow
- Live objects reference protos, records, and modules **by index**, not pointer — so image reallocation between snippets is safe

## Tips

- End every statement with `.`
- Use `type_of()` to check runtime types
- Use `to_text()` for string conversion in expressions
- Declarations (let, fix, function, type) persist; `set` can modify them

## Limitations

- No multi-line input detection — each statement must be complete on its own
- No history/file loading in 0.1
- No tab completion (use the VS Code extension for that)
