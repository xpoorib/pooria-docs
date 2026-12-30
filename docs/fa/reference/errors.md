# مدیریت خطا

POORIA یک سیستم خطای زمان اجرا با اشیاء `Error` قابل‌گرفتن دارد. هر خطای زمان اجرا — تقسیم بر صفر، ایندکس خارج از محدوده، انواع اپ‌لاند اشتباه، یافتن‌نشدن فیلد، پر شدن stack فراخوانی — به عنوان یک مقدار `Error` raised می‌شود، به طوری که کد شما می‌تواند خطاهای خود را بگیرد.

## بالا انداختن خطا

`raise e.` محاسبه فعلی را با مقدار خطای `e` متوقف می‌کند (یک `Text` در یک `Error` با آن پیام خلاصه می‌شود):

```pooria
function divide(a as Int, b as Int) as Int
  if b == 0 then
    raise "division by zero".
  end
  return a / b.
end
```

## گرفتن خطا

`raise` پیمانه فراخوانی را تا نزدیک‌ترین `attempt` محاط در تابع در حال اجرا بازمی‌گرداند:

```pooria
attempt
  let x be divide(10, 0).
rescue problem as Error
  print(problem.message).
end
```

اگر هیچ هنک‌ری وجود نداشته باشد، برنامه با کد خروجی ۱ متوقف می‌شود و یک ردبالای stack چاپ می‌کند.

```pooria
attempt
  let x be 1 / 0.
rescue e as Error
  print(e.message).    # "division by zero"
  print(e.kind).       # "fault"
end
```

خطاهای یک‌سره درون بلوک‌های `rescue` به سمت بیرون انتقال می‌یابند. اگر یک بلوک `rescue` به‌صورت عادی تمام شود، خطای به‌عزل‌دریافت‌شده تلقی می‌شود.

## فیلدهای Error

شیء `Error` دو فیلد دارد:

| فیلد | تایپ | توضیح |
|------|------|-------|
| `message` | `Text` | پیام خط |
| `kind` | `Text` | نوع خط |

## انواع خطا

| نوع | منبع |
|------|------|
| `"error"` | `raise` کاربر |
| `"fault"` | خطاهای زمان اجرا (تقسیم بر صفر، ایندکس خارج از محدوده، سرریز، …) |
| `"io"` | خطاهای فایل‌سیستم |
| `"fs"` | خطاهای فایل‌سیستم (بعضی افراد، مثل `size`/`mtime`) |
| `"json"` | خطاهای تجزیه JSON |
| `"net"` | خطاهای شبکه |
| `"http"` | خطاهای انتقال HTTP |
| `"assertion"` | شکست `assert()` |

## گرفتن خطاهای زمان اجرا

همه خطاهای زمان اجرا قابل گرفتن هستند:

```pooria
attempt
  let items be [1, 2, 3].
  let x be items[99].
rescue e as Error
  print(e.message).      # index out of range
  print(e.kind).         # fault
end
```

## assert

`assert(cond, msg)` در صورت برقرار بودن شرط، کاری نمی‌کند؛ در غیر این صورت `"assertion failed: <msg>"` از نوع `"assertion"` raised می‌کند:

```pooria
let age be 25.
assert(age >= 0, "age must be non-negative").    # عبور می‌کند

assert(1 == 2, "math is broken").
# raised می‌شود: "assertion failed: math is broken" (نوع: "assertion")
```

## در ۰٫۱ نیست

بلوک‌های `finally` در نسخه ۰٫۱ وجود ندارند و در نسخه‌های آینده برنامه‌ریزی شده‌اند.
