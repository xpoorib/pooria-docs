# POORIA Web

**ساختگاه:** [`xpoorib/pooria-web`](https://github.com/xpoorib/pooria-web)

فریم‌ورک وب full-stack برای POORIA. مسیرها، صفحات، فرم‌ها، دسترسی به داده و تعامل مرورگر همه در POORIA نوشته می‌شوند، و یک برنامه — `pooria-web` — آن‌ها را توسعه، کامپایل و ارائه می‌دهد.

```pooria
use WebApp.
use Html.

let app be WebApp.create({}).

WebApp.get(app, "/hello/:name", function(c as Context) as Any
  return Html.document("Hello", [], [Html.h1({}, ["Hello, " + WebApp.param(c, "name")])]).
end).

WebApp.get(app, "/api/time", function(c as Context) as Any
  return {"ok": true}.
end).

WebApp.run(app).
```

متن escape می‌شود، کیک‌ها `HttpOnly`، `Secure` و `SameSite` هستند، فرم‌ها نیازمند token CSRF هستند، و درخواست‌ها محدودیت اندازه و زمان دارند — بدون هیچ تنظیمی.

## نصب

یک archive برای لینوکس (x86-64، arm64) یا macOS (arm64) از [آثار](https://github.com/xpoorib/pooria-web/releases) دانلود کنید، استخراج کنید و `bin/` آن را در `PATH` خود قرار دهید. یا از منبع با یک کامپایل‌ر C، make، git و Python 3 کامپایل کنید:

```bash
git clone https://github.com/xpoorib/pooria-web && cd pooria-web
make            # bin/pooria-web
python3 -m venv .build/zig-0.13.0
.build/zig-0.13.0/bin/pip install ziglang==0.13.0
make wasm       # runtime مرورگر؛ تنها برای client.pooria لازم است
```

ویندوز به‌صورت داخی پشتیبانی نمی‌شود؛ از WSL استفاده کنید.

## شروع

```bash
pooria-web new shop && cd shop
pooria-web dev
```

`http://127.0.0.1:8000` را باز کنید و `site.pooria` را ویرایش کنید. صفحه هنگام ذخیره‌سازی reload می‌شود؛ أن‌ها سبک بدون reload جایگزین می‌شوند، و خطای در صفحه نمایش داده می‌شود در حالی که آخرین نسخه کارکرده ادامه می‌یابد.

| دستور | چه کاری انجام می‌دهد |
|---------|--------------------|
| `pooria-web dev` | سرور توسعه با hot reload |
| `pooria-web test` | اجرای فایل‌های `*_test.pooria` |
| `pooria-web build` سپس `start` | یک build تولیدی خودکار |
| `pooria-web export --base /repo` | فایل‌های استاتیک برای GitHub Pages |
| `pooria-web routes` | فهرست آنچه برنامه ارائه می‌دهد |

## چه چیزی درब्रिده شده

| حوزه | ماژول |
|------|--------|
| سرور: routing با پارامترهای تایپ‌شده، middleware، اطمینان REST، JSON، فایل استاتیک، WebSocketها بااتاق‌ها، تایمرها | `WebApp` |
| صفحات: اجزا به‌صورت توابع، templateهای HTML، Markdown | `Html`, `Views`, `Markdown` |
| وضعیت: signals، مقادیر محاسباتی، effects | `State` |
| فرم‌ها: یک schema، فرم را render، validation و بازنویسی می‌کند (سرور + مرورگر) | `Forms` |
| حساب‌ها: رمزعبورهای scrypt، سشن‌ها، tokenهای API امضا | `Auth` |
| داده: migrationها و queryها روی PooriaDB، سشن‌های ذخیره‌شده | `Database` |
| آپلودها: محدودیت اندازه و تشخیص تایپ از محتوای فایل | `Uploads` |
| برنامه‌های مرورگر: POORIA که روی WebAssembly در صفحه اجرا می‌شود | `Browser` |

## مثالها

ساختگاه چهار مثال کامل ارائه می‌دهد:

- [`examples/website`](https://github.com/xpoorib/pooria-web/tree/main/examples/website) — یک وب‌سایت عمومی با یک فهرست که در مرورگر فیلتر می‌شود؛ خروجی به فایل‌های استاتیک
- [`examples/blog`](https://github.com/xpoorib/pooria-web/tree/main/examples/blog) — پست‌های Markdown و یک feed Atom؛ خروجی به فایل‌های استاتیک
- [`examples/dashboard`](https://github.com/xpoorib/pooria-web/tree/main/examples/dashboard) — حساب‌ها، SQL، آپلودها و بروزرسانی زنده از طریق WebSocket؛ نیازمند سرور
- [`examples/api`](https://github.com/xpoorib/pooria-web/tree/main/examples/api) — یک API REST با token و validation؛ نیازمند سرور

اجرای یکی:

```bash
cd examples/blog && pooria-web dev
```

## محدوده‌های مهم

- **GitHub Pages تنها فایل ارائه می‌دهد.** یک وب‌سایت خروجی‌شده می‌تواند برنامه‌های مرورگر را در بر گیرد، اما نه سشن، مدیریت فرم، دیتابیس یا WebSocketها. این‌ها نیازمند یک ماشین که `pooria-web` را اجرا می‌کند، هستند.
- سرور **یک پروسه با یک خط** است. یک handler آهسته، هر درخواست دیگر را delays می‌کند، و یک برنامه را نمی‌توان روی چند پروسه پخش کرد.
- HTTP/1.1 را **بدون TLS** صحبت می‌کند. در تولید، یک فروشنده TLS را جلو بیاورید.
- PooriaDB خود را آزمایشی می‌خواند: یک پروسه در هر فایل، و پایداری پس از قطع برق برقرار نیست. پشتیبان بگیرید.
- این نسخه ۰٫۱ است. APIها ممکن است قبل از ۱٫۰ تغییر کنند.

## توسعه

```bash
make test           # تست واحد و end-to-end
make test-asan      # همان در under AddressSanitizer و UBSan
make test-browser   # runtime مرورگر روی jsdom
make test-chrome    # مثالها در Chrome (CHROME=/path/to/chrome)
```
