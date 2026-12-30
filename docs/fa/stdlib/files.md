# Files

```pooria
use Files.
```

عملیات فایل‌سیستم. همه مسیرها `Text` هستند. شکست‌ها مقادیر `Error` قابل‌گرفتن (نوع `io` یا `fs`) raised می‌کنند.

## عملیات فایل

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Files.read` | `(path as Text) as Text` | خواندن کامل فایل به عنوان متن |
| `Files.write` | `(path as Text, content as Text) as Void` | نوشتن متن به فایل (ایجاد/بریدن) |
| `Files.append` | `(path as Text, content as Text) as Void` | الحاق متن به فایل |
| `Files.exists` | `(path as Text) as Bool` | آیا مسیر وجود دارد؟ (همیشه raise نمی‌کند) |
| `Files.remove` | `(path as Text) as Void` | حذف فایل |
| `Files.read_lines` | `(path as Text) as List[Text]` | خواندن فایل، تقسیم بر `\n` |
| `Files.size` | `(path as Text) as Int` | طول بایت فایل منظم |
| `Files.mtime` | `(path as Text) as Int` | زمان ویرایش به ثانیه epoch |
| `Files.copy` | `(src as Text, dst as Text) as Void` | کپی فایل (اتم از طریق temp+rename) |
| `Files.move` | `(src as Text, dst as Text) as Void` | تغییر نام/جابجایی فایل |

## عملیات دایرکتوری

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Files.mkdir` | `(path as Text) as Void` | ایجاد دایرکتوری |
| `Files.is_file` | `(path as Text) as Bool` | آیا فایل منظم است؟ |
| `Files.is_dir` | `(path as Text) as Bool` | آیا دایرکتوری است؟ |
| `Files.list` | `(path as Text) as List[Text]` | فهرست ورودی‌های دایرکتوری |
| `Files.rmdir` | `(path as Text) as Void` | حذف دایرکتوری خالی |
| `Files.remove_all` | `(path as Text) as Void` | حذف درخت به‌صورت تودرتو |
| `Files.cwd` | `() as Text` | دایرکتوری کار فعلی |
| `Files.is_symlink` | `(path as Text) as Bool` | آیا لینک نمادین است؟ (همیشه `false` روی ویندوز) |

## ابزارهای مسیر

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Files.join` | `(a as Text, b as Text) as Text` | الحاق با یک `/` |
| `Files.normalize` | `(path as Text) as Text` | جمع‌بندی `//`، `.`، `..`؛ حل لینک نمادین |
| `Files.temp_file` | `() as Text` | ایجاد فایل موقت زیر `$TMPDIR` |
| `Files.temp_dir` | `() as Text` | ایجاد دایرکتوری موقت زیر `$TMPDIR` |

## متغیرهای محیطی

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Files.env` | `(name as Text) as Text` | گرفتن متغیر محیطی (رشته خالی اگر تنظیم‌نشده) |
| `Files.env_or` | `(name as Text, fallback as Text) as Text` | گرفتن متغیر محیطی با جایگزین |
| `Files.set_env` | `(name as Text, value as Text) as Void` | تنظیم متغیر محیطی |

## قفل‌های راهنما

```pooria
Files.lock(path as Text, timeout_ms as Int) as Bool
Files.unlock(path as Text) as Bool
```

- `lock` یک **انحصاری** در سطح OS می‌گیرد (`fcntl` روی POSIX، `LockFileEx` روی ویندوز).
- هر ۱۰ ms تا `timeout_ms` (۰ = یک تلاش) تلاش می‌کند.
- وقتی در دست است `true` برمی‌گرداند؛ در صورت timeout/شکست `false`.
- قفل مجدد همان مسیر در یک proses، `true` ایده‌آل است.
- `unlock` قفل را رها می‌کند (`true`)، یا `false` وقتی که در دست این proses نیست.
- فایل‌های قفل **هرگز در unlock حذف نمی‌شوند**.
- حداکثر ۶۴ قفل در دست در یک proses.

```pooria
use Files.

if Files.lock("data.lock", 5000) then
  # انحصاری تا ۵ ثانیه
  Files.write("data.txt", "updated").
  Files.unlock("data.lock").
else
  print(" نمی‌توانستم قفل را بگیرم").
end
```

## مثالها

```pooria
use Files.

# نوشتن و خواندن
Files.write("output.txt", "Hello, POORIA!").
let content be Files.read("output.txt").
print(content).

# بررسی وجود
if Files.exists("config.json") then
  let config be Files.read("config.json").
  print(config).
else
  print("Config یافت نشد").
end

# فهرست دایرکتوری
Files.mkdir("output").
for entry in Files.list("output") do
  print(entry).
end

# محیط
let home be Files.env_or("HOME", "/tmp").
print("Home: " + home).
```

##رفتار خطای

- `read`/`write`/`append`/`remove` در صورت شکست، خطای `io` raised می‌کنند.
- `exists` به جای raised، `false` برمی‌گرداند.
- `size`/`mtime` در صورت فقدان فایل یا غیرمنظم بودن، `fault` (نوع `fs`) raised می‌کنند.
- `set_env` نام‌های حاوی `=` را نادیده می‌گیرد.
- `temp_file`/`temp_dir`: کاربر مالک است و باید تمیز کند.
