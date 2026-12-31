# دوره مقدماتی برنامه‌نویسی

خوش آمدید به دوره مقدماتی POORIA! این راهنما POORIA را از بنیاد، یک مفهوم به‌هنگام، به شما آموزش می‌دهد.

 اگر حتی هیچ چیز درباره برنامه‌نویسی نمی‌دانید، اینجا درست برای شماست. هر فصل یک مفهوم را معرفی می‌کند، مثال‌های کد می‌زند و شما را به مرحله بعدی هدایت می‌کند.

---

## فصل ۱: اولین برنامه شما

هر برنامه POORIA توالی جملاتی است. هر جمله با نقطه (`.`) تمام می‌شود.

```pooria
# این یک توضیح است — از # تا پایان خط می‌ चले
print("Hello, world!").
```

این را به عنوان `hello.pooria` ذخیره کنید و اجرا کنید:

```bash
por run hello.pooria
```

### نکته کلیدی
- `print()` یک مقدار را همراه با خط جدید  چاپ می‌کند.
- هر دستور با `.` تمام می‌شود.
- توضیحات با `#` شروع می‌شوند.

---

## فصل ۲: متغیرها و ثابت‌ها

### تعریف متغیرها

برای تعریف یک متغیر قابل تغییر از `let ... be ...` استفاده کنید:

```pooria
let name be "Alice".
let age be 30.
print(name).
print(to_text(age)).
```

### تغییر متغیرها

برای تغییر یک متغیر موجود از `set ... to ...` استفاده کنید:

```pooria
let score be 0.
set score to 10.
print(to_text(score)).     # 10
```

::: warning عملگر `=` وجود ندارد
POORIA عملگر `=` ندارد. نوشتن `let x = 5` خطای کامپایل است. همیشه از `be` برای تعریف و `set ... to ...` برای انتساب استفاده کنید.
:::

### ثابت‌ها

برای مقادیر که هرگز تغییر نمی‌کنند از `fix` استفاده کنید:

```pooria
fix PI be 3.14159.
fix GREETING be "Hello!".
# set PI be 4.       # خطای کامپایل: نمی‌توانید به پیوند fix انتساب دهید
```

### حاشیه‌نویسی تایپ

برای صریح بودن درباره تایپ‌ها، `as Type` اضافه کنید:

```pooria
let count as Int be 0.
let ratio as Num be 0.75.
let label as Text be "result".
let active as Bool be true.
```

وقتی حاشیه‌نویسی را حذف می‌کنید، POORIA تایپ را از مقدار استنتاج می‌کند:

```pooria
let x be 42.         # استنتاج Int
let y be "hi".       # استنتاج Text
```

---

## فصل ۳: تایپ‌های داده

### Int — اعداد صحیح ۶۴ بیتی

```pooria
let a be 42.
let b be -7.
let c be 1_000_000.   # خط فاصله برای خوانایی
let d be 0xFF.         # هگزادسیمال
```

### Num — اعداد اعشاری IEEE-754

```pooria
let pi be 3.14.
let sci be 6.02e-23.
let half be 0.5.
```

تنها تبدیل ضمنی در زبان `Int → Num` است:

```pooria
let n as Num be 42.   # 42 (Int) به 42.0 (Num) پهن می‌شود
```

### Bool — true / false

```pooria
let yes be true.
let no be false.
```

### Text — رشته‌های غیرقابل تغییر UTF-8

```pooria
let greeting be "Hello, world!".
let escaped be "tab:\there\nnewline".
```

### Nil

```pooria
let nothing be nil.
```

### لیست‌ها

```pooria
let numbers be [1, 2, 3, 4, 5].
let empty be [].
let names as List[Text] be ["Alice", "Bob"].

# ایندکس کردن (از صفر)
print(names[0]).       # Alice
print(to_text(len(numbers))).  # 5
```

### مپ‌ها

```pooria
let ages be {"Alice": 30, "Bob": 25}.
print(to_text(ages["Alice"])).   # 30
print(to_text(len(ages))).       # 2
```

---

## فصل ۴: عملگرها

### حسابی

```pooria
print(to_text(10 + 3)).    # 13
print(to_text(10 - 3)).    # 7
print(to_text(10 * 3)).    # 30
print(to_text(10 / 3)).    # 3   (تقسیم صحیح، رو به صفر)
print(to_text(10 % 3)).    # 1   (باقیمانده)
```

الحاق متن با `+` انجام می‌شود:

```pooria
print("Hello, " + "world!").   # Hello, world!
```

### مقایسه‌ای

