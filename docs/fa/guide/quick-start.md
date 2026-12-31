# شروع سریع

در کمتر از پنج دقیقه با POORIA شروع کنید.

## پیش‌نیازها

ققیقاً مطمئن شوید که [POORIA را از منابع کامپایل کرده‌اید](/fa/guide/installation) و باینال `por` در دسترس است.

## سلام دنیا

فایل `hello.pooria` را بسازید (یا `hello.por` — هر دو پسوند کار می‌کنند؛ `.pooria` kanonikal است و در وارد کردن بدون پسوند اولویت دارد):

```pooria
print("سلام، POORIA").
```

اجرا کنید:

```bash
./por run hello.pooria
```

خروجی:
```
سلام، POORIA
```

همان‌است. یک خط، یک نقطه.

## سینتکس در ۳۰ ثانیه

### دستورها با `.` تمام می‌شوند

هر دستور یک جمله است:

```pooria
print("اول").
print("دوم").
```

### بلوک‌ها از `then`/`do`...`end` استفاده می‌کنند

```pooria
if x > 0 then
  print("مثبت").
end

while running do
  tick().
end

for i from 1 to 10 do
  print(to_text(i)).
end
```

### عملگر `=` وجود ندارد

```pooria
let x be 1.          # پیوند قابل تغییر
set x to 2.          # انتساب
fix PI be 3.14.      # ثابت غیرقابل تغییر
```

### توابع

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end

print(to_text(add(3, 4))).    # 7
```

### تایپ‌ها

```pooria
let n as Int be 42.
let pi as Num be 3.14.
let name as Text be "POORIA".
let flag as Bool be true.
let items as List[Int] be [1, 2, 3].
let data as Map[Text, Int] be {"a": 1, "b": 2}.
```

### ماژول‌ها

```pooria
use Math.

let root be Math.sqrt(2.0).
print(to_text(root)).
```

### مدیریت خطا

```pooria
attempt
  let x be 1 / 0.
rescue e as Error
  print(e.message).     # "division by zero"
end
```

## پرلود

هشت نام در هر برنامه بدون وارد کردن هر چیزی در دسترس هستند:

| نام | امضا | کاربرد |
|------|-------|--------|
| `print` | `print(v as Any) as Void` | نوشتن مقدار به stdout + خط جدید |
| `input` | `input(prompt as Text) as Text` | خواندن یک خط از stdin |
| `len` | `len(v as Any) as Int` | طول Text، List یا Map[Any, Any] |
| `type_of` | `type_of(v as Any) as Text` | نام تایپ زمان اجرا |
| `to_text` | `to_text(v as Any) as Text` | چیدمان kanonikal متن |
| `to_int` | `to_int(v as Text) as Int` | تبدیل متن به عدد صحیح |
| `to_num` | `to_num(v as Text) as Num` | تبدیل متن به عدد اعشاری |
| `assert` | `assert(cond as Bool, msg as Text) as Void` | اگر شرط برقرار نباشد خطای `assertion` |

## مرور سریع CLI

```bash
por run   <file.pooria>    # کامپایل و اجرا
por build <file.pooria>    # کامپایل به فایل بایت‌کد .pbc
por check <file.pooria>    # تحلیل، اجرا نکنید
por repl                  # REPL تعاملی
por fmt   <file.pooria>    # فرمت کد منبع
por version               # چاپ نسخه
```

## ساخت یک پروژه

```bash
por init my-app
cd my-app
por run src/main.pooria
```

این موارد را می‌سازد:
```
my-app/
  pooria.json          # manifest پروژه
  src/main.pooria      # نقطه ورود
  pooria.lock          # lockfile (خالی)
```

## بعد از این چیست؟

- **[دوره مقدماتی](/fa/guide/beginner-course)** — POORIA را مرحله‌به‌مرحله یاد بگیرید
- **[مرجع زبان](/fa/reference/)** — سینتکس و معنایی کامل
- **[کتابخانه استاندارد](/fa/stdlib/)** — ۱۵ ماژول کتابخانه استاندارد را بررسی کنید
- **[آموزش‌ها](/fa/tutorials/)** — پروژه‌های واقعی بسازید
