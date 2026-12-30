# Math

```pooria
use Math.
```

توابع کمک‌عدد. همه توابع تابع‌نمایی با رادیان استفاده می‌کنند. `log` لگarithm **طبیعی** است.

## توابع

### ریشه و توان

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Math.sqrt` | `(x as Num) as Num` | ریشه دوم |
| `Math.pow` | `(base as Num, exp as Num) as Num` | توان |
| `Math.exp` | `(x as Num) as Num` | e^x |
| `Math.log` | `(x as Num) as Num` | لگاریتم طبیعی |

### مثلثات

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Math.sin` | `(x as Num) as Num` | sin |
| `Math.cos` | `(x as Num) as Num` | cos |
| `Math.tan` | `(x as Num) as Num` | tan |
| `Math.atan2` | `(y as Num, x as Num) as Num` | arkatan دو-آرگومان |

### قدر مطلق

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Math.abs` | `(x as Num) as Num` | قدر مطلق (Num) |
| `Math.iabs` | `(x as Int) as Int` | قدر مطلق (Int) |

### min، max، clamp

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Math.min` | `(a as Num, b as Num) as Num` | min دو Num |
| `Math.max` | `(a as Num, b as Num) as Num` | max دو Num |
| `Math.clamp` | `(x as Num, lo as Num, hi as Num) as Num` | x را در [lo, hi] محدود می‌کند |

### گرد کردن (Num → Int)

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Math.floor` | `(x as Num) as Int` | گرد به -∞ |
| `Math.ceil` | `(x as Num) as Int` | گرد به +∞ |
| `Math.round` | `(x as Num) as Int` | گرد به نزدیک‌ترین |
| `Math.trunc` | `(x as Num) as Int` | قطع به سمت صفر |

### علامت

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Math.sign` | `(x as Num) as Int` | -۱، ۰، یا ۱ برمی‌گرداند |

## مثالها

```pooria
use Math.

# ریشه دوم
print(to_text(Math.sqrt(16.0))).        # 4

# مثلثات
print(to_text(Math.sin(0.0))).          # 0
print(to_text(Math.cos(0.0))).          # 1

# توان و لگ
print(to_text(Math.pow(2.0, 10.0))).    # 1024
print(to_text(Math.log(1.0))).          # 0

# گرد
print(to_text(Math.floor(3.7))).        # 3
print(to_text(Math.ceil(3.2))).         # 4
print(to_text(Math.round(3.5))).        # 4
print(to_text(Math.trunc(-3.7))).       # -3

# محدودسازی
print(to_text(Math.clamp(15.0, 0.0, 10.0))).  # 10
```

##رفتار Num

`Num` IEEE-754 binary64 با **بدون** بررسی اضافی است:
- سرریز به `inf` می‌رسد
- عملیات نامعتبر به `NaN` می‌رسد
- `NaN != NaN` `true` است
- مقایسه‌های شامل `NaN` `false` هستند
