# Binary

```pooria
use Binary.
```

Byte buffers, random-access binary files, fixed-width integer and floating-point encoding, checksums, and hex conversion.

## Byte Values

Binary data is a `List[Int]` whose elements are all in `0..255`. Every boundary validates: non-`Int`, negative, or >255 values raise a catchable fault.

## File Handles

`Binary.open(path, mode)` returns an opaque `Int` handle.

| Mode | Semantics |
|------|-----------|
| `"read"` | Open existing file for reading only |
| `"write"` | Create or truncate, then read/write |
| `"append"` | Create if missing; all writes go to the end |
| `"update"` | Create if missing without truncating; read/write |

Every operation validates the handle. Opening a nonexistent file for `"read"` raises `io`.

## File Operations

| Function | Description |
|----------|-------------|
| `Binary.size(h)` | File size in bytes (flushed first) |
| `Binary.tell(h)` | Current position |
| `Binary.seek(h, off, whence)` | Seek: `whence` = `"start"` / `"current"` / `"end"` |
| `Binary.read(h, n)` | Read up to `n` bytes from current position |
| `Binary.read_at(h, off, n)` | Read at absolute offset (preserves position) |
| `Binary.write(h, bytes)` | Write bytes, returns bytes written |
| `Binary.write_at(h, off, bytes)` | Write at absolute offset (preserves position) |
| `Binary.truncate(h, size)` | Resize file (grows with zero bytes) |
| `Binary.flush(h)` | Flush stdio buffer to OS |
| `Binary.sync(h)` | Flush + `fsync`/`_commit` (durable) |
| `Binary.close(h)` | Close the handle |

## Bounds

- Reads: limited to **4 MiB** per call
- Writes: limited to **64 MiB** per call
- Max **64** simultaneously open files

## Integer Encoding

```pooria
Binary.encode_int(value, width, signed, little) as List[Int]
Binary.decode_int(data, offset, width, signed, little) as Int
```

- `width`: 1, 2, 4, or 8 bytes
- `signed`: two's-complement interpretation
- `little`: `true` = little-endian, `false` = big-endian
- Values that don't fit the requested width **fault** (no silent truncation)

## Float Encoding

```pooria
Binary.encode_float(value, width, little) as List[Int]
Binary.decode_float(data, offset, width, little) as Num
```

- `width`: 4 (f32) or 8 (f64), IEEE 754
- f32 conversion follows IEEE rounding

## Checksums

```pooria
Binary.crc32(data as List[Int]) as Int
```

CRC-32 (IEEE 802.3, reflected, poly `0xEDB88320`). `crc32(str_bytes("123456789"))` is `3421780262` (`0xCBF43926`).

::: warning
CRC-32 detects accidental corruption; it is **not** an authentication mechanism.
:::

## Text and Hex

| Function | Description |
|----------|-------------|
| `Binary.str_bytes(text)` | UTF-8 bytes of text |
| `Binary.bytes_str(data)` | Decode bytes to text (faults on invalid UTF-8) |
| `Binary.to_hex(data)` | Lowercase hex string |
| `Binary.from_hex(text)` | Hex string → bytes (even length required) |

## Buffer Operations

| Function | Description |
|----------|-------------|
| `Binary.zeros(n)` | New buffer of `n` zero bytes (n in 0..16 Mi) |
| `Binary.append(b, byte)` | Append byte (0..255), returns `b` |
| `Binary.slice(b, at, count)` | Copy of a range |
| `Binary.concat(a, b)` | New buffer; result capped at 16 Mi |
| `Binary.copy(b)` | Deep copy |
| `Binary.equal(a, b)` | Byte-wise equality |
| `Binary.compare(a, b)` | Lexicographic −1/0/1 |

## Example

```pooria
use Binary.

# Write binary data
let h be Binary.open("data.bin", "write").
Binary.write(h, Binary.encode_int(42, 4, true, true)).
Binary.write(h, Binary.encode_float(3.14, 8, true)).
Binary.close(h).

# Read it back
let h2 be Binary.open("data.bin", "read").
let buf be Binary.read(h2, 12).
let val be Binary.decode_int(buf, 0, 4, true, true).
let pi be Binary.decode_float(buf, 4, 8, true).
Binary.close(h2).

print(to_text(val)).    # 42
print(to_text(pi)).     # 3.14
```
