# VS Code Extension

<span class="badge badge-stable">Stable</span>

The POORIA VS Code extension provides rich editing support for `.por` and `.pooria` files.

## Features

| Feature | Description |
|---------|-------------|
| **Syntax highlighting** | Full grammar support with keyword, type, and string coloring |
| **Diagnostics** | Real-time error reporting from the compiler |
| **Completion** | Context-aware auto-completion for keywords, types, prelude functions, and module members |
| **Hover** | Type information and function signatures on hover |
| **Go to Definition** | Jump to variable, function, or type declarations |
| **Find References** | Find all usages of a symbol |
| **Snippets** | Common code patterns (function, if/else, for, attempt/rescue, etc.) |

## Installation

The extension is available in the [pooria-language repository](https://github.com/xpoorib/pooria-language) and has its own CI job with **89 tests**.

## Syntax Highlighting

The extension recognizes `.por` and `.pooria` file extensions and provides syntax highlighting for:

- **Keywords**: `if`, `then`, `else`, `while`, `do`, `for`, `function`, `let`, `fix`, `use`, etc.
- **Types**: `Int`, `Num`, `Bool`, `Text`, `List`, `Map[Any, Any]`, `Any`, `Void`, etc.
- **Prelude**: `print`, `input`, `len`, `type_of`, `to_text`, `to_int`, `to_num`
- **Literals**: integers (decimal and hex), floats, strings, booleans, nil
- **Comments**: `#` to end of line
- **Operators**: arithmetic, comparison, logical

## Snippets

| Trigger | Description |
|---------|-------------|
| `func` | Function declaration |
| `if` | If statement |
| `ifelse` | If/else statement |
| `while` | While loop |
| `for` | For...from...to loop |
| `forin` | For...in loop |
| `attempt` | Attempt/rescue block |
| `type` | Record type declaration |
| `use` | Use statement |
| `let` | Variable declaration |
| `fix` | Constant declaration |

## Diagnostics

The extension reports:

- Syntax errors (missing `.`, unmatched `end`, etc.)
- Type errors (type mismatches, undefined operations)
- Scope errors (undefined variables, shadowed bindings)
- Module errors (cyclic imports, unresolved modules)

Each diagnostic includes:
- File location (line and column)
- Error message
- Severity (error or warning)

## Configuration

The extension can be configured through VS Code settings:

```json
{
  "pooria.compilerPath": "./por",
  "pooria.formatOnSave": true
}
```

## Related

- [CLI Reference](/tools/cli) — the `por` command
- [REPL](/tools/repl) — interactive POORIA session
- [Debugger & LSP](/tools/debugger) — planned standalone language server
