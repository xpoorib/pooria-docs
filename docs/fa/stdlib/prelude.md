# پرلود

پرلود **هشت تابع** را فراهم می‌کند که **همیشه در دسترس** هستند — بدون نیاز به هر `use`.

## print

```pooria
print(v as Any) as Void
```

یک مقدار را به stdout، چیده‌شده، همراه با خط جدید بنویسید.

```pooria
print("hello").              # hello
print(42).                   # 42
print([1, 2, 3]).            # [1, 2, 3]
print({"a": 1}).             # {"a": 1}
```

چیدمان مجموعه روی **۶۴** محدود شده است — ساختارهای خود-ارجاعی در محدوده به صورت `[...]` / `{...}` چاپ می‌شوند.

## input

```pooria
input(prompt as Text) as Text
```

`prompt` را به stdout بنویسید (بدون خط جدید)، سپس یک خط از stdin بخوانید. خط جدید انتها حذف می‌شود.

```pooria
let name be input("Enter your name: ").
print("Hello, " + name + "!").
```

## len

```pooria
len(v as Any) as Int
```

طول را برمی‌گرداند:
- **Text** — تعداد کدپوینت (نه بایت)
- **List** — تعداد عضوها
- **Map[Any, Any]** — تعداد جفت کلید-مقدار

```pooria
print(to_text(len("hello"))).      # 5
print(to_text(len([1, 2, 3]))).    # 3
print(to_text(len({"a": 1}))).     # 1
```

## type_of

```pooria
type_of(v as Any) as Text
```

نام تایپ زمان اجرا را برمی‌گرداند.

```pooria
print(type_of(42)).          # Int
print(type_of(3.14)).        # Num
print(type_of("hi")).        # Text
print(type_of(true)).        # Bool
print(type_of(nil)).         # Nil
print(type_of([1])).         # List
print(type_of({"a":1})).     # Map[Any, Any]
print(type_of(print)).       # Func
```

## to_text

```pooria
to_text(v as Any) as Text
```

چیدمان kanonikal متن برای هر مقدار.

```pooria
print(to_text(42)).          # "42"
print(to_text(3.14)).        # "3.14"
print(to_text(true)).        # "true"
print(to_text(nil)).         # "nil"
print(to_text([1, 2])).      # "[1, 2]"
```

## to_int

```pooria
to_int(v as Text) as Int
```

یک مقدار متن را به عدد صحیح تبدیل می‌کند. در صورت معتبر بودن، `fault` raised می‌کند.

```pooria
let n be to_int("42").       # 42
let neg be to_int("-7").     # -7

# raised می‌کند:
# to_int("hello")
# to_int("3.14")
```

## to_num

```pooria
to_num(v as Text) as Num
```

یک مقدار متن را به عدد اعشاری تبدیل می‌کند. در صورت معتبر بودن، `fault` raised می‌کند.

```pooria
let x be to_num("3.14").     # 3.14
let y be to_num("2e10").     # 2e10
let z be to_num("42").       # 42.0
```

## assert

```pooria
assert(cond as Bool, msg as Text) as Void
```

وقتی `cond` `true` است، کاری نمی‌کند. در غیر این صورت `"assertion failed: <msg>"` از نوع `"assertion"` raised می‌کند.

```pooria
let age be 25.
assert(age >= 0, "age must be non-negative").    # عبور می‌کند

assert(1 == 2, "math is broken").
# raised می‌شود: "assertion failed: math is broken" (نوع: "assertion")
```
