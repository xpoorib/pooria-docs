# عملگرها و کنترل جریان

## عملگرها

### عملگرهای حسابی

| عملگر | عملیات | تایپ‌های اپ‌لاند | نتیجه |
|--------|--------|-------------------|-------|
| `+` | جمع | `Int + Int`، `Num + Num` | همان تایپ |
| `+` | الحاق | `Text + Text` | `Text` |
| `-` | تفریق | `Int - Int`، `Num - Num` | همان تایپ |
| `*` | ضرب | `Int * Int`، `Num * Num` | همان تایپ |
| `/` | تقسیم | `Int / Int`، `Num / Num` | همان تایپ |
| `%` | باقیمانده | `Int % Int`، `Num % Num` | همان تایپ |
| `-` (پیشوندی) | منفی | `-Int`، `-Num` | همان تایپ |

#### تقسیم صحیح

به سمت صفر قطع می‌شود:

```pooria
print(to_text(7 / 2)).     # 3
print(to_text(-7 / 2)).    # -3
```

#### باقیمانده صحیح

علامتبخشقسوم‌نده را می‌گیرد (رفتار C99):

```pooria
print(to_text(7 % 3)).     # 1
print(to_text(-7 % 3)).    # -1
print(to_text(7 % -3)).    # 1
```

#### سرریز

`+`، `-`، `*` صحیح و `-` پیشوندی **بررسی‌شده** هستند: سرریز یک خطای `Error` قابل‌گرفتن از نوع `fault` raised می‌کند:

```pooria
attempt
  let huge be 9223372036854775807 + 1.   # سرریز!
rescue e as Error
  print(e.message).    # "integer overflow in +"
end
```

تقسیم بر صفر و باقیمانده بر صفر، `fault` raised می‌کنند.

### عملگرهای مقایسه‌ای

| عملگر | معنا | تایپ‌های اپ‌لاند | نتیجه |
|--------|------|-------------------|-------|
| `==` | مساوی | تایپ‌های سازگار | `Bool` |
| `!=` | نامساوی | تایپ‌های سازگار | `Bool` |
| `<` | کوچک‌تر | هر دو `Int`، هر دو `Num`، یا هر دو `Text` | `Bool` |
| `<=` | کوچک‌تر یا مساوی | همان | `Bool` |
| `>` | بزرگ‌تر | همان | `Bool` |
| `>=` | بزرگ‌تر یا مساوی | همان | `Bool` |

### عملگرهای منطقی

| عملگر | معنا | اپ‌لاند | نتیجه |
|--------|------|---------|-------|
| `and` | و منطقی | `Bool` | `Bool` |
| `or` | یا منطقی | `Bool` | `Bool` |
| `not` | نقیض | `Bool` | `Bool` |

`and` و `or` **کاه‌کش** هستند: `a and b` فقط وقتی `b` را اجرا می‌کند که `a` `true` باشد.

### دفعه عملگرها

از پایین به بالا:

| سطح | عملگرها | هم‌سویی |
|------|---------|---------|
| ۱ | `or` | چپ |
| ۲ | `and` | چپ |
| ۳ | `not` (پیشوندی) | وارون |
| ۴ | `==` `!=` `<` `<=` `>` `>=` | چپ (زنجیره مجاز) |
| ۵ | `+` `-` | چپ |
| ۶ | `*` `/` `%` | چپ |
| ۷ | `-` (پیشوندی) | وارون |
| ۸ | `f(...)` `e[i]` `e.f` | پسوندی، چپ |

```pooria
not a and b          # == (not a) and b
x + y * 2 < limit    # == (x + (y * 2)) < limit
```

### ایندکس کردن

```pooria
# ایندکس لیست (از صفر)
let items be [10, 20, 30].
print(to_text(items[0])).      # 10

# ایندکس مپ
let data be {"key": "value"}.
print(data["key"]).             # value

# ایندکس متن (مکان کدپوینت، نه بایت)
let text be "hello".
print(text[0]).                 # h
```

