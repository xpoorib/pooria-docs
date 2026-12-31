# توابع

## توابع نامدار

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end
```

- هر پارامتر به حاشیه‌نویسی تایپ (`as Type`) نیاز دارد.
- تایپ برگردان با `as Type` پس از لیست پارامتر مشخص می‌شود.
- تابعی که `as <type>` ندارد، `Void` برمی‌گرداند.
- `return.` چیزی برمی‌گرداند (از تابع `Void`).
- خارج شدن از پایان تابع `Void` به‌صورت ضمنی برمی‌گردد.
- خارج شدن از پایان تابع غیر-`Void` **خطای کامپایل** است.

### فراخوانی توابع

```pooria
add(3, 4).
print(to_text(add(3, 4))).     # 7
```

تعداد و تایپ آرگومان در زمان کامپایل بررسی می‌شود.

### برآورده‌سازی امضا

امضای توابع سطح بالا **برآورده‌سازی** می‌شود: توابع نامدار در یک ماژول بدون توجه به ترتيب تعریف، از نظر متقابل قابل دیدن هستند، که فراخوانی متقابل و فراخوانی پیشرو را ممکن می‌سازد.

اجرا به‌صورت بالا به پایین باقی می‌ماند — کلوزر هنگام اجرای خط تعریفش ساخته می‌شود، بنابراین *فراخوانی* تابعی پیش از اجرای خط آن، خطای زمان اجرا raised می‌کند.

---

## توابع ناشناس (کلوزرها)

توابع مقادیر اولی کلاس هستند. یک تابع ناشناس یک عبارت است:

```pooria
let double be function(x as Int) as Int
  return x * 2.
end.

print(to_text(double(5))).    # 10
```

به `end.` توجه کنید — نقطه لازم است چون این یک عبارت‌دستور است.

### دادن تابع به عنوان آرگومان

```pooria
function apply(f as Func, x as Int) as Int
  return f(x).
end

let inc be function(n as Int) as Int
  return n + 1.
end.

print(to_text(apply(inc, 5))).    # 6
```

### کلوزرها با ارجاع تحریک می‌شوند

کلوزرها متغیرهای محلی محاط را **با ارجاع** (سلول‌های جعبه‌شده) تحریک می‌کنند. تغییرات در داخل کلوزر در خارج دیده می‌شود:

```pooria
let counter be 0.

let inc be function()
  set counter to counter + 1.
end.

let get be function() as Int
  return counter.
end.

inc().
inc().
inc().
print(to_text(get())).     # 3
```

---

## توابع جنریک

توابع نامدار می‌توانند پارامترهای تایپ داشته باشند:

```pooria
function id[T](x as T) as T
  return x.
end

function make_pair[A, B](a as A, b as B) as Pair[A, B]
  return Pair { left: a, right: b }.
end
```

### استنتاج

پارامترهای تایپ از تایپ‌های آرگومان استنتاج می‌شوند:

```pooria
let x be id(42).         # T استنتاج Int
let y be id("hello").    # T استنتاج Text
```

### قوانین

- پارامترهای تایپ فقط روی تعریف‌های `type` و `function` می‌آیند.
- پارامترها نمی‌توانند نام تایپ‌های پیش‌ساخته (`Int`، `Num`، و غیره) را منعبور کنند.
- یک مقدار از تایپ `T` می‌تواند ذخیره، داده، مقایسه و برگردانده شود — چیز دیگری نه.
- `Any` به `T` جریان نمی‌یابد. عملگرهای حسابی روی `T` رد می‌شوند.
- رکوردهای جنریک **واریانس‌مند** در آرگومان‌های تایپ خود هستند.
- پارامترهای تایپ در زمان اجرا **حذف** می‌شوند — هیچ مونومورفیسم‌ای تولید نمی‌شود.
- در ۰٫۱ آرگومان‌های تایپ صریح نقطه‌فراخوانی وجود ندارد (`f[Int](x)` سینتکس نیست).

---

## توابع بوم‌مل

با `native` تعریف می‌شوند — از زمان اجرا POORIA پیاده‌سازی شده‌اند:

```pooria
native sqrt(x as Num) as Num.
```

نام باید در رجیستری بوم‌مل VM وجود داشته باشد یا برنامه بارگذاریشکست می‌شود. معمولاً با تعریف‌های بوم‌مل در ماژول‌های کتابخانه استاندارد مواجه می‌شوید.

---

## پرلود

هشت تابع همیشه در دسترس هستند بدون هر `use`:

```pooria
print(v as Any) as Void          # نوشتن به stdout + خط جدید
input(prompt as Text) as Text    # خواندن یک خط از stdin
len(v as Any) as Int             # طول Text، List یا Map[Any, Any]
type_of(v as Any) as Text        # نام تایپ زمان اجرا
to_text(v as Any) as Text        # چیدمان kanonikal متن
to_int(v as Text) as Int         # تبدیل متن به عدد صحیح (در صورت معتبر بودن)
to_num(v as Text) as Num         # تبدیل متن به عدد اعشاری
assert(cond as Bool, msg as Text) as Void
                                 # اگر شرط برقرار نباشد، "assertion failed: <msg>" raised می‌کند
```

---

## رکوردها

```pooria
type Point { x as Int, y as Int }
```

ایجاد نمونه‌ها:

```pooria
let origin be Point { x: 0, y: 0 }.
let p be Point { x: 3, y: 7 }.
```

دسترسی به فیلد:

```pooria
print(to_text(p.x)).      # 3
```

تغییر فیلد:

```pooria
set p.y to 10.
```

### رکوردهای جنریک

```pooria
type Box[T] { v as T, tag as Text }
type Pair[A, B] { left as A, right as B }
```

پارامترهای تایپ از بافت رکورد استنتاج می‌شوند:

```pooria
let b be Box { v: 42, tag: "int" }.       # T = Int
let p be Pair { left: 1, right: "hi" }.   # A = Int، B = Text
```

رکوردها مقادیر ارجاعی قابل تغییر هستند. `==` روی رکوردها، هم‌ارزی عنوان می‌شود. دسترسی فیلد `e.name` در مقابل لیست فیلد تعریف‌شده بررسی می‌شود.
