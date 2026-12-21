# عملگرها و کنترل جریان

## عملگرهای حسابی

| عملگر | عملیات |
|--------|--------|
| `+` | جمع (و الحاق متن) |
| `-` | تفریق |
| `*` | ضرب |
| `/` | تقسیم |
| `%` | باقیمانده |
| `-` (پیشوندی) | منفی |

## عملگرهای مقایسه‌ای

| عملگر | معنا |
|--------|------|
| `==` | مساوی |
| `!=` | نامساوی |
| `<` | کوچک‌تر |
| `<=` | کوچک‌تر یا مساوی |
| `>` | بزرگ‌تر |
| `>=` | بزرگ‌تر یا مساوی |

## عملگرهای منطقی

| عملگر | معنا |
|--------|------|
| `and` | و منطقی |
| `or` | یا منطقی |
| `not` | نقیض |

## if / else if / else

```pooria
if x > 0 then
  print("مثبت").
else if x < 0 then
  print("منفی").
else
  print("صفر").
end
```

## حلقه‌ها

### while

```pooria
let i be 0.
while i < 5 do
  print(to_text(i)).
  set i to i + 1.
end
```

### for...from...to

```pooria
for i from 1 to 5 do
  print(to_text(i)).
end
```

### for...in

```pooria
for item in [1, 2, 3] do
  print(to_text(item)).
end
```

## break و continue

```pooria
for i from 1 to 100 do
  if i > 5 then
    break.
  end
  if i % 2 == 0 then
    continue.
  end
  print(to_text(i)).
end
```
