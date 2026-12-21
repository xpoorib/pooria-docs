# متغیرها و تایپ‌های داده

## تعاریف

### `let` — پیوندهای قابل تغییر

```pooria
let x be 42.
let name be "علی".
```

### `fix` — پیوندهای غیرقابل تغییر

```pooria
fix PI be 3.14159.
```

### `set` — انتساب

```pooria
let x be 1.
set x to 2.
```

### حاشیه‌نویسی تایپ

```pooria
let n as Int be 42.
let name as Text be "POORIA".
let items as List[Int] be [1, 2, 3].
```

## تایپ‌ها

### اعداد صحیح (`Int`)

```pooria
42           # دهدهی
1_000        # با جداکننده
0xFF         # هگزادسیمال
```

### اعداد اعشاری (`Num`)

```pooria
3.14
2e10
6.02e-23
```

### رشته‌ها (`Text`)

```pooria
"سلام"
"خط\nجدید"
```

### لیست‌ها (`List[T]`)

```pooria
[1, 2, 3]              # List[Int]
["a", "b"]             # List[Text]
[]                     # List[Any]
```

### مپ‌ها (`Map[K, V]`)

```pooria
{"a": 1, "b": 2}      # Map[Text, Int]
```

### رکوردها

```pooria
type Point { x as Int, y as Int }
let p be Point { x: 3, y: 7 }.
```

## تبدیل ضمنی

تنها تبدیل ضمنی در زبان: `Int → Num`

```pooria
let n as Num be 42.    # 42 (Int) → 42.0 (Num)
```
