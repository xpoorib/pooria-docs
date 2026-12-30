# Encoding

```pooria
use Encoding.
```

ماژول codec برای مرزهای متن/بایت. Hex در این مكان برای قابلیت کشف بازشده شده است؛ همچنین در `Binary.to_hex` / `Binary.from_hex` باقی می‌ماند (معنای یکسان، spec ۱۲٫۱۰).

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Encoding.base64_encode` | `(data as List[Int]) as Text` | RFC 4648 با `=` padding |
| `Encoding.base64_decode` | `(text as Text) as List[Int]` | رمزگشایی base64 سخت‌گیر |
| `Encoding.hex_encode` | `(data as List[Int]) as Text` | hex کوچک |
| `Encoding.hex_decode` | `(text as Text) as List[Int]` | رمزگشایی hex (طول جفت لازم است) |

## Base64

- الفبای استاندارد: `A-Za-z0-9+/`
- رمزگشایی **سخت‌گیر و kanonikal** است: طول باید مضرب ۴ باشد، فقط حرف‌های الفبا، `=` فقط در مکان نهایی (حداکثر دو)، و بیت‌های انتهای باقی‌مانده باید صفر باشند.
- هر نقض، یک fault قابل‌گرفتن نام دلیل raised می‌کند — هیچ پذیرش سهل‌گیرانه، هیچ بریدن خاموش.
- رمزگشایی binary-safe است: نتیجه می‌تواند هر بایت ۰..۲۵۵ را داشته باشد.

## Hex

- خروجی کوچک برای encode.
- رمزگشایی طول جفت و فقط رقم hex را نیاز دارد.
- همچنین در `Binary.to_hex`/`Binary.from_hex` در دسترس است (یکسان).

## مثالها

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

## در ۰٫۱ نیست

- زیرمجموعه‌های base64 امن URL
- Base32
- فشرده‌سازی
- هر hashing رمزنگاری (به [Web](/fa/stdlib/web) و [API](/fa/stdlib/api) مراجعه کنید: در ۰٫۱ هیچ الگوریتم رمزی موجود نیست)
