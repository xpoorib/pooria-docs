# کتابخانه استاندارد

POORIA شامل **۱۵ ماژول کتابخانه استاندارد** است که در زمان ساخت تعبیه می‌شوند.

## ماژول‌های اصلی

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **Math** | `use Math.` | توابع عددی: sqrt, sin, cos, pow, floor, ceil |
| **Strings** | `use Strings.` | دستکاری متن: find, replace, split, upper, lower |
| **Collections** | `use Collections.` | عملیات لیست/مپ: sort, push, map_list, filter |
| **IO** | `use IO.` | ورودی/خروجی کنسول |
| **Files** | `use Files.` | فایل‌سیستم: read, write, mkdir, lock |
| **Time** | `use Time.` | ساعت: now, clock, sleep, date |
| **Conversion** | `use Conversion.` | تبدیل Any به تایپ مشخص |

## ماژول‌های داده

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **JSON** | `use JSON.` | تجزیه/سریال‌سازی JSON |
| **Binary** | `use Binary.` | بافر بایت، رمزگذاری، CRC32 |
| **Encoding** | `use Encoding.` | Base64, hex |

## ماژول‌های شبکه

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **Net** | `use Net.` | سوکت TCP |
| **HTTP** | `use HTTP.` | کلاینت HTTP |

## استک اپلیکیشن

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **Web** | `use Web.` | سرور HTTP با مسیریابی و میان‌افزار |
| **API** | `use API.` | پاکت‌های REST JSON و اعتبارسنجی |
| **DB** | `use DB.` | دیتابیس کلید-مقدار پایدار با WAL |

## پرلود

```pooria
print(v as Any) as Void
input(prompt as Text) as Text
len(v as Any) as Int
type_of(v as Any) as Text
to_text(v as Any) as Text
to_int(v as Text) as Int
to_num(v as Text) as Num
assert(cond as Bool, msg as Text) as Void
```
