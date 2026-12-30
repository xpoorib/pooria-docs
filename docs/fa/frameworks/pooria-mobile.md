# POORIA Mobile

**ساختگاه:** [`xpoorib/pooria-mobile`](https://github.com/xpoorib/pooria-mobile)

**ساخت برنامه‌های Android واقعی در POORIA** — زبان استاتیک‌تایب‌دار با کامپایل‌ر مختص خود، بایت‌کد تأییدشده (`.pbc`) و VM C11. منطق برنامه، رابط و مسیریابی شما در POORIA نوشته می‌شود؛ فریم‌ورک آن‌ها را به بایت‌کد تأییدشده کامپایل می‌کند، VM POORIA واقعی را در `libpooria.so` (اصلی arm64-v8a) گنجانده، وartifact قابل نصب APK/AAB ارائه می‌دهد.

```pooria
use "../lib/Mobile".

let st as Map[Any, Any] be Mobile.state().
let count as Int be Mobile.state_int(st, "count", 0).
if Mobile.event_type() == "tap" and Mobile.event_id() == "increment" then
  set count to count + 1.
end
set st["count"] to count.
Mobile.show(
  Mobile.screen("home", "POORIA Mobile",
    Mobile.column([Mobile.text("Count: " + to_text(count)),
                   Mobile.button("increment", "Increment")])),
  st).
```

## وضعیت — MVP صریح (v0.1.0)

چه چیزی امروز کار می‌کند و چه چیزی به‌صورت عامدانه هنوز کار نمی‌کند، در [`docs/RUNTIME.md`](https://github.com/xpoorib/pooria-mobile/blob/main/docs/RUNTIME.md) مستند شده است. نسخه کوتاه:

- ✅ **کامپایل‌های Android واقعی:** debug APK + release APK/AAB، arm64-v8a (+ armeabi-v7a، x86_64)، minSdk 26، targetSdk 35 (Android 15)، تأییدشده در CI.
- ✅ **رابط واکنشی deklarative** render شده از درختی‌های POORIA، مسیریابی در وضعیت POORIA، رویدادهای tap/long-press/ورودی متن.
- ✅ **اثر دستگاه از POORIA:** دوربین، GPS، حسگرها (snapshotها)، میکروفون، اعلان‌ها، HTTP، SQLite، مجوزها، ذخیره‌سازی امن Keystore، پخش رسانه، اجراهای پس‌زمینه JobScheduler.
- ✅ **شبیه‌ساز دسکتاپ** (`pooria-mobile run`) که **همان** بایت‌کد و پروتول را تمرین می‌کند — توسعه و تست منطق POORIA بدون دستگاه.
- ⚠️ **مدل اجرا:** میزبان برنامه شما را **بارها در هر رویداد** اجرا می‌کند و شما رابط + وضعیت + اثر برمی‌گردانید. برنامه‌ها باید هر اجرا را تمام کنند. callbackهای live-VM فاز ۲ هستند.
- ⚠️ **HTTP:** native HTTP دسکتاپ POORIA از باینال سیستم `curl` استفاده می‌کند که برنامه‌های Android آن را ندارند — بنابراین HTTP از طریق اثر bridge میزبان می‌رود (مستندشده، با خطای زمان اجرا روشن از مسیر native).

## ماژول‌ها و API

ماژول هسته `Mobile` است، با تابع‌هایی مانند:

| تابع | هدف |
| --- | --- |
| `Mobile.state()` | گرفتن مپ وضعیت برنامه فعلی |
| `Mobile.state_int(st, key, fallback)` | خواندن یک عدد صحیح از وضعیت |
| `Mobile.event_type()` / `Mobile.event_id()` | بررسی رویداد فعلی |
| `Mobile.screen(title, name, tree)` | ساخت یک صفحه از درختی widget |
| `Mobile.column([...])` / `Mobile.row([...])` | containers layout |
| `Mobile.text(s)` / `Mobile.button(id, label)` | widgetها |
| `Mobile.show(screen, state)` | render صفحه و پایدار کردن وضعیت |

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-mobile) — مرجع API کامل، مدل runtime، و templateهای پروژه
  (`calculator`، `camera`، `notes`، `weather`)
