# مرجع زبان

این بخش مرجع کامل زبان برنامه‌نویسی POORIA نسخه 0.1.0 را ارائه می‌دهد.

## هویت طراحی

| تصمیم | انتخاب |
|--------|--------|
| پایان‌دهنده دستور | `.` (نقطه) |
| حصار بلوک | `then`/`do` ... `end` |
| انتساب | `set x to 10.` — بدون عملگر `=` |
| تعریف | `let x be 10.` / ثابت `fix PI be 3.14.` |
| توضیحات | `#` تا پایان خط |
| نام‌فضایی | `Module.member` |
| وارد کردن ماژول | `use Math.` |
| عملگرهای منطقی | `and`, `or`, `not` |
| تایپ‌ها | با `as`: `let n as Int be 3.` |
| اجرا | کامپایل به بایت‌کد (`.pbc`)، اجرای VM |

## تایپ‌ها

| تایپ | توضیح |
|------|--------|
| `Int` | عدد صحیح ۶۴ بیتی |
| `Num` | عدد اعشاری IEEE-754 |
| `Bool` | `true` / `false` |
| `Text` | رشته UTF-8 غیرقابل تغییر |
| `Void` | بدون مقدار |
| `Nil` | مقدار nil |
| `Any` | هر مقداری |
| `Func` | هر تابعی |
| `Error` | شیء خطای ران‌تایم |
| `List[T]` | آرایه داینامیک از T |
| `Map[K, V]` | هش مپ از K به V |

## کلمات کلیدی

```
use      type     function native   as
let      fix      be       set      to
if       then     else     while    do
for      in       from     by
return   break    continue raise
attempt  rescue   end
and      or       not
true     false    nil
```

## بخش‌ها

- **[متغیرها و تایپ‌ها](/fa/reference/variables)** — تعاریف، تایپ‌ها و استنتاج
- **[عملگرها و کنترل جریان](/fa/reference/operators)** — تمام عملگرها، if/while/for
- **[توابع](/fa/reference/functions)** — توابع نامدار، کلوزرها، جنریک‌ها
- **[ماژول‌ها](/fa/reference/modules)** — سیستم ماژول
- **[مدیریت خطا](/fa/reference/errors)** — raise, attempt/rescue
- **[گرامر (EBNF)](/fa/reference/grammar)** — گرامر رسمی کامل
