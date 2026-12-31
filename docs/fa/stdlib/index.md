# کتابخانه استاندارد

POORIA **۱۵ ماژول کتابخانه استاندارد** را در زمان کامپایل از `lib/*.por` جاسازی می‌کند. هر ماژول با `use ModuleName.` در درخواست بارگذاری می‌شود و اعضای آن به صورت **qualified** قابل دسترسی هستند — `Module.member()`.

## مرور کلی ماژول‌ها

### ماژول‌های هسته

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **[Math](/fa/stdlib/math)** | `use Math.` | توابع عددی: sqrt، trig، rounded، min/max |
| **[Strings](/fa/stdlib/strings)** | `use Strings.` | دستکاری متن: find، replace، split، case |
| **[Collections](/fa/stdlib/collections)** | `use Collections.` | عملیات لیست/مپ: sort، map، filter، reduce |
| **[IO](/fa/stdlib/io)** | `use IO.` | ورودی/خروجی کنسول: line()، die() |
| **[Files](/fa/stdlib/files)** | `use Files.` | فایل‌سیستم: read، write، دایرکتوری، قفل، env |
| **[Time](/fa/stdlib/time)** | `use Time.` | ساعت‌ها: now، clock، sleep، date |
| **[Conversion](/fa/stdlib/conversion)** | `use Conversion.` | تبدیل بررسی‌شده Any→T |

### ماژول‌های داده

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **[JSON](/fa/stdlib/json)** | `use JSON.` | تجزیه/سریال‌سازی JSON |
| **[Binary](/fa/stdlib/binary)** | `use Binary.` | بافر بایت، ورودی/خروجی فایل، رمزگذاری، checksum |
| **[Encoding](/fa/stdlib/encoding)** | `use Encoding.` | Base64، hex codec |

### ماژول‌های شبکه

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **[Net](/fa/stdlib/net)** | `use Net.` | سوکت TCP: listen، connect، send، recv |
| **[HTTP](/fa/stdlib/http)** | `use HTTP.` | کلاینت HTTP: GET، POST، PUT، DELETE |

### بسته برنامه‌ای

| ماژول | وارد کردن | توضیح |
|--------|-----------|--------|
| **[Web](/fa/stdlib/web)** | `use Web.` | سرور HTTP: routing، middleware، فایل‌های استاتیک |
| **[API](/fa/stdlib/api)** | `use API.` | پاکت‌های REST JSON، validation، mapping خطا |
| **[DB](/fa/stdlib/db)** | `use DB.` | دیتابیس کلید-مقدار پایدار با WAL و تراکنش |

## پرلود (همیشه در دسترس)

هشت تابع بدون هر `use` در دسترس هستند:

```pooria
print(v as Any) as Void              # stdout + خط جدید
input(prompt as Text) as Text        # خط stdin
len(v as Any) as Int                 # کدپوینت Text، عضو List، جفت Map[Any, Any]
type_of(v as Any) as Text            # نام تایپ زمان اجرا
to_text(v as Any) as Text            # چیدمان kanonikal
to_int(v as Text) as Int             # تبدیل (در صورت معتبر بودن)
to_num(v as Text) as Num             # تبدیل (در صورت معتبر بودن)
assert(cond as Bool, msg as Text) as Void  # "assertion failed: <msg>" raised می‌کند
```

## کنوانسیون خطای

همه توابع بوم‌مل، مقادیر `Error` قابل‌گرفتن raised می‌کنند:

- **`fault`** — آرگومان‌های اشتباه، نقض محدوده، ناهمگرایی تایپ
- **`io`** — شکست فایل‌سیستم
- **`fs`** — شکست‌های فایل‌سیستم (بعضی افراد)
- **`json`** — خطاهای تجزیه JSON
- **`net`** — خطاهای شبکه
- **`http`** — خطاهای انتقال HTTP

آنها را با `attempt`/`rescue` بگیرید:

```pooria
attempt
  let content be Files.read("missing.txt").
rescue e as Error
  print("خطا: " + e.message).    # "خطا: no such file..."
  print("نوع: " + e.kind).        # "نوع: io"
end
```
