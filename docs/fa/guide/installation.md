# نصب و راه‌اندازی

POORIA از سورس ساخته می‌شود. کامپایلر، VM، کتابخانه استاندارد و ابزارهای بسته همگی در یک باینری به نام `por` قرار دارند.

## پیش‌نیازها

- **کامپایلر C11**: `gcc` یا `clang` در لینوکس/مک، MSYS2 UCRT64 با MinGW-w64 در ویندوز
- **Make** (GNU Make)
- **Git**

> **MSVC پشتیبانی نمی‌شود.** در ویندوز از MSYS2 UCRT64 استفاده کنید.

## ساخت از سورس

```bash
git clone https://github.com/xpoorib/pooria-language
cd pooria-language
make              # ساخت ./por
```

## تأیید ساخت

```bash
./por version     # باید "pooria 0.1.0" چاپ کند
make test         # مجموعه کامل تست‌ها
```

## پشتیبانی پلتفرم

| پلتفرم | وضعیت |
|---------|--------|
| **لینوکس** (Ubuntu) | ✅ پشتیبانی و تست شده |
| **ویندوز** (MSYS2 UCRT64) | ✅ پشتیبانی و تست شده |
| **مک** | ⚠️ انتظار می‌رود کار کند |
| **MSVC** | ❌ پشتیبانی نمی‌شود |

## اجرای برنامه‌ها

```bash
./por run hello.por       # کامپایل و اجرا
./por build hello.por     # کامپایل به فایل .pbc
./por check hello.por     # فقط تحلیل
./por repl                # REPL تعاملی
```
