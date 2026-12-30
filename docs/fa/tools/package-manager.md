# پادکست‌منجر

پادکست‌منجر بخشی از CLI `por` است — هیچ باینال جداگانه‌ای وجود ندارد. وابستگی‌ها را از یک رجیستری قابل تنظیم نصب می‌کند، نسخه‌های دقیق را در یک lockfile ضبط می‌کند، هر ابزار را با SHA-256 تأیید می‌کند، و پادکست‌های نصب‌شده را به عنوان ماژول در اختیار کامپایل‌ر قرار می‌دهد.

## دستورها

| دستور | هدف |
|--------|--------|
| `por init [directory]` | ساخت `pooria.json`، `src/main.pooria`، `pooria.lock`، `.gitignore` |
| `por install [name[@version]] [--registry URL] [--offline]` | اضافه کردن وابستگی یا همگامی‌سازی همه از manifest |
| `por remove <name> [--registry URL]` | حذف یک وابستگی و پاک‌سازی فایل‌های آن |
| `por update [name] [--registry URL]` | تجزیه دوباره در محدوده‌های اعلام‌شده |
| `por list` | فهرست پادکست‌های نصب‌شده |
| `por search <query> [--registry URL]` | جست‌وجو در ایندکس رجیستری |
| `por info <name> [--registry URL]` | نمایش meta رجیستری و نسخه‌ها |
| `por verify` | hash کردن دوباره هر فایل نصب‌شده بر اساس `.integrity.json` و lock |
| `por publish [--upload]` | validation + بسته‌بندی `dist/<name>-<version>.ppkg`؛ `--upload` از طریق `gh` publish می‌کند |
| `por validate <path>…` | validation manifest، lockfile، اسناد رجیستری، یا archive `.ppkg` |

## شروع سریع

```bash
por init my-app
cd my-app
por install hello --registry /path/to/registry

# ویرایش src/main.pooria:
#   use hello.
#   print(hello.greet("world")).

por run src/main.pooria
por verify
```

## ساختار پروژه

```
my-app/
  pooria.json                          # manifest (name, version, deps)
  pooria.lock                          # نسخه‌های تجزیه‌شده، SHA-256، رجیستری
  src/
    main.pooria                        # نقطه ورود
  .pooria/
    packages/<name>/<version>/         # فایل‌های نصب‌شده (0644)
    packages/<name>/<version>/.integrity.json   # SHA-256 بر اساس فایل
  dist/                                # توسط por publish ساخته می‌شود
```

## manifest (`pooria.json`)

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "My POORIA application",
  "main": "src/main.pooria",
  "pooria": ">=0.1.0",
  "dependencies": {
    "hello": "^1.0.0"
  }
}
```

### فیلدهای الزامی

| فیلد | شکل |
|-------|------|
| `name` | `^[a-z0-9]([a-z0-9._-]*[a-z0-9])?$`، ≤۶۴ نویسه |
| `version` | `X.Y.Z[-prerelease]` |

### فیلدهای اختياری

| فیلد | پیش‌فرض |
|-------|---------|
| `description` | — |
| `license` | — |
| `repository` | توسط `por publish` لازم است؛ باید `https://github.com/OWNER/REPO` باشد |
| `main` | `src/main.pooria` |
| `pooria` | `>=0.1.0` (محدوده سازگاری کامپایل‌ر) |
| `registry` | — |
| `authors` | — |
| `keywords` | — |
| `dependencies` | `{}` |

## محدوده‌های نسخه

| سینتکس | معنا |
|--------|--------|
| `1.2.3` یا `=1.2.3` | نسخه دقیق |
| `^1.2.3` | ≥1.2.3 <2.0.0 |
| `~1.2.3` | ≥1.2.3 <1.3.0 |
| `>=1.2.0` | بزرگ‌تر یا برابر |
| `1.2` | ≥1.2.0 <1.3.0 |
| `*` یا خالی | هر ارائه |
| فاصله/کاما | AND |
| `\|\|` | OR |

## تجزیه

- **تک‌تک‌کننده:** نام پادکست‌ها بر اساس حروف الفبا پردازش می‌شوند، نسخه‌ها از جدید به قدیمی آزمایش می‌شوند
- نسخه‌های lockfile‌پین‌شده اول آزمایش می‌شوند
- پرشته با حد کار (۲۰،۰۰۰)
- تعارض، پادکست، محدوده‌های متنافس و کسی که آنها را خواسته گزارش می‌دهد
- چرخه‌های وابستگی با مسیر چرخه رد می‌شوند
- `pooria.lock` برای هر پادکست: نام، نسخه، منبع، SHA-256، وابستگی‌ها، رجیستری را ضبط می‌کند

## رجیستری

### ترتیب انتخاب

`--registry` > `$POORIA_REGISTRY` > `registry` در `pooria.json` پروژه > `registry` در `$POORIA_HOME/config.json` > پیش‌فرض

### رجیستری رسمی

```bash
REG=https://raw.githubusercontent.com/xpoorib/pooria-language/main/registry

por install framework --registry $REG
por install pooriadb  --registry $REG
por install ecosystem --registry $REG
por verify
```

### پادکست‌های موجود

| پادکست | نسخه | توضیح |
|---------|--------|--------|
| `framework` | 0.1.0 | فرافریم‌ورک وب از pooria-framework |
| `pooriadb` | 0.1.0 | دیتابیس از pooria-db |
| `ecosystem` | 0.1.0 | ابزارهای اکوسیستم از pooria-ecosystem |

### رجیستری محلی

رجیستری می‌تواند یک URL یا یک دایرکتوری محلی plain باشد (برای توسعه offline مفید است):

```bash
por install my-package --registry /path/to/local/registry
```

## حالت offline

```bash
POORIA_OFFLINE=1 por install        # متغیر محیطی
# یا در config.json: "offline": true
```

- هرگز شبکه را لمس نمی‌کند
- meta از میرور، ابزار از cache
- ورودی فقدان cache یک خطاست که می‌گوید چه چیزی را هنگام online اجرا کنید

## ادغام ماژول

یک `use name.` plain را تجزیه می‌کند:

1. کتابخانه استاندارد (همیشه اول)
2. پادکست‌های نصب‌شده پروژه (lockfile‌پین‌شده)

```pooria
use hello.
print(hello.greet("world")).
```

اگر نصب نشده → خطای کامپایل: `unknown module 'hello' … run 'por install hello'`.

## امنیت

- هر ابزار بر اساس SHA-256 تأیید می‌شود (lockfile/meta)
- archive با محافظت از traversal/link نمادین/بمب استخراج می‌شود
- هیچ کد یا هوک پادکست در نصب اجرا نمی‌شود
- token‌ها هرگز چاپ نمی‌شوند و هرگز در خط دستور قرار نمی‌گیرند

برای مدل تهدید کامل، [package-security.md](https://github.com/xpoorib/pooria-language/blob/main/docs/package-security.md) را ببینید.
