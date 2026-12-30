# آموزش فیز بوز

تمرین کلاسیک فیز بوز — یک روش عالی برای یادگیری کنترل جریان POORIA.

## مسئله

اعداد از ۱ تا ۱۰۰ را چاپ کنید، اما:
- برای مضرب‌های ۳، «فیز» چاپ کنید
- برای مضرب‌های ۵، «بوز» چاپ کنید
- برای مضرب‌های هر دو ۳ و ۵، «فیز بوز» چاپ کنید

## راه‌حل

```pooria
for i from 1 to 100 do
  if i % 15 == 0 then
    print("FizzBuzz").
  else if i % 3 == 0 then
    print("Fizz").
  else if i % 5 == 0 then
    print("Buzz").
  else
    print(to_text(i)).
  end
end
```

ذخیره‌سازی به صورت `fizzbuzz.por` و اجرا:

```bash
por run fizzbuzz.por
```

## توضیح

### چرخه

```pooria
for i from 1 to 100 do
  # ...
end
```

`for...from...to` یک چرخه شمارش‌شده می‌سازد. `i` مقادیر ۱، ۲، ۳، ...، ۱۰۰ را (در بر گیرند) می‌گیرد.

### شرایط

```pooria
if i % 15 == 0 then
  print("FizzBuzz").
else if i % 3 == 0 then
  print("Fizz").
else if i % 5 == 0 then
  print("Buzz").
else
  print(to_text(i)).
end
```

- `%` عملگر modulo است (باقیمانده پس از تقسیم)
- `==` مقایسه هم‌ارزی است
- زنجیره کامل `if`/`else if`/`else` **یک** `end` به اشتراک می‌گذارد
- هر دستور با `.` پایان می‌گیرد

### چرا اول `% 15` بررسی می‌کنیم؟

عدد قابل‌تقسیم بر هر دو ۳ و ۵، قابل‌تقسیم بر ۱۵ است. بررسی `i % 15 == 0` ابتدا، این حالت را قبل از بررسی‌های جداگانه دستگیر می‌کند.

## نوآوری: استفاده از تابع

```pooria
function fizzbuzz(n as Int) as Void
  for i from 1 to n do
    if i % 15 == 0 then
      print("FizzBuzz").
    else if i % 3 == 0 then
      print("Fizz").
    else if i % 5 == 0 then
      print("Buzz").
    else
      print(to_text(i)).
    end
  end
end

fizzbuzz(100).
```

## نوآوری: ساختن یک لیست

```pooria
use Collections.

function fizzbuzz_list(n as Int) as List[Text]
  let result be [].
  for i from 1 to n do
    if i % 15 == 0 then
      Collections.push(result, "FizzBuzz").
    else if i % 3 == 0 then
      Collections.push(result, "Fizz").
    else if i % 5 == 0 then
      Collections.push(result, "Buzz").
    else
      Collections.push(result, to_text(i)).
    end
  end
  return result.
end

let results be fizzbuzz_list(20).
for item in results do
  print(item).
end
```

## نکات کلیدی

| مفهوم | سینتکس POORIA |
|--------|----------------|
| چرخه شمارش‌شده | `for i from 1 to N do ... end` |
| modulo | `i % 3` |
| زنجیره if/else | `if ... then ... else if ... else ... end` |
| عدد به متن | `to_text(i)` |
| پایان دستور | هر دستور با `.` پایان می‌گیرد |

## گام‌های بعدی

- آموزش [شمارش کلمه](/fa/tutorials/wordcount) را برای پردازش رشته امتحان کنید
- در مرجع، [ توابع ](/fa/reference/functions) را یاد بگیرید
- [ کنترل جریان ](/fa/reference/operators) را با تفصیل بررسی کنید
