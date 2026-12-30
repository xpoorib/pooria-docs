# Binary

```pooria
use Binary.
```

بافرهای بایت، ورودی/خروجی فایل باینری رندوم-اکسس، رمزگذاری عدد و عدد اعشاری با پهنای ثابت، checksum، و تبدیل hex.

## مقادیر بایت

داده باینری یک `List[Int]` است که همه عناصر آن در `0..255` هستند. هر مرز آن را بررسی می‌کند: دادن یک غیر-`Int`، مقدار منفی، یا مقدار بالاتر از ۲۵۵، یک fault قابل‌گرفتن نام عنصر مقصر raised می‌کند. هیچ API خالی raw memory برمی‌دارد.

## دستگیره‌های فایل

`Binary.open(path, mode)` یک دستگیره `Int` غیرشفاف برمی‌گرداند.

| حالت | معنا |
|------|-------|
| `"read"` | باز کردن فایل موجود برای خواندن فقط |
| `"write"` | ایجاد یا بریدن، سپس خواندن/نوشتن |
| `"append"` | ایجاد اگر فقدان بود؛ همه نوشته‌ها به انتها |
| `"update"` | ایجاد اگر فقدان بود بدون بریدن؛ خواندن/نوشتن |

هر عملیات دستگیره را بررسی می‌کند. باز کردن یک فایل فقدان‌شده برای `"read"`، `io` raised می‌کند.

## عملیات فایل

| تابع | توضیح |
|-------|--------|
| `Binary.size(h)` | اندازه فایل به بایت (ابتدا flush) |
| `Binary.tell(h)` | مکان فعلی |
| `Binary.seek(h, off, whence)` | جستجو: `whence` = `"start"` / `"current"` / `"end"` |
| `Binary.read(h, n)` | خواندن تا n بایت از مکان فعلی |
| `Binary.read_at(h, off, n)` | خواندن در offset مطلق ( مکان فعلی را نگه می‌دارد) |
| `Binary.write(h, bytes)` | نوشتن بایت‌ها، برمی‌گرداند بایت نوشته‌شده |
| `Binary.write_at(h, off, bytes)` | نوشتن در offset مطلق ( مکان فعلی را نگه می‌دارد) |
| `Binary.truncate(h, size)` | تغییر اندازه فایل (رشد با بایت‌های صفر) |
| `Binary.flush(h)` | flush buffer stdio به OS |
| `Binary.sync(h)` | flush + `fsync`/`_commit` (پایدار) |
| `Binary.close(h)` | بستن دستگیره |

## محدوده‌ها

- خواندن: محدود به **۴ MiB** در هر فراخوانی
- نوشتن: محدود به **۶۴ MiB** در هر فراخوانی
- حداکثر **۶۴** فایل همزمان باز

## رمزگذاری عدد

```pooria
Binary.encode_int(value, width, signed, little) as List[Int]
Binary.decode_int(data, offset, width, signed, little) as Int
```

- `width`: ۱، ۲، ۴، یا ۸ بایت
- `signed`: تفسیر two's-complement
- `little`: `true` = little-endian، `false` = big-endian
- مقادیر که در پهنای درخواستی گنجایش ندارند، **fault** می‌کنند (بریدن خاموش ندارد)

## رمزگذاری عدد اعشاری

```pooria
Binary.encode_float(value, width, little) as List[Int]
Binary.decode_float(data, offset, width, little) as Num
```

- `width`: ۴ (f32) یا ۸ (f64)، IEEE 754
- تبدیل f32 بر اساس گردش IEEE است

## checksum

```pooria
Binary.crc32(data as List[Int]) as Int
```

CRC-32 (IEEE 802.3، reflected، poly `0xEDB88320`). `crc32(str_bytes("123456789"))` برابر است با `3421780262` (`0xCBF43926`).

::: warning
CRC-32 پذیریاسستگی‌های تصادفی را شناسایی می‌کند؛ **یک مکانيزم احراز هویت نیست**.
:::

## متن و hex

| تابع | توضیح |
|-------|--------|
| `Binary.str_bytes(text)` | بایت‌های UTF-8 متن |
| `Binary.bytes_str(data)` | رمزگشایی بایت‌ها به متن (در صورت UTF-8 نامعتبر، fault) |
| `Binary.to_hex(data)` | رشته hex کوچک |
| `Binary.from_hex(text)` | رشته hex → بایت‌ها (طول جفت لازم است) |

## عملیات بافر

| تابع | توضیح |
|-------|--------|
| `Binary.zeros(n)` | بافر جدید از n بایت صفر (n در ۰..۱۶ Mi) |
| `Binary.append(b, byte)` | اضافه کردن بایت (۰..۲۵۵)، برمی‌گرداند b |
| `Binary.slice(b, at, count)` | کپی یک محدوده |
| `Binary.concat(a, b)` | بافر جدید؛ نتیجه محدود به ۱۶ Mi |
| `Binary.copy(b)` | کپی عمیق |
| `Binary.equal(a, b)` | هم‌ارزی بایت به بایت |
| `Binary.compare(a, b)` | lexicographic −۱/۰/۱ |

## مثال

```pooria
use Binary.

# نوشتن داده باینری
let h be Binary.open("data.bin", "write").
Binary.write(h, Binary.encode_int(42, 4, true, true)).
Binary.write(h, Binary.encode_float(3.14, 8, true)).
Binary.close(h).

# خواندن دوباره
let h2 be Binary.open("data.bin", "read").
let buf be Binary.read(h2, 12).
let val be Binary.decode_int(buf, 0, 4, true, true).
let pi be Binary.decode_float(buf, 4, 8, true).
Binary.close(h2).

print(to_text(val)).    # 42
print(to_text(pi)).     # 3.14
```
