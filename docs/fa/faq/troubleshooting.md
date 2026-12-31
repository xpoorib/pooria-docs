# رفع اشکالات

## مسائل کامپایل

### `make` با «command not found» شکست می‌خورد

تأمین کنید که یک کامپایل‌ر C11 و make نصب شده‌اند:

```bash
# Ubuntu/Debian
sudo apt install build-essential

# macOS (Xcode)
xcode-select --install

# ویندوز (MSYS2)
pacman -S mingw-w64-ucrt-x86_64-gcc make
```

### `make` روی ویندوز با خطای MSVC شکست می‌خورد

POORIA MSVC را پشتیبانی نمی‌کند. از **MSYS2 UCRT64** با **MinGW-w64** استفاده کنید:

1. [MSYS2](https://www.msys2.org/) را نصب کنید
2. ترمینال UCRT64 را باز کنید
3. `pacman -S mingw-w64-ucrt-x86_64-gcc make git` را اجرا کنید
4. کلونو و کامپایل کنید

## خطای کامپایل

### «undefined variable 'X'»

یک متغیر را قبل از تعریف استفاده می‌کنید، یا فراموش کرده‌اید یک ماژول را وارد کنید:

```pooria
# اشتباه
print(to_text(x)).     # x هنوز تعریف نشده
let x be 42.

# درست
let x be 42.
print(to_text(x)).
```

برای اعضای ماژول:

```pooria
# اشتباه
print(to_text(Math.sqrt(4.0))).    # Math وارد نشده

# درست
use Math.
print(to_text(Math.sqrt(4.0))).
```

### «type mismatch: expected Int, got Text»

POORIA استاتیک‌تایب‌دار است. تایپ‌های خود را بررسی کنید:

```pooria
# اشتباه
let x as Int be "hello".     # Text Int نیست

# درست
let x as Text be "hello".
# یا
let x be to_int("42").       # تجزیه Text به Int
```

### «expected statement, got 'end'»

احتمالاً در برخی‌جا `.` را فراموش کرده‌اید:

```pooria
# اشتباه
if x > 0 then
  print("positive")     # فقدان .
end

# درست
if x > 0 then
  print("positive").     # نقطه اینجا
end
```

### «cannot assign to a fix binding»

تعریف‌های `fix` غیرقابل تغییر هستند:

```pooria
# اشتباه
fix PI be 3.14.
set PI to 3.15.          # خطای کامپایل

# از let برای مقادیر تغییرپذیر استفاده کنید
let pi be 3.14.
set pi to 3.15.          # OK
```

## خطای زمان اجرا

### «division by zero»

```pooria
# همیشه مقسوم‌نده را بررسی کنید
if divisor != 0 then
  let result be numerator / divisor.
end
```

یا آن را دستگیر کنید:

```pooria
attempt
  let result be numerator / divisor.
rescue e as Error
  print("Cannot divide: " + e.message).
end
```

### «index out of range»

قبل از ایندکس کردن، محدوده لیست را بررسی کنید:

```pooria
let items be [1, 2, 3].
if i >= 0 and i < len(items) then
  print(to_text(items[i])).
end
```

### «integer overflow in +»

اعداد صحیح ۶۴ بیتی می‌توانند سرریز کنند. برای محاسبات بزرگ از `Num` استفاده کنید:

```pooria
# این سرریز می‌کند
let huge as Int be 9223372036854775807.
let bigger be huge + 1.     # خطای زمان اجرا!

# از Num برای مقادیر بزرگ استفاده کنید
let large as Num be 1e18.
let result be large + 1.0.    # OK
```

### «pooria: uncaught error»

خطا توسط هیچ بلوک `attempt`/`rescue` دستگیر نشد. مدیریت خطا اضافه کنید:

```pooria
attempt
  # کد خود اینجا
rescue e as Error
  print("Error (" + e.kind + "): " + e.message).
end
```

## مسائل پادکست‌منجر

### «unknown module 'X' … run 'por install X'»

پادکست نصب نشده است:

```bash
por install package-name --registry URL
```

### «SHA-256 mismatch»

یک فایل نصب‌شده تغییر کرده است. دوباره نصب کنید:

```bash
por remove package-name
por install package-name --registry URL
```

### «dependency conflict»

دو پادکست نسخه‌های نامناسب یک وابستگی را می‌خواهند. محدوده‌های نسخه `pooria.json` خود را بررسی کنید و در نظر بگیرید:
- استفاده از `por update` برای تجزیه دوباره
- تنظیم محدوده‌های نسخه
- گزارش تعارض به سازنده پادکست

## مسائل سرور وب

### «Connection refused»

- بررسی کنید که پورت در استفاده نیست: `lsof -i :8080`
- یک پورت متفاوت امتحان کنید
- تأمین کنید که host صحیح است (`127.0.0.1` برای localhost، `0.0.0.0` برای همه رابط‌ها)

### «curl: command not found»

کلاینت HTTP نیازمند `curl` در `PATH` شماست:

```bash
# Ubuntu/Debian
sudo apt install curl

# macOS (پیش‌نصب‌شده)
# ویندوز (MSYS2)
pacman -S curl
```

## دریافت کمک

- **Issueهای GitHub**: [github.com/xpoorib/pooria-language/issues](https://github.com/xpoorib/pooria-language/issues)
- **کد منبع**: [github.com/xpoorib/pooria-language](https://github.com/xpoorib/pooria-language)
