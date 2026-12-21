# توابع

## توابع نامدار

```pooria
function add(a as Int, b as Int) as Int
  return a + b.
end
```

## توابع ناشناس (کلوزرها)

```pooria
let double be function(x as Int) as Int
  return x * 2.
end.

print(to_text(double(5))).    # 10
```

## توابع جنریک

```pooria
function id[T](x as T) as T
  return x.
end
```

## رکوردها

```pooria
type Point { x as Int, y as Int }
type Box[T] { v as T, tag as Text }
```

## پرلود

هشت تابع همیشه در دسترس:

```pooria
print(v as Any) as Void
input(prompt as Text) as Text
len(v as Any) as Int
type_of(v as Any) as Text
to_text(v as Any) as Text
to_int(v as Text) as Int
to_num(v as Text) as Num
assert(cond as Bool, msg as Text) as Void
```
