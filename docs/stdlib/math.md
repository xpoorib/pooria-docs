# Math

```pooria
use Math.
```

Numeric helper functions. All trigonometric functions use radians. `log` is the **natural** logarithm.

## Functions

### Root and Power

| Function | Signature | Description |
|----------|-----------|-------------|
| `Math.sqrt` | `(x as Num) as Num` | Square root |
| `Math.pow` | `(base as Num, exp as Num) as Num` | Power |
| `Math.exp` | `(x as Num) as Num` | e^x |
| `Math.log` | `(x as Num) as Num` | Natural logarithm |

### Trigonometry

| Function | Signature | Description |
|----------|-----------|-------------|
| `Math.sin` | `(x as Num) as Num` | Sine |
| `Math.cos` | `(x as Num) as Num` | Cosine |
| `Math.tan` | `(x as Num) as Num` | Tangent |
| `Math.atan2` | `(y as Num, x as Num) as Num` | Two-argument arctangent |

### Absolute Value

| Function | Signature | Description |
|----------|-----------|-------------|
| `Math.abs` | `(x as Num) as Num` | Absolute value (Num) |
| `Math.iabs` | `(x as Int) as Int` | Absolute value (Int) |

### Min, Max, Clamp

| Function | Signature | Description |
|----------|-----------|-------------|
| `Math.min` | `(a as Num, b as Num) as Num` | Minimum of two Nums |
| `Math.max` | `(a as Num, b as Num) as Num` | Maximum of two Nums |
| `Math.clamp` | `(x as Num, lo as Num, hi as Num) as Num` | Clamp x to [lo, hi] |

### Rounding (Num → Int)

| Function | Signature | Description |
|----------|-----------|-------------|
| `Math.floor` | `(x as Num) as Int` | Round toward -∞ |
| `Math.ceil` | `(x as Num) as Int` | Round toward +∞ |
| `Math.round` | `(x as Num) as Int` | Round to nearest |
| `Math.trunc` | `(x as Num) as Int` | Truncate toward zero |

### Sign

| Function | Signature | Description |
|----------|-----------|-------------|
| `Math.sign` | `(x as Int) as Int` | Returns -1, 0, or 1 |

## Examples

```pooria
use Math.

# Square root
print(to_text(Math.sqrt(16.0))).        # 4

# Trigonometry
print(to_text(Math.sin(0.0))).          # 0
print(to_text(Math.cos(0.0))).          # 1

# Power and log
print(to_text(Math.pow(2.0, 10.0))).    # 1024
print(to_text(Math.log(1.0))).          # 0

# Rounding
print(to_text(Math.floor(3.7))).        # 3
print(to_text(Math.ceil(3.2))).         # 4
print(to_text(Math.round(3.5))).        # 4
print(to_text(Math.trunc(-3.7))).       # -3

# Clamping
print(to_text(Math.clamp(15.0, 0.0, 10.0))).  # 10
```

## Num Behavior

`Num` is IEEE-754 binary64 with **no** extra checks:
- Overflow yields `inf`
- Invalid operations yield `NaN`
- `NaN != NaN` is `true`
- Comparisons involving `NaN` are `false`
