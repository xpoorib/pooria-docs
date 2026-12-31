# JSON

```pooria
use JSON.
```

تجزیه و سریال‌سازی JSON. خواننده/نویسنده، محدود به عمق، سخت‌گیر، و فازتست‌شده است.

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `JSON.parse` | `(text as Text) as Any` | تجزیه متن JSON → مقدار POORIA |
| `JSON.stringify` | `(value as Any) as Text` | مقدار POORIA → متن JSON فشرده |
| `JSON.stringify_pretty` | `(value as Any) as Text` | مقدار POORIA → JSON با ۲۰ space indentation |
| `JSON.valid` | `(text as Text) as Bool` | `true` وقتی متن تجزیه می‌شود؛ هرگز fault نمی‌شود |

## نقشه‌برداری تایپ

### parse: JSON → POORIA

| JSON | POORIA |
|------|--------|
| `null` | `nil` |
| `true` / `false` | `Bool` |
| اعداد صحیح (در ±۹·۱۰¹⁵) | `Int` |
| اعداد دیگر | `Num` |
| رشته‌ها | `Text` (UTF-8، `\uXXXX` و pasangan surrogate رمزگشایی‌شده) |
| آرایه‌ها | `List` |
| اشیاء | `Map[Text, …]` (کلیدهای تکراری حذف‌شده) |

### stringify: POORIA → JSON

| POORIA | JSON |
|--------|------|
| `nil` | `null` |
| `Bool` | `true` / `false` |
| `Int` | Number |
| `Num` | Number |
| `Text` | String |
| `List` | Array |
| `Map[Any, Any]` | Object |
| رکورد | Object (نام‌های فیلد به عنوان کلید) |

توابع، خطاهای، ماژول‌ها و گمانه‌شونده‌ها **نماینده‌شده نیستند**.

## محدوده‌ها

- تودرتو عمیق‌تر از **۶۴ سطح** رد می‌شود.
- ورود معتبر، یک `fault` قابل‌گرفتن از نوع `"json"` raised می‌کند.
- خروجی فشرده، بدون خط جدید انتها.
- کلیدهای مپ به عنوان متن rendering می‌شوند (`Text` همان‌طور که هست؛ `Int`، `Bool`، `Nil`، `Num` به الفبای JSON خودشان).

## دسترسی دینامیک

 یک مقدار تجزیه‌شده، `Any` است. آن را ایندکس کنید (`d["key"]` `Any` برمی‌گرداند) یا با ماژول `Conversion` محدود کنید:

```pooria
use JSON.
use Conversion.

let data be JSON.parse("{\"items\": [1, 2, 3]}").
let obj be Conversion.expect_map(data).
let items be Conversion.expect_list(obj["items"]).
```

## مثالها

### تجزیه

```pooria
use JSON.

let text be "{\"name\": \"Alice\", \"scores\": [95, 87, 92]}".
let data be JSON.parse(text).
print(data["name"]).                  # Alice
```

### سریال‌سازی

```pooria
use JSON.

let record be {"name": "Bob", "age": 25, "active": true}.
print(JSON.stringify(record)).
# {"name":"Bob","age":25,"active":true}

print(JSON.stringify_pretty(record)).
# {
#   "name": "Bob",
#   "age": 25,
#   "active": true
# }
```

### validate

```pooria
use JSON.

print(to_text(JSON.valid("{\"a\": 1}"))).   # true
print(to_text(JSON.valid("{bad json"))).    # false
```

### مدیریت خطا

```pooria
use JSON.

attempt
  let data be JSON.parse("{invalid}").
rescue e as Error
  print("خطای JSON: " + e.message).
  print("نوع: " + e.kind).             # "json"
end
```
