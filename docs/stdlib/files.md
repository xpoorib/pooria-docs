# Files

```pooria
use Files.
```

Filesystem operations. All paths are `Text`. Failures raise catchable `Error` values (kind `io` or `fs`).

## File Operations

| Function | Signature | Description |
|----------|-----------|-------------|
| `Files.read` | `(path as Text) as Text` | Read entire file as text |
| `Files.write` | `(path as Text, content as Text) as Void` | Write text to file (creates/truncates) |
| `Files.append` | `(path as Text, content as Text) as Void` | Append text to file |
| `Files.exists` | `(path as Text) as Bool` | Whether path exists (never raises) |
| `Files.remove` | `(path as Text) as Void` | Remove a file |
| `Files.read_lines` | `(path as Text) as List[Text]` | Read file, split on `\n` |
| `Files.size` | `(path as Text) as Int` | Byte length of a regular file |
| `Files.mtime` | `(path as Text) as Int` | Modification time in epoch seconds |
| `Files.copy` | `(src as Text, dst as Text) as Void` | Copy file (atomic via temp+rename) |
| `Files.move` | `(src as Text, dst as Text) as Void` | Rename/move file |

## Directory Operations

| Function | Signature | Description |
|----------|-----------|-------------|
| `Files.mkdir` | `(path as Text) as Void` | Create directory |
| `Files.is_file` | `(path as Text) as Bool` | Is a regular file? |
| `Files.is_dir` | `(path as Text) as Bool` | Is a directory? |
| `Files.list` | `(path as Text) as List[Text]` | List directory entries |
| `Files.rmdir` | `(path as Text) as Void` | Remove empty directory |
| `Files.remove_all` | `(path as Text) as Void` | Remove tree recursively |
| `Files.cwd` | `() as Text` | Current working directory |
| `Files.is_symlink` | `(path as Text) as Bool` | Is a symbolic link? (always `false` on Windows) |

## Path Utilities

| Function | Signature | Description |
|----------|-----------|-------------|
| `Files.join` | `(a as Text, b as Text) as Text` | Join with single `/` |
| `Files.normalize` | `(path as Text) as Text` | Collapse `//`, `.`, `..`; no symlink resolution |
| `Files.temp_file` | `() as Text` | Create temp file under `$TMPDIR` |
| `Files.temp_dir` | `() as Text` | Create temp directory under `$TMPDIR` |

## Environment Variables

| Function | Signature | Description |
|----------|-----------|-------------|
| `Files.env` | `(name as Text) as Text` | Get env var (empty string if unset) |
| `Files.env_or` | `(name as Text, fallback as Text) as Text` | Get env var with fallback |
| `Files.set_env` | `(name as Text, value as Text) as Void` | Set env var |

## Advisory Locks

```pooria
Files.lock(path as Text, timeout_ms as Int) as Bool
Files.unlock(path as Text) as Bool
```

- `lock` takes an **exclusive** OS-level lock (`fcntl` on POSIX, `LockFileEx` on Windows).
- Retries every 10 ms up to `timeout_ms` (0 = one try).
- Returns `true` when held; `false` on timeout/failure.
- Re-locking the same path in the same process is idempotent `true`.
- `unlock` releases the lock (`true`), or `false` when not held.
- Lock files are **never deleted** on unlock.
- Max 64 held locks per process.

```pooria
use Files.

if Files.lock("data.lock", 5000) then
  # exclusive access for up to 5 seconds
  Files.write("data.txt", "updated").
  Files.unlock("data.lock").
else
  print("could not acquire lock").
end
```

## Examples

```pooria
use Files.

# Write and read
Files.write("output.txt", "Hello, POORIA!").
let content be Files.read("output.txt").
print(content).

# Check existence
if Files.exists("config.json") then
  let config be Files.read("config.json").
  print(config).
else
  print("No config found").
end

# Directory listing
Files.mkdir("output").
for entry in Files.list("output") do
  print(entry).
end

# Environment
let home be Files.env_or("HOME", "/tmp").
print("Home: " + home).
```

## Error Behavior

- `read`/`write`/`append`/`remove` raise `io` errors on failure.
- `exists` returns `false` rather than raising.
- `size`/`mtime` fault (kind `fs`) when the file is missing or not a regular file.
- `set_env` ignores names containing `=`.
- `temp_file`/`temp_dir`: caller owns and must clean up.