```pooria
print(to_text(5 == 5)).    # true
print(to_text(5 != 3)).    # true
print(to_text(5 < 10)).    # true
print(to_text(5 >= 5)).    # true
```

### منطقی

```pooria
let a be true.
let b be false.
print(to_text(a and b)).   # false
print(to_text(a or b)).    # true
print(to_text(not a)).     # false
```

---

## فصل ۵: کنترل جریان

### if / else if / else

```pooria
let score be 85.

if score >= 90 then
  print("A").
else if score >= 80 then
  print("B").
else if score >= 70 then
  print("C").
else
  print("F").
end
```

کل زنجیر با یک `end` تمام می‌شود.

### حلقه‌های while

```pooria
let i be 0.
while i < 5 do
  print(to_text(i)).
  set i to i + 1.
end
```

### حلقه‌های for...from...to

حلقه‌های شمرد با حد بالای شامل:

```pooria
for i from 1 to 5 do
  print(to_text(i)).      # ۱، ۲، ۳، ۴، ۵
end
```

با گام:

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

### حلقه‌های for...in

بر روی مجموعه‌ها گردش کنید:

```pooria
# روی یک لیست
let fruits be ["apple", "banana", "cherry"].
for fruit in fruits do
  print(fruit).
end

# روی یک متن (هر نویسه)
for ch in "hello" do
  print(ch).
end

# روی یک مپ (هر کلید)
let scores be {"Alice": 95, "Bob": 87}.
for name in scores do
  print(name + ": " + to_text(scores[name])).
end
```

### break و continue

```pooria
for i from 1 to 100 do
  if i % 2 == 0 then
    continue.
  end
  if i > 10 then
    break.
  end
  print(to_text(i)).      # ۱، ۳، ۵، ۷، ۹
end
```

---

## فصل ۶: توابع

### تعریف توابع

```pooria
function greet(name as Text) as Text
  return "Hello, " + name + "!".
end

print(greet("Alice")).     # Hello, Alice!
```

### پارامترهای متعدد

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end

print(to_text(add(3, 7))).    # 10
```

### توابع Void

توابعی که `as <type>` ندارند `Void` برمی‌گردانند:

```pooria
function say_hello()
  print("Hello!").
end

say_hello().
```

### کلوزرها (توابع ناشناس)

توابع مقادیر اولی کلاس هستند:

```pooria
let double be function(x as Int) as Int
  return x * 2.
end.

print(to_text(double(5))).    # 10
```

### کلوزرها با ارجاع تحریک می‌شوند

```pooria
let counter be 0.
let inc be function()
  set counter to counter + 1.
end.

inc().
inc().
inc().
print(to_text(counter)).     # 3
```

---

## فصل ۷: رکوردها

ساختارهای داده خود را تعریف کنید:

```pooria
type Point { x as Int, y as Int }

let p be Point { x: 3, y: 7 }.
print(to_text(p.x)).       # 3

set p.y to 10.
print(to_text(p.y)).       # 10
```

رکوردها مقادیر ارجاعی قابل تغییر هستند. `==` روی رکوردها، هم‌ارزی్ عنوان می‌شود، نه مقادیر فیلد.

---

## فصل ۸: مدیریت خطا

### بالا انداختن خطا

```pooria
function divide(a as Int, b as Int) as Int
  if b == 0 then
    raise "division by zero".
  end
  return a / b.
end
```

### گرفتن خطا

```pooria
attempt
  let result be divide(10, 0).
rescue e as Error
  print("گیر افتاد: " + e.message).     # گیر افتاد: division by zero
end
```

همه خطاهای زمان اجرا (تقسیم بر صفر، ایندکس خارج از محدوده، و غیره) به عنوان مقادیر `Error` قابل گرفتن هستند:

```pooria
attempt
  let items be [1, 2, 3].
  let x be items[99].
rescue e as Error
  print(e.message).      # index out of range
  print(e.kind).         # fault
end
```

---

## فصل ۹: ماژول‌ها

### استفاده از کتابخانه استاندارد

```pooria
use Math.

let root be Math.sqrt(16.0).
print(to_text(root)).     # 4

let s be Math.sin(0.0).
print(to_text(s)).        # 0
```

```pooria
use Strings.

let msg be "Hello, World!".
let upper be Strings.upper(msg).
print(upper).             # HELLO, WORLD!
```

### وارد کردن فایل‌های خود

```pooria
use "helpers".
# helpers.pooria را از همان دایرکتوری وارد می‌کند
```

---

## فصل ۱۰: کنار هم گذاشتن همه چیز

در اینجا یک برنامه کامل داریم که از بسیاری از مفاهیم این دوره استفاده می‌کند:

```pooria
use Strings.
use Collections.

