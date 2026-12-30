# Conversion

```pooria
use Conversion.
```

تبدیل‌های صریح و بررسی‌شده از `Any` به تایپ‌های مشخص. POORIA هرگز `Any` را به یک تایپ مشخص به‌صورت ضمنی جریان نمی‌دهد — این توابع تبدیل را در زمان اجرا انجام می‌دهند.

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Conversion.expect_int` | `(v as Any) as Int` | تبدیل به Int؛ اگر Int نبود fault |
| `Conversion.expect_num` | `(v as Any) as Num` | تبدیل به Num؛ Int را هم می‌پذیرد (پهن می‌شود) |
| `Conversion.expect_text` | `(v as Any) as Text` | تبدیل به Text؛ اگر Text نبود fault |
| `Conversion.expect_bool` | `(v as Any) as Bool` | تبدیل به Bool؛ اگر Bool نبود fault |
| `Conversion.expect_list` | `(v as Any) as List[Any]` | برگرداندن همان لیست به تایپ `List[Any]` |
| `Conversion.expect_map` | `(v as Any) as Map[Any, Any]` | برگرداندن همان مپ به تایپ `Map[Any, Any]` |
| `Conversion.expect_func` | `(v as Any) as Func` | پذیرش کلوزرها و توابع بوم‌مل |

## رفتار

- وقتی مقدار تایپ موردنیاز را دارد، آن را برمی‌گرداند.
- `expect_num` همچنین `Int` را می‌پذیرد و پهن می‌شود.
- `expect_list`/`expect_map` **همان** شیء را برمی‌گردند (بدون کپی)، تایپ‌شده به عنوان `List[Any]`/`Map[Any, Any]`.
- در غیر این صورت، یک `fault` قابل‌گرفتن نام تایپ واقعی را raised می‌کند: `"expected Int, got Text"`.

## مثالها

### کار با داده‌های JSON

```pooria
use JSON.
use Conversion.

let data be JSON.parse("{\"name\": \"Alice\", \"age\": 30}").
let obj be Conversion.expect_map(data).

let name be Conversion.expect_text(obj["name"]).
let age be Conversion.expect_int(obj["age"]).

print(name + " is " + to_text(age) + " years old").
# Alice is 30 years old
```

### تبدیل ایمن با مدیریت خطا

```pooria
use Conversion.

function safe_int(v as Any) as Int
  attempt
    return Conversion.expect_int(v).
  rescue e as Error
    return 0.
  end
end

print(to_text(safe_int(42))).       # 42
print(to_text(safe_int("hello")).   # 0 (fault گرفتنی شد)
```

### کار با List[Any]

```pooria
use Conversion.

let items as List[Any] be [1, 2, 3].
let typed be Conversion.expect_list(items).
# typed List[Any] است — همان شیء، بدون کپی

for item in typed do
  let n be Conversion.expect_int(item).
  print(to_text(n * 2)).
end
```
