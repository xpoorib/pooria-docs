# Collections

```pooria
use Collections.
```

عملیات لیست و مپ: push، pop، sort، map، filter، reduce و غیره.

## عملیات لیست

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Collections.push` | `(xs as List[T], v as T) as List[T]` | اضافه کردن عضو |
| `Collections.pop` | `(xs as List[T]) as T` | حذف و برگرداندن عضو آخر |
| `Collections.insert` | `(xs as List[T], at as Int, v as T) as List[T]` | اضافه در مکان |
| `Collections.remove_at` | `(xs as List[T], at as Int) as T` | حذف در مکان |
| `Collections.index_of` | `(xs as List[T], v as T) as Int` | ایندکس یاب، -۱ اگر نیافت شد |
| `Collections.contains` | `(xs as List[T], v as T) as Bool` | آیا عضو وجود دارد؟ |
| `Collections.reverse` | `(xs as List[T]) as List[T]` | وارون‌سازی |
| `Collections.concat` | `(a as List[T], b as List[T]) as List[T]` | الحاق دو لیست |
| `Collections.sort` | `(xs as List[T]) as List[T]` | مرتب‌سازی |
| `Collections.sum` | `(xs as List[Int]) as Int` | جمع (لیست خالی → ۰) |

```pooria
let nums as List[Int] be [3, 1, 4, 1, 5].
Collections.sort(nums).
print(to_text(nums)).    # [1, 1, 3, 4, 5]
Collections.push(nums, 9).
print(to_text(nums)).    # [1, 1, 3, 4, 5, 9]
```

- `sort` یک مرتب‌سازی insertion در جایگاه است: همان لیست را تغییر می‌دهد و برمی‌گرداند.
- `insert`/`remove_at` ایندکس خارج از محدوده، `fault` raised می‌کنند.
- `push` و `insert` آرگومان مقدار را در زمان کامپایل بر اساس تایپ عضو لیست بررسی می‌کنند.

## عملیات تواریشی

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Collections.map_list` | `(xs as List[T], f as Func) as List[T]` | تبدیل هر عضو |
| `Collections.filter` | `(xs as List[T], f as Func) as List[T]` | فیلتر بر اساس شرط |
| `Collections.reduce` | `(xs as List[T], init as T, f as Func) as T` | جمع‌بندی |
| `Collections.any` | `(xs as List[T], f as Func) as Bool` | آیا یکی برآورده می‌شود؟ |
| `Collections.all` | `(xs as List[T], f as Func) as Bool` | آیا همه برآورده می‌شوند؟ |

اینها یک تابع ناشناس تایپ‌شده می‌گیرند (`function(x as Int) as Bool … end`).

```pooria
use Collections.

let nums be [1, 2, 3, 4, 5].

let doubled be Collections.map_list(nums, function(x as Int) as Int
  return x * 2.
end).
# [2, 4, 6, 8, 10]

let evens be Collections.filter(nums, function(x as Int) as Bool
  return x % 2 == 0.
end).
# [2, 4]

let total be Collections.reduce(nums, 0, function(acc as Int, x as Int) as Int
  return acc + x.
end).
# 15

let has_neg be Collections.any(nums, function(x as Int) as Bool
  return x < 0.
end).
# false

let all_pos be Collections.all(nums, function(x as Int) as Bool
  return x > 0.
end).
# true
```

## عملیات مپ

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Collections.keys` | `(m as Map[K,V]) as List[K]` | همه کلیدها |
| `Collections.values` | `(m as Map[K,V]) as List[V]` | همه مقادیر |
| `Collections.has` | `(m as Map[K,V], k as K) as Bool` | آیا کلید وجود دارد؟ |
| `Collections.remove` | `(m as Map[K,V], k as K) as Bool` | حذف جفت کلید-مقدار |

```pooria
let data be {"a": 1, "b": 2, "c": 3}.

let ks be Collections.keys(data).
for k in ks do
  print(k + " = " + to_text(data[k])).
end

print(to_text(Collections.has(data, "b"))).    # true
Collections.remove(data, "b").
print(to_text(Collections.has(data, "b"))).    # false
```

## توابع مقایسه بوم‌مل

| تابع | توضیح |
|-------|--------|
| `Collections.cmp(a, b)` | ترتیب کل: -۱، ۰، یا ۱ |
| `Collections.eq(a, b)` | هم‌ارزی عمیق |

`cmp` نوع‌های عضوهای متنوع را به‌صورت قطعی برای `sort` مرتب می‌کند.
