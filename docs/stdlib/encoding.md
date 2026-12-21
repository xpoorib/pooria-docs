# Encoding

```pooria
use Encoding.
```

Codec module for text/bytes boundaries.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `Encoding.base64_encode` | `(data as List[Int]) as Text` | RFC 4648 with `=` padding |
| `Encoding.base64_decode` | `(text as Text) as List[Int]` | Strict base64 decode |
| `Encoding.hex_encode` | `(data as List[Int]) as Text` | Lowercase hex |
| `Encoding.hex_decode` | `(text as Text) as List[Int]` | Hex decode (even length required) |

## Base64

- Standard alphabet: `A-Za-z0-9+/`
- Decode is **strict and canonical**: length must be a multiple of 4, only alphabet characters, `=` only in the final position (at most two), and surviving trailing bits must be zero.
- Any violation raises a catchable fault naming the reason.
- Binary-safe: decoded result may contain any byte 0..255.

## Hex

- Lowercase output for encode.
- Decode requires even length and hex digits only.
- Also available at `Binary.to_hex`/`Binary.from_hex` (identical).

## Examples

```pooria
use Encoding.
use Binary.

# Base64
let data be Binary.str_bytes("Hello, World!").
let encoded be Encoding.base64_encode(data).
print(encoded).                          # SGVsbG8sIFdvcmxkIQ==

let decoded be Encoding.base64_decode(encoded).
print(Binary.bytes_str(decoded)).        # Hello, World!

# Hex
let hex be Encoding.hex_encode(data).
print(hex).                              # 48656c6c6f2c20576f726c6421
```
