# IO

```pooria
use IO.
```

Console I/O functions.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `IO.line` | `() as Text` | Read a line from stdin |
| `IO.die` | `(msg as Text) as Void` | Print `error: msg` and exit with status 1 |

## Examples

```pooria
use IO.

let line be IO.line().
print("You typed: " + line).
```

```pooria
use IO.
use Files.

# Fatal exit when a required file is missing
if not Files.exists("config.txt") then
  IO.die("config.txt is required").
end
```

::: tip
For general-purpose output, use the prelude `print()` function. `IO` is for stdin reading and fatal exits.
:::
