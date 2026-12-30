# آموزش محاسبه‌گر آماری

محاسبه میانگین، median و انحراف معیار — تمرین توابع، لیست‌ها و پهن‌سازی عددی.

## مسئله

با دریافت یک لیست از اعداد صحیح، این موارد را محاسبه کنید:
- **میانگین** (average)
- **median** (مقدار میانی)
- **انحراف معیار**

## راه‌حل

```pooria
use Math.
use Collections.

function mean(data as List[Int]) as Num
  let total be Collections.sum(data).
  let n be len(data).
  return total / n.
end

function median(data as List[Int]) as Num
  let sorted be Collections.concat(data, []).
  Collections.sort(sorted).
  let n be len(sorted).
  if n % 2 == 1 then
    return sorted[n / 2].
  else
    let mid be n / 2.
    return (sorted[mid - 1] + sorted[mid]) / 2.
  end
end

function stddev(data as List[Int]) as Num
  let m be mean(data).
  let sum_sq as Num be 0.0.
  for x in data do
    let diff be x - m.
    set sum_sq to sum_sq + diff * diff.
  end
  return Math.sqrt(sum_sq / len(data)).
end

# داده‌های آزمایشی
let scores be [85, 92, 78, 95, 88, 76, 90, 84, 91, 87].

print("Scores: " + to_text(scores)).
print("Count:  " + to_text(len(scores))).
print("Mean:   " + to_text(mean(scores))).
print("Median: " + to_text(median(scores))).
print("StdDev: " + to_text(stddev(scores))).
```

## توضیح

### پهن‌سازی Int → Num

```pooria
function mean(data as List[Int]) as Num
  let total be Collections.sum(data).    # Int برمی‌گرداند
  let n be len(data).                    # Int برمی‌گرداند
  return total / n.                      # Int / Int → Int، سپس به Num پهن می‌شود
end
```

تایپ بازگشتی `Num` است. نتیجه `Int` از `total / n` به‌صورت خودکار به `Num` پهن می‌شود — این تنها تبدیل ضمنی در زبان است.

### کار با لیست‌ها

```pooria
let sorted be Collections.concat(data, []).
Collections.sort(sorted).
```

`concat` با یک لیست خالی کپی می‌سازد (بنابراین منبع را تغییر نمی‌دهیم). `sort` در جای خود مرتب می‌کند.

### توابع Math

```pooria
return Math.sqrt(sum_sq / len(data)).
```

`Math.sqrt` یک `Num` می‌گیرد و یک `Num` برمی‌گرداند. تقسیم `sum_sq / len(data)` یک `Num` تولید می‌کند چون `sum_sq` قبلاً `Num` است.

## خروجی موردانتظار

```
Scores: [85, 92, 78, 95, 88, 76, 90, 84, 91, 87]
Count:  10
Mean:   86
Median: 87
StdDev: 5.5...
```

## نکات کلیدی

| مفهوم | سینتکس POORIA |
|--------|----------------|
| توابع | `function name(params) as Type ... end` |
| پهن‌سازی Int → Num | خودکار در بازگشت، انتساب، آرگومان |
| عملیات لیست | `Collections.sum`, `Collections.sort`, `Collections.concat` |
| Math | `Math.sqrt` |
| چرخه for-in | `for x in list do ... end` |

## گام‌های بعدی

- آموزش [سرور وب](/fa/tutorials/web-server) را امتحان کنید
- در مرجع، [ توابع ](/fa/reference/functions) را یاد بگیرید
- ماژول [ Math ](/fa/stdlib/math) را بررسی کنید
