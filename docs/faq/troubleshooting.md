# Troubleshooting

## Build Issues

### `make` fails with "command not found"

Ensure you have a C11 compiler and Make installed:

```bash
# Ubuntu/Debian
sudo apt install build-essential

# macOS (Xcode)
xcode-select --install

# Windows (MSYS2)
pacman -S mingw-w64-ucrt-x86_64-gcc make
```

### `make` fails on Windows with MSVC errors

POORIA does not support MSVC. Use **MSYS2 UCRT64** with **MinGW-w64**:

1. Install [MSYS2](https://www.msys2.org/)
2. Open the UCRT64 terminal
3. Run `pacman -S mingw-w64-ucrt-x86_64-gcc make git`
4. Clone and build

## Compilation Errors

### "undefined variable 'X'"

You're using a variable before declaring it, or forgot to import a module:

```pooria
# WRONG
print(to_text(x)).     # x not declared yet
let x be 42.

# CORRECT
let x be 42.
print(to_text(x)).
```

For module members:

```pooria
# WRONG
print(to_text(Math.sqrt(4.0))).    # Math not imported

# CORRECT
use Math.
print(to_text(Math.sqrt(4.0))).
```

### "type mismatch: expected Int, got Text"

POORIA is statically typed. Check your types:

```pooria
# WRONG
let x as Int be "hello".     # Text is not Int

# CORRECT
let x as Text be "hello".
# or
let x be to_int("42").       # parse Text to Int
```

### "expected statement, got 'end'"

You likely forgot a `.` somewhere:

```pooria
# WRONG
if x > 0 then
  print("positive")     # missing .
end

# CORRECT
if x > 0 then
  print("positive").     # period here
end
```

### "cannot assign to a fix binding"

`fix` declarations are immutable:

```pooria
# WRONG
fix PI be 3.14.
set PI to 3.15.          # compile error

# Use let for mutable values
let pi be 3.14.
set pi to 3.15.          # OK
```

## Runtime Errors

### "division by zero"

```pooria
# Always check the divisor
if divisor != 0 then
  let result be numerator / divisor.
end
```

Or catch it:

```pooria
attempt
  let result be numerator / divisor.
rescue e as Error
  print("Cannot divide: " + e.message).
end
```

### "index out of range"

Check list bounds before indexing:

```pooria
let items be [1, 2, 3].
if i >= 0 and i < len(items) then
  print(to_text(items[i])).
end
```

### "integer overflow in +"

64-bit integers can overflow. Use `Num` for large calculations:

```pooria
# This will overflow
let huge as Int be 9223372036854775807.
let bigger be huge + 1.     # runtime error!

# Use Num for large values
let large as Num be 1e18.
let result be large + 1.0.    # OK
```

### "pooria: uncaught error"

The error was not caught by any `attempt`/`rescue` block. Add error handling:

```pooria
attempt
  # your code here
rescue e as Error
  print("Error (" + e.kind + "): " + e.message).
end
```

## Package Manager Issues

### "unknown module 'X' … run 'por install X'"

The package isn't installed:

```bash
por install package-name --registry URL
```

### "SHA-256 mismatch"

An installed file has been modified. Reinstall:

```bash
por remove package-name
por install package-name --registry URL
```

### "dependency conflict"

Two packages require incompatible versions of the same dependency. Check your `pooria.json` version ranges and consider:
- Using `por update` to re-resolve
- Adjusting version ranges
- Reporting the conflict to the package maintainer

## Web Server Issues

### "Connection refused"

- Check that the port is not in use: `lsof -i :8080`
- Try a different port
- Ensure the host is correct (`127.0.0.1` for localhost, `0.0.0.0` for all interfaces)

### "curl: command not found"

The HTTP client requires `curl` in your `PATH`:

```bash
# Ubuntu/Debian
sudo apt install curl

# macOS (pre-installed)
# Windows (MSYS2)
pacman -S curl
```

## Getting Help

- **GitHub Issues**: [github.com/xpoorib/pooria-language/issues](https://github.com/xpoorib/pooria-language/issues)
- **Source code**: [github.com/xpoorib/pooria-language](https://github.com/xpoorib/pooria-language)
