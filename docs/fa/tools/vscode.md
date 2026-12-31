# extension VS Code

<span class="badge badge-stable">پایدار</span>

extension VS Code POORIA پشتیبانی غنی از ویرایش برای فایل‌های `.por` و `.pooria` فراهم می‌کند.

## قابلیت‌ها

| قابلیت | توضیح |
|---------|--------|
| **highlight سینتکس** | پشتیبانی کامل از گرامر با رنگ‌آمیزی کلیدواژه، تایپ و رشته |
| **diagnostics** | گزارش خطای real-time از کامپایل‌ر |
| **تکمیل** | تکمیل خودکار وابسته‌به‌زمینه برای کلیدواژه‌ها، تایپ‌ها، توابع پرلود و اعضای ماژول |
| **hover** | اطلاعات تایپ و امضای توابع در hover |
| **رفتن به تعریف** | پرش به تعریف متغیر، تابع یا تایپ |
| **یافتن ارجاعات** | یافتن همه استفاده‌های یک نماد |
| **snippets** | الگوهای کد رایج (تابع، if/else، for، attempt/rescue و غیره) |

## نصب

extension در [ساختگاه pooria-language](https://github.com/xpoorib/pooria-language) موجود است و دارای کار CI مخصوص خود با **۸۹ تست** است.

## highlight سینتکس

extension اضافه‌نشدن فایل‌های `.por` و `.pooria` را تشخیص می‌دهد و highlight سینتکس برای این موارد فراهم می‌کند:

- **کلیدواژه‌ها:** `if`, `then`, `else`, `while`, `do`, `for`, `function`, `let`, `fix`, `use` و غیره
- **تایپ‌ها:** `Int`, `Num`, `Bool`, `Text`, `List`, `Map[Any, Any]`, `Any`, `Void` و غیره
- **پرلود:** `print`, `input`, `len`, `type_of`, `to_text`, `to_int`, `to_num`
- **literalها:** اعداد صحیح (ده‌دهی و hex)، اعداد اعشاری، رشته‌ها، booleanها، nil
- **توضیحات:** `#` تا پایان خط
- **عملگرها:** حسابی، مقایسه‌ای، منطقی

## snippets

| trigger | توضیح |
|---------|--------|
| `func` | تعریف تابع |
| `if` | دستور if |
| `ifelse` | دستور if/else |
| `while` | چرخه while |
| `for` | چرخه for...from...to |
| `forin` | چرخه for...in |
| `attempt` | بلوک attempt/rescue |
| `type` | تعریف تایپ رکورد |
| `use` | دستور use |
| `let` | تعریف متغیر |
| `fix` | تعریف ثابت |

## diagnostics

extension گزارش می‌دهد:

- خطای سینتکس (فقدان `.`، عدم تطابق `end` و غیره)
- خطای تایپ (ناهمگونی تایپ، عملیات نامشخص)
- خطای scope (متغیرهای تعریف‌نشده، bindهای پوشانده‌شده)
- خطای ماژول (وارد کردن حلقوی، ماژول‌های حل‌نشده)

هر diagnostic شامل:
- مکان فایل (خط و ستون)
- پیام خطای
- severity (خطای یا هشدار)

## تنظیمات

extension از طریق تنظیمات VS Code قابل تنظیم است:

```json
{
  "pooria.compilerPath": "./por",
  "pooria.formatOnSave": true
}
```

## مرتبط

- [مرجع CLI](/fa/tools/cli) — دستور `por`
- [REPL](/fa/tools/repl) — جلسه تعاملی POORIA
- [debugger و LSP](/fa/tools/debugger) — سرور زبان مستقل تخیم‌شده
