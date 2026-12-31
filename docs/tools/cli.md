# CLI Reference

The `por` command is the single entry point for all POORIA tooling — compiler, VM, REPL, formatter, package manager, and more.

## Synopsis

```bash
por <command> [options] [arguments]
```

## Commands

### Compilation & Execution

| Command | Description |
|---------|-------------|
| `por run <file.por>` | Compile and execute a POORIA source file |
| `por run <file.pbc>` | Execute a verified bytecode file |
| `por build <file.por>` | Compile to a `.pbc` file (verified on load) |
| `por check <file.por>` | Parse + analyze + verify, don't run |
| `por dis <file>` | Disassemble `.por` or `.pbc` files |

### Testing & Formatting

| Command | Description |
|---------|-------------|
| `por test [paths...]` | Run `*_test.por` programs |
| `por fmt [--check] <path>` | Format source in place; comments preserved |
| `por lint <path>` | Lint source files |
| `por doc <path>` | Generate documentation |
| `por clean [directory]` | Recursively remove `*.pbc` under `directory` (default: current) |

### REPL

| Command | Description |
|---------|-------------|
| `por repl` | Start the interactive REPL (declarations persist) |

### Package Manager

| Command | Description |
|---------|-------------|
| `por init [directory]` | Create a new project |
| `por install [name[@version]]` | Add a dependency |
| `por remove <name>` | Remove a dependency |
| `por update [name]` | Re-resolve versions |
| `por list` | List installed packages |
| `por search <query>` | Search the registry |
| `por info <name>` | Show package metadata |
| `por verify` | Re-check all file checksums |
| `por publish [--upload]` | Pack and optionally upload a package |
| `por validate <path>...` | Validate manifests, lockfiles, archives |

### Information

| Command | Description |
|---------|-------------|
| `por version` | Print version (`pooria 0.1.0`) |
| `por --help` | Show help |

## Exit Codes

| Code | Meaning |
|------|---------|
| `0` | Success |
| `1` | Handled failure (with `pooria: …` on stderr) |
| `2` | Usage error |

## Examples

```bash
# Compile and run
por run hello.por

# Compile to bytecode
por build app.por          # creates app.pbc

# Run bytecode
por run app.pbc

# Check without running
por check app.por

# Format code
por fmt src/

# Run tests
por test tests/

# Disassemble bytecode
por dis app.pbc

# Start REPL
por repl
```
