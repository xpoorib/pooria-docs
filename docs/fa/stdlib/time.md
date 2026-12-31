# Time

```pooria
use Time.
```

توابع ساعت، تاریخ و زمان‌سنجی.

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Time.now` | `() as Int` | میللی‌ثانیه ساعت دیواری از epoch |
| `Time.clock` | `() as Num` | ثانیه **مونوتونیک** (برای اندازه‌گیری زمان سپری‌شده) |
| `Time.elapsed` | `(start as Num) as Num` | ثانیه پس از یک reading `clock()` |
| `Time.sleep` | `(ms as Int) as Void` | خواب برای N میللی‌ثانیه (مقدار منفی را رد می‌کند) |
| `Time.date` | `() as Map[Any, Any]` | زمان محلی به عنوان مپ |

## مپ `date()`

`Time.date()` یک `Map[Any, Any]` با این کلیدها برمی‌گرداند:

| کلید | تایپ | توضیح |
|-------|------|--------|
| `"year"` | `Int` | سال کامل (مثلاً ۲۰۲۶) |
| `"month"` | `Int` | ۱–۱۲ |
| `"day"` | `Int` | ۱–۳۱ |
| `"hour"` | `Int` | ۰–۲۳ |
| `"minute"` | `Int` | ۰–۵۹ |
| `"second"` | `Int` | ۰–۵۹ |
| `"weekday"` | `Int` | ۰ = یک‌شنبه، ۶ = شنبه |

## مثالها

### زمان فعلی

```pooria
use Time.

let ms be Time.now().
print("Epoch ms: " + to_text(ms)).

let d be Time.date().
print(to_text(d["year"]) + "-" + to_text(d["month"]) + "-" + to_text(d["day"])).
```

### اندازه‌گیری زمان سپری‌شده

```pooria
use Time.

fix start be Time.clock().

# ... کار کنید ...
Time.sleep(100).

fix elapsed be Time.elapsed(start).
print("Took " + to_text(elapsed) + " seconds").
```

### تایمر ساده

```pooria
use Time.

print("Starting in 3...").
Time.sleep(1000).
print("2...").
Time.sleep(1000).
print("1...").
Time.sleep(1000).
print("Go!").
```

## نکات

- `now()` از ساعت دیواری سیستم استفاده می‌کند — می‌تواند به عقب پرتاب کند (NTP، تغییر زمان‌بندی).
- `clock()` **مونوتونیک** است — مناسب برای اندازه‌گیری طول مدت.
- `sleep()` مقدار منفی را با یک fault رد می‌کند.
