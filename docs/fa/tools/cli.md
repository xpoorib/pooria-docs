# مرجع CLI

دستور `por` یک نقطه ورود یک‌تا به همه ابزارهای POORIA است — کامپایل‌ر، VM، REPL، fmt، پادکست‌منجر و غیره.

## synopsis

```bash
por <command> [options] [arguments]
```

## دستورها

### کامپایل و اجرا

| دستور | توضیح |
|--------|--------|
| `por run <file.por>` | کامپایل و اجرای یک فایل منبع POORIA |
| `por run <file.pbc>` | اجرای یک فایل بایت‌کد تأییدشده |
| `por build <file.por>` | کامپایل به فایل `.pbc` (در بارگذاری تأییدشده) |
| `por check <file.por>` | تجزیه + تحلیل + تأیید، بدون اجرا |
| `por dis <file>` | تجزیه `.por` یا `.pbc` |

### تست و fmt

| دستور | توضیح |
|--------|--------|
| `por test [paths...]` | اجرای برنامه‌های `*_test.por` |
| `por fmt [--check] <path>` | fmt منبع در جای خود؛ توضیحات حفظ می‌شود |
| `por lint <path>` | lint فایل‌های منبع |
| `por doc <path>` | تولید مستندات |
| `por clean [directory]` | حذف توکان کامپایل `*.pbc` به‌صورت تو در تو زیر `directory` (پیش‌فرض: فعلی) |

### REPL

| دستور | توضیح |
|--------|--------|
| `por repl` | شروع REPL تعاملی (تعریف‌ها مستمر می‌شوند) |

### پادکست‌منجر

| دستور | توضیح |
|--------|--------|
| `por init [directory]` | ساختن یک پروژه جدید |
| `por install [name[@version]]` | اضافه کردن یک وابستگی |
| `por remove <name>` | حذف یک وابستگی |
| `por update [name]` | تجزیه دوباره نسخه‌ها |
| `por list` | فهرست پادکست‌های نصب‌شده |
| `por search <query>` | جست‌وجو در رجیستری |
| `por info <name>` | نمایش مساعدتی|
| `por verify` | بررسی دوباره همه checksum‌های فایل |
| `por publish [--upload]` | بسته‌بندی و اختياری آپلود یک پادکست |
| `por validate <path>...` | validation manifest، lockfile، archive |

### اطلاعات

| دستور | توضیح |
|--------|--------|
| `por version` | چاپ نسخه (`pooria 0.1.0`) |
| `por --help` | نمایش مساعدتی |

## کد خروجی

| کد | معنا |
|-----|--------|
| `0` | موفقیت |
| `1` | شکست مدیریت‌شده (با `pooria: …` در stderr) |
| `2` | خطای استفاده |

## مثالها

```bash
# کامپایل و اجرا
por run hello.por

# کامپایل به بایت‌کد
por build app.por          # app.pbc را می‌سازد

# اجرای بایت‌کد
por run app.pbc

# بررسی بدون اجرا
por check app.por

# fmt کد
por fmt src/

# اجرای تست
por test tests/

# تجزیه بایت‌کد
por dis app.pbc

# شروع REPL
por repl
```