type Student { name as Text, grade as Int }

function letter_grade(score as Int) as Text
  if score >= 90 then
    return "A".
  else if score >= 80 then
    return "B".
  else if score >= 70 then
    return "C".
  else
    return "F".
  end
end

let students be [
  Student { name: "Alice", grade: 92 },
  Student { name: "Bob", grade: 78 },
  Student { name: "Carol", grade: 85 }
].

for s in students do
  print(s.name + ": " + letter_grade(s.grade)).
end
```

خروجی:
```
Alice: A
Bob: C
Carol: B
```

---

## فصل ۱۱:قدم به قدم در فریم‌ورک‌ها

POORIA فقط یک زبان نیست — یک اکوسیستم کامل از **فریم‌ورک‌ها** است. هر فریم‌ورک یک مخزن جداگانه است که به شما اجازه می‌دهد نوع خاصی از برنامه بسازید. در اینجا مختصری از هر کدام می‌آوریم؛ برای جزئیات کامل به [بخش فریم‌ورک‌ها](/fa/frameworks/) مراجعه کنید.

### وب: یک سرور ساده

```pooria
use Web.

let app be Web.app().

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>Hello from POORIA!</h1>").
end).

Web.serve(app, "127.0.0.1", 8080).
```

### رابط کاربری: یک دکمه

```pooria
use ui.

let app be ui.app("Hello", 480, 320).
let body as Int be ui.view(app, {"kind": "vbox", "props": {"padding": 16.0}}).
let lbl as Int be ui.view(body, {"kind": "label", "props": {"text": "Hello!"}}).
let btn as Int be ui.view(body, {"kind": "button", "props": {"text": "Click me"}}).
ui.on(btn, "click", function(ev as Map[Any, Any]) as Void
  ui.set_prop(lbl, "text", "Clicked!").
end).
ui.run(app).
```

### GPU:ضرب ماتریس

```pooria
use GPU.
use GPUMatrix.

let gpu be GPU.open().
let a be GPUMatrix.random(gpu, 512, 512, 1, -1.0, 1.0).
let b be GPUMatrix.random(gpu, 512, 512, 2, -1.0, 1.0).
let c be GPUMatrix.multiply(a, b).
print(GPU.greatest(c.data)).
GPU.close(gpu).
```

### گیم:رسم یک مستطیل

```pooria
use Game.
use Draw.

Game.open("demo", 640, 480).

function update(dt as Num) as Void
  # منطق بردار بر اساس زمان
end.

function draw() as Void
  Draw.clear(0x191928FF).        # رنگ کابایه آبی (RRGGBBAA)
  Draw.rect(100.0, 100.0, 200.0, 120.0, 0x3399FFFF).   # آبی
end.

Game.run(update, draw).
Game.close().
```

> هر فریم‌ورک باینال کامپایل‌ر مختص خود را دارد (مثل `bin/por-pui` یا `bin/por-gpu`). برای ساخت و اجرا از باینال همان فریم‌ورک استفاده کنید. جزئیات هر کدام در صفحه مربوطهگفته شده است.

---

## جمع‌بندی دوره

| مفهوم | سینتکس |
|--------|---------|
| تعریف متغیر | `let x be value.` |
| تعریف ثابت | `fix PI be 3.14.` |
| انتساب | `set x to value.` |
| حاشیه‌نویسی تایپ | `let x as Int be 42.` |
| تابع | `function name(params) as Type ... end` |
| کلوزر | `function(params) as Type ... end` |
| رکورد | `type Name { field as Type }` |
| if/else | `if cond then ... else ... end` |
| حلقه while | `while cond do ... end` |
| حلقه for (شمر) | `for i from 1 to n do ... end` |
| حلقه for (گردش) | `for x in collection do ... end` |
| مدیریت خطا | `attempt ... rescue e as Error ... end` |
| وارد کردن ماژول | `use ModuleName.` / `use "path".` |

## بعد از این چیست؟

- **[مرجع زبان](/fa/reference/)** — سینتکس کامل
- **[کتابخانه استاندارد](/fa/stdlib/)** — هر ۱۵ ماژول را بررسی کنید
- **[فریم‌ورک‌ها](/fa/frameworks/)** — اکوسیستم کامل را بررسی کنید
- **[آموزش‌ها](/fa/tutorials/)** — پروژه‌های واقعی بسازید