ایندکس خارج از محدوده لیست و کلیدهایتظ مپ، `fault` raised می‌کنند.

### دسترسی به عضو

```pooria
# فیلد رکورد
type Point { x as Int, y as Int }
let p be Point { x: 3, y: 7 }.
print(to_text(p.x)).           # 3

# عضو ماژول
use Math.
print(to_text(Math.sqrt(4.0))).  # 2

# فیلد خطا
attempt
  raise "oops".
rescue e as Error
  print(e.message).             # oops
  print(e.kind).                # error
end
```

---

## کنترل جریان

### if / else if / else

```pooria
if condition then
  # ...
else if other_condition then
  # ...
else
  # ...
end
```

کل زنجیر `if`/`else if`/`else` یک `end` مشترک دارد. یک `else` که مستقیماً با `if` پیوسته است، به عنوان یک پیونده زنجیر تحلیل می‌شود، نه یک دستور تودرتو. یک بلوک else نمی‌تواند با `if` تودرتو شروع شود.

### while

```pooria
let i be 0.
while i < 10 do
  print(to_text(i)).
  set i to i + 1.
end
```

شرط `if`/`while` باید دقیقاً `Bool` باشد. تابش صدق وجود ندارد.

### for...from...to

حلقه شمرد با مرزهای `Int`. حد بالای **شامل** است:

```pooria
for i from 1 to 5 do
  print(to_text(i)).      # ۱، ۲، ۳، ۴، ۵
end
```

با گام صریح:

```pooria
for i from 0 to 10 by 2 do
  print(to_text(i)).      # ۰، ۲، ۴، ۶، ۸، ۱۰
end
```

به پایین:

```pooria
for i from 5 to 1 by -1 do
  print(to_text(i)).      # ۵، ۴، ۳، ۲، ۱
end
```

`by 0` خطای زمان اجرا است.

### for...in

بر روی مجموعه‌ها گردش می‌کند:

- **`List[T]`** — هر عضو (تایپ `T`)
- **`Map[K,V]`** — هر کلید (تایپ `K`)، مقادیر از طریق `m[k]`
- **`Text`** — هر نویسه به عنوان `Text` یک نویسه‌ای

```pooria
for item in [1, 2, 3] do
  print(to_text(item)).
end

for key in {"a": 1, "b": 2} do
  print(key).
end

for ch in "hello" do
  print(ch).
end
```

### break و continue

```pooria
for i from 1 to 100 do
  if i > 5 then
    break.
  end
  if i % 2 == 0 then
    continue.
  end
  print(to_text(i)).      # ۱، ۳، ۵
end
```

- `break` از حلقه انتهای‌ترین خارج می‌شود.
- `continue` پیمایش بعدی را شروع می‌کند.
- هر دوی آنها می‌توانند از مرزهای `attempt` به‌درستی عبور کنند.

### return

```pooria
function find(items as List[Int], target as Int) as Int
  for i from 0 to len(items) - 1 do
    if items[i] == target then
      return i.
    end
  end
  return -1.
end
```

`return` در داخل `rescue` مجاز است.

---

## ترتیب ارزیابی

عبارت‌ها دقیقاً از **چپ به راست** ارزیابی می‌شوند (مگر اینکه کاه‌کش باشد):

- عملگرهای دودویی: اپ‌لاند چپ، سپس راست
- فراخوانی‌ها: فراخوان‌شده، سپس آرگومان‌ها از چپ به راست
- ایندکس `e[i]`: `e`، سپس `i`
- دسترسی عضو `e.f`: `e`
- بافت لیست: عضوها از چپ به راست
- بافت مپ: هر کلید سپس مقدارش، جفت‌ها از چپ به راست
- بافت رکورد: مقادیر فیلد در **ترتيب تعریف رکورد**، نه ترتيب منبع
