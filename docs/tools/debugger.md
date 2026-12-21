# Debugger & LSP

<span class="badge badge-planned">Planned</span>

::: warning Not Yet Available
The standalone Language Server Protocol (LSP) server (`por lsp`) and debugger are **not yet implemented** in POORIA 0.1. They are part of the staged roadmap. See [ROADMAP.md](https://github.com/xpoorib/pooria-language/blob/main/ROADMAP.md) for planned stages.
:::

## Current State

### What Works Now

- **VS Code Extension** — syntax highlighting, diagnostics, completion, hover, go-to-definition, go-to-references, and snippets (89 tests, own CI job). See [VS Code Extension](/tools/vscode).
- **REPL** — interactive read-eval-print loop with persistent declarations. See [REPL](/tools/repl).
- **`por check`** — parse + analyze without running. Reports all errors with file/line/col.
- **`por fmt`** — source code formatter that preserves comments.
- **`por lint`** — linter for source files.
- **`por doc`** — documentation generator.

### What's Planned

| Feature | Status | Notes |
|---------|--------|-------|
| Standalone LSP (`por lsp`) | ❌ Planned | Language-agnostic server |
| Interactive debugger | ❌ Planned | Step, breakpoints, inspection |
| `finally` blocks | ❌ Planned | Error handling completeness |
| Async runtime | ⚠️ Staged | Foundation documented, not claimed |

## VS Code Diagnostics (Available Now)

The VS Code extension provides editor diagnostics that serve as a substitute for a standalone LSP:

- **Syntax errors** with file/line/col locations
- **Type errors** from semantic analysis
- **Unresolved names** (missing `use` statements, undefined variables)
- **Unused variable** warnings
- **Hover information** showing types and signatures
- **Go to definition** for variables, functions, and types
- **Find references** across the project

## Error Diagnostics

The compiler already provides detailed error messages:

```
pooria: error in hello.por:5:10:
  undefined variable 'counte' (did you mean 'counter'?)

pooria: error in hello.por:12:5:
  type mismatch: expected Int, got Text
  in argument 1 of call to 'add'
```

Each error includes:
- File path
- Line and column (1-based)
- Error category
- Contextual message

## Planned Debugger Features

The roadmap envisions:

- **Breakpoints** — set/clear on source lines
- **Step execution** — step into, over, out
- **Variable inspection** — view locals, globals, closure captures
- **Stack trace** — full call chain at any point
- **Expression evaluation** — evaluate expressions in context
- **Watch expressions** — monitor values across steps

## Planned LSP Features

The standalone LSP server would provide:

- **Workspace-wide diagnostics**
- **Auto-completion** with context-aware suggestions
- **Signature help** for function calls
- **Rename refactoring**
- **Code actions** (quick fixes)
- **Document symbols** (outline)
- **Workspace symbols**

These features would be editor-agnostic, usable from any LSP-compatible editor (Vim, Emacs, Sublime, etc.).
