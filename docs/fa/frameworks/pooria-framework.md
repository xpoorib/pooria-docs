# فریم‌ورک POORIA (PF)

**ساختگاه:** [`xpoorib/pooria-framework`](https://github.com/xpoorib/pooria-framework)

فریم‌ورک POORIA (PF) یک فرافریم‌ورک برنامه مبتنی بر POORIA است. روی ماژول‌های کتابخانه استاندارد `Web` و `API` زبان ساخته می‌شود و Wiring سطحی برنامه را اضافه می‌کند: تنظیمات، یک فروشگاه سند مبتنی بر PooriaDB، مسیرهای اطمینان مبتنی بر schema، validation و bootstrap.

> **وضعیت:** پایه آزمایشی قابل اجرا، برای تولید آماده نیست. سشن امن، CSRF، دسترسی، مدیریت login/حساب، TLS یا همزمان‌سازی را ارائه نمی‌دهد. خود PooriaDB آزمایشی است؛ پایداری و آماده‌سازی برای تولید برقرار نیست.

## نیازمندی‌ها

لینوکس/POSIX، Git، یک کامپایل‌ر C11، Make، Python 3، pthreads، SQLite 3 و OpenSSL `libcrypto` (دومی آخر، وابستگی‌های bridge سازگاری قدیمی هستند). `curl` نیز در زمان اجرا برای کلاینت API اکوسیستم خروجی اختياری لازم است.

## کامپایل

کامپایل، منبع POORIA language و PooriaDB پین‌شده را در دایرکتوری `.build/` نادیده‌گرفته (در این ساختگاه vendor نشده‌اند) جذب می‌کند.

```bash
git clone https://github.com/xpoorib/pooria-framework
cd pooria-framework
./tools/build.sh
./bin/pooria doctor
./tests/run.sh
```

`tools/build.sh` کتابخانه C ثابت PooriaDB و ابزار chain کنونی را با binding محدود PF به عنوان `bin/por-pf` کامپایل می‌کند.

## اجرای API فریم‌ورک

```bash
PF_PORT=8080 PF_DATABASE=./items.pdb ./bin/pooria serve examples/framework-api/server.pooria
```

پیش‌فرض‌ها: `PF_HOST=127.0.0.1`، `PF_PORT=0` (پورت موقت انتخاب‌شده توسط OS)،
`PF_DATABASE` در دایرکتوری موقت سیستم، `PF_MAX_BODY=1048576`، بدون CORS. سرور URL واقعی شنیده‌شده خود را چاپ می‌کند.

مسیرهای سرور مثال:

- `GET /health`
- `GET /api/items`
- `POST /api/items` — JSON `{ "name": "...", "description": "..." }`
- `GET /api/items/:id`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`
- `GET/POST/PUT/DELETE /api/notes[/:id]` — فیلدهای schema تایپ‌شده مستقل

## ماژول‌های فریم‌ورک

فریم‌ورک کنونی زیر `framework/` قرار دارد:

| ماژول | هدف |
|--------|-------|
| `Config` | بارگذاری تنظیمات برنامه |
| `Framework` | bootstrap و `Framework.create(config)` / `Framework.run(app)` |
| `Resources` | مسیرهای اطمینان مبتنی بر schema (`Resources.field`, `Resources.register`) |
| `Store` | مجموعه‌های سند مبتنی بر PooriaDB |
| `PooriaDB` / `PooriaDBNative` | wrapping POORIA روی موتور PooriaDB |
| `Auth` | دستیارهای رمزعبور (KDF scrypt) |
| `EcosystemAPI` | کلاینت HTTP اختياری برای سرویس REST `pooria-ecosystem` جداگانه |

`Store` مجموعه‌های فریم‌ورک را در جدول‌های PooriaDB از طریق ماژول `PooriaDB` POORIA و یک binding بوم‌مل کوچک پایدار می‌کند. یک **لایه سند نازک، نه یک ORM کامل** است. ماژول `DB` داخی زبان، یک فروشگاه کلید-مقدار جداگانه است و توسط این `Store` **استفاده نمی‌شود**.

## مثال

```pooria
use "../../framework/Config".
use "../../framework/Framework".
use "../../framework/Resources".
use "../../framework/Store".

let config be Config.load().
let application be Framework.create(config).
let store be Store.open(config.database_path).
let items be Store.collection(store, "items").
let schema as Map[Text, Any] be {
  "name": Resources.field("text", true, 160),
  "description": Resources.field("text", false, 4000)
}.
Resources.register(application, items, "/api/items", schema).
Framework.run(application).
```

## API قدیمی

API PF قبلی (`src/Http.pooria`، `Router.pooria`، middleware، DI، رویدادها، به‌علاوه adapter SQLite) در ساختگاه با مجموعه یکپارچه ابزار chain پین‌شده خود باقی می‌ماند. **برنامه‌های جدید باید با ماژول‌های کنونی `framework/`، `Web`/`API` رسمی زبان و `Store` آزمایشی مبتنی بر PooriaDB PF شروع شوند.**

## محدوده‌های امنیتی و استقرار

ستخریهم‌کننده، ترتیبی، تنها HTTP/1.1 و مبتنی بر close اتصال است. برای HTTPS یک فروشنده معکوس TLS موردنیما اعتماد کنید. PF سشن، کیک امن، CSRF، جریان احراز هویت، دسترسی، محدودیت نرخ، MFA یا چرخش secret پیاده‌سازی نمی‌کند. دستیارهای Scrypt تنها یک KDF رمزعبور هستند، نه یک راه‌حل احراز هویت کامل.

## مجوز

MIT.
