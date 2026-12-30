# آموزش شمارش کلمه

شمارش کلمات در متن، ردیابی فراوانی با یک مپ، و نمایش نتیجه مرتب‌شده.

## مسئله

با دریافت یک ورودی متن، بفهمید هر کلمه چند بارفراوانی شده و نتیجه را بر اساس فراوانی مرتب‌سازی شده نمایش دهید.

## راه‌حل

```pooria
use Strings.
use Collections.

let text be "the quick brown fox jumps over the lazy dog the fox".

# تقسیم به کلمات و شمارش
let words be Strings.split(Strings.lower(text), " ").
let counts as Map[Text, Int] be {}.

for word in words do
  if Collections.has(counts, word) then
    set counts[word] to counts[word] + 1.
  else
    set counts[word] to 1.
  end
end

# نمایش نتیجه مرتب‌شده
let keys be Collections.keys(counts).
Collections.sort(keys).

for key in keys do
  print(key + ": " + to_text(counts[key])).
end

print("Total unique words: " + to_text(len(counts))).
```

## توضیح

### مرحله ۱: آماده‌سازی متن

```pooria
use Strings.

let text be "the quick brown fox jumps over the lazy dog the fox".
let words be Strings.split(Strings.lower(text), " ").
```

- `Strings.lower()` به حروف کوچک تبدیل می‌شود برای شمارش بی‌استاندارد
- `Strings.split()` بر اساس فاصله به یک `List[Text]` تقسیم می‌شود

### مرحله ۲: شمارش فراوانی

```pooria
let counts as Map[Text, Int] be {}.

for word in words do
  if Collections.has(counts, word) then
    set counts[word] to counts[word] + 1.
  else
    set counts[word] to 1.
  end
end
```

- `Collections.has()` بررسی می‌کند آیا یک کلید در مپ وجود دارد
- `counts[word]` شمارش فعلی را دسترسی می‌دهد
- `set ... to ...` ورودی مپ را بروزرسانی می‌کند

### مرحله ۳: مرتب‌سازی و نمایش

```pooria
let keys be Collections.keys(counts).
Collections.sort(keys).

for key in keys do
  print(key + ": " + to_text(counts[key])).
end
```

## خواندن از فایل

```pooria
use Strings.
use Collections.
use Files.

let content be Files.read("input.txt").
let words be Strings.split(Strings.lower(Strings.trim(content)), " ").

let counts as Map[Text, Int] be {}.
for word in words do
  if len(word) > 0 then
    if Collections.has(counts, word) then
      set counts[word] to counts[word] + 1.
    else
      set counts[word] to 1.
    end
  end
end

let keys be Collections.keys(counts).
Collections.sort(keys).
for key in keys do
  print(key + ": " + to_text(counts[key])).
end
```

## نکات کلیدی

| مفهوم | سینتکس POORIA |
|--------|----------------|
| تقسیم رشته | `Strings.split(text, sep)` |
| حروف کوچک | `Strings.lower(text)` |
| عملیات مپ | `Collections.has()`, `Collections.keys()` |
| دسترسی مپ | `counts[key]` |
| مرتب‌سازی | `Collections.sort(list)` |
| خواندن فایل | `Files.read(path)` |

## گام‌های بعدی

- آموزش [محاسبات آماری](/fa/tutorials/stats) را امتحان کنید
- در مرجع، [ مپ‌ها ](/fa/reference/variables#map-literals) را یاد بگیرید
- ماژول [ Collections ](/fa/stdlib/collections) را بررسی کنید
