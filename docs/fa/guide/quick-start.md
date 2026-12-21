# شروع سریع

در کمتر از پنج دقیقه با POORIA شروع کنید.

## سلام دنیا

فایل `hello.por` را بسازید:

```pooria
print("سلام، POORIA").
```

اجرا کنید:

```bash
./por run hello.por
```

## سینتکس در ۳۰ ثانیه

### متغیرها

```pooria
let x be 1.          # متغیر قابل تغییر
set x to 2.          # تغییر مقدار
fix PI be 3.14.      # ثابت (غیرقابل تغییر)
```

### توابع

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end

print(to_text(add(3, 4))).    # 7
```

### ساختارهای کنترلی

```pooria
if x > 0 then
  print("مثبت").
end

for i from 1 to 10 do
  print(to_text(i)).
end

for item in [1, 2, 3] do
  print(to_text(item)).
end
```

### ماژول‌ها

```pooria
use Math.
print(to_text(Math.sqrt(2.0))).
```

### مدیریت خطا

```pooria
attempt
  let x be 1 / 0.
rescue e as Error
  print(e.message).
end
```

## پرلود (همیشه در دسترس)

| نام | کاربرد |
|------|--------|
| `print` | چاپ مقدار |
| `input` | خواندن از ورودی |
| `len` | طول متن، لیست یا مپ |
| `type_of` | نام تایپ ران‌تایم |
| `to_text` | تبدیل به متن |
| `to_int` | تبدیل متن به عدد صحیح |
| `to_num` | تبدیل متن به عدد اعشاری |
