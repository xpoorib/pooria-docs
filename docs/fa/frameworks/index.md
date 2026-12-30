# فریم‌ورک‌ها

POORIA تنها یک زبان نیست — یک اکوسیستم کامل از **فریم‌ورک‌ها** است، هر کدام یک ساختگاه جداگانه در [حساب GitHub `xpoorib`](https://github.com/xpoorib). یک فریم‌ورک یک کتابخانه از ماژول‌های POORIA (و معمولاً یک runtime بوم‌مل) است که شما را قادر می‌سازد یک نوع برنامه خاص را بسازید: یک وب‌سایت، یک رابط کاربری گرافیکی، یک بازی، یک kernel GPU، یک برنامه موبایل و غیره.

هر فریم‌ورک در/برای POORIA نوشته شده. شما برنامه خود را در POORIA می‌نویسید و ماژول‌ها و لایه بوم‌مل فریم‌ورک کار را انجام می‌دهند. هیچ‌کدام نیاز به Node، Python یا هر زبان دیگری برای اجرای کد شما ندارند.

## اکوسیستم فریم‌ورک

| فریم‌ورک | ساختگاه | چه چیزی می‌سازید |
|-----------|----------|--------------------|
| [فریم‌ورک POORIA](/fa/frameworks/pooria-framework) | [`pooria-framework`](https://github.com/xpoorib/pooria-framework) | فرافریم‌ورک برنامه کامل: تنظیمات، منابع مبتنی بر schema، فروشگاه مبتنی بر PooriaDB |
| [POORIA Web](/fa/frameworks/pooria-web) | [`pooria-web`](https://github.com/xpoorib/pooria-web) | وب‌سایت‌های full-stack: صفحات، فرم‌ها، وضعیت، حساب‌ها، برنامه‌های مرورگر |
| [POORIA UI](/fa/frameworks/pooria-ui) | [`pooria-ui`](https://github.com/xpoorib/pooria-ui) | رابط کاربری دسکتاپ بوم‌مل: پنجره‌ها، widgetها، layoutها، canvas، تم‌ها |
| [POORIA GPU](/fa/frameworks/pooria-gpu) | [`pooria-gpu`](https://github.com/xpoorib/pooria-gpu) | محاسبات GPU: بافرها، ماتریس‌ها، فیلترهای تصویر، compute shader |
| [POORIA Graphics](/fa/frameworks/pooria-graphics) | [`pooria-graphics`](https://github.com/xpoorib/pooria-graphics) | گرافیک نرم 2D/3D: canvas، مسیر، mesh، shader، خروجی |
| [POORIA Network](/fa/frameworks/pooria-network) | [`pooria-network`](https://github.com/xpoorib/pooria-network) | شبکه: TCP/UDP، HTTP(S)، WebSocketها، چرخه غیرهمزمان، RPC |
| [POORIA Audio](/fa/frameworks/pooria-audio) | [`pooria-audio`](https://github.com/xpoorib/pooria-audio) | صدا و موسیقی: پخش، ضبط، ترکیب، سنتز، تحلیل |
| [POORIA Vision](/fa/frameworks/pooria-vision) | [`pooria-vision`](https://github.com/xpoorib/pooria-vision) |  sight کامپیوتری: فیلترها، segmentation، ردیابی، OCR، استنتاج |
| [POORIA Data](/fa/frameworks/pooria-data) | [`pooria-data`](https://github.com/xpoorib/pooria-data) | علوم داده: آرایه‌های N-D، DataFrame، جبر خطی، نمودارها |
| [POORIA Game](/fa/frameworks/pooria-game) | [`pooria-game`](https://github.com/xpoorib/pooria-game) | بازی‌های ۲D: پنجره، نقاشی، فیزیک، ورودی، صدا، رابط |
| [POORIA Mobile](/fa/frameworks/pooria-mobile) | [`pooria-mobile`](https://github.com/xpoorib/pooria-mobile) | برنامه‌های Android واقعی |
| [POORIA XR](/fa/frameworks/pooria-xr) | [`pooria-xr`](https://github.com/xpoorib/pooria-xr) | واقعیت گستش: ردیابی جهت، نمادها، صحنه‌های VR |
| [POORIA Robotics](/fa/frameworks/pooria-robotics) | [`pooria-robotics`](https://github.com/xpoorib/pooria-robotics) | ربات‌یک، embedded و IoT: GPIO، PWM، حسگرها، MQTT، کینماتیک |
| [POORIA OS](/fa/frameworks/pooria-os) | [`pooria-os`](https://github.com/xpoorib/pooria-os) | یک kernel OS freestanding که برنامه‌های POORIA را در QEMU اجرا می‌کند |
| [POORIA AI](/fa/frameworks/pooria-ai) | [`pooria-ai`](https://github.com/xpoorib/pooria-ai) | ادغام AI: چت، embedding، بازیابی (بر روی کتابخانه استاندارد HTTP) |
| [POORIA Test](/fa/frameworks/pooria-test) | [`pooria-test`](https://github.com/xpoorib/pooria-test) | یک فریم‌ورک تست: assertions، تست property، mockها |
| [POORIA Automation](/fa/frameworks/pooria-automation) | [`pooria-automation`](https://github.com/xpoorib/pooria-automation) | خودکارسازی فایل‌سیستم، دسکتاپ، مرورگرها و APIهای وب از اسکریپت‌های POORIA |

## چه چیزی **فریم‌ورک نیست**

این ساختگاه‌های `xpoorib` **فریم‌ورک برنامه نیستند** و اینجا به‌عنوان چنین مستند نمی‌شوند:

- **`pooria-cms`** — یک سیستم مدیریت محتوی که در Python نوشته شده. **فریم‌ورک POORIA نیست** و در محدوده این مستندات نیست.
- **`pooria-language`** — خود زبان: کامپایل‌ر، VM و ۱۵ ماژول کتابخانه استاندارد. به [راهنما](/fa/guide/) و [مرجع](/fa/reference/) مراجعه کنید.
- **`pooria-db`** (PooriaDB) — موتور دیتابیس SQL بوم‌مل که برخی فریم‌ورک‌ها (فریم‌ورک POORIA، POORIA Web) روی آن ساخته شده‌اند. یک موتور داده است، نه یک فریم‌ورک برنامه.
- **`pooria-docs`**، **`pooria-hub`**، **`pooria-playground`**، **`pooria-lsp`**، **`pooria-debugger`**، **`pooria-installer`**، **`pooria-textmate-grammar`** — ابزار و infrastructure، نه فریم‌ورک.

## فریم‌ورک‌ها چگونه توزیع می‌شوند

بسیاری از فریم‌ورک‌ها به‌عنوان یک **کامپایل‌های سفارشی ابزار `por`** ارائه می‌شوند — کامپایل‌ر و VM POORIA با توابع بوم‌مل فریم‌ورک linked. این لأن POORIA هیچ رابط plug-in برای کد بوم‌مل ندارد، بنابراین یک فریم‌ورک که نیاز به تابع بوم‌مل دارد ( یک رابط کاربری، یک GPU، یک ترکیب‌کننده صدا) باینال مشابه `por` خود را ارائه می‌دهد. چند فریم‌ورک (POORIA AI، POORIA Test، و ماژول‌های کتابخانه استاندارد POORIA `Web`/`API`/`DB`) روی باینال `por` stock اجرا می‌شوند.

الگوی عمومی این است:

```bash
# ۱. دریافت فریم‌ورک
git clone https://github.com/xpoorib/<framework>
cd <framework>

# ۲. کامپایل ابزار chain آن (مثال: POORIA UI)
bash tools/build.sh        # bin/por-pui را تولید می‌کند

# ۳. نوشتن و اجرای یک برنامه POORIA که از فریم‌ورک استفاده می‌کند
./bin/por-pui run app.pooria
```

چون هر فریم‌ورک یک ابزار chain جداگانه است، **فریم‌ورک موردنیاز خود را نصب کنید و باینال آن را استفاده کنید** تا برنامه خود را کامپایل و اجرا کنید. باینال `por` از `pooria-language`، POORIA plain و ست استاندرد `Web`/`API`/`DB` را اجرا می‌کند؛ باینال‌های فریم‌ورک ماژول‌ها و natives فریم‌ورک را روی آن اضافه می‌کنند.

## انتخاب فریم‌ورک

| می‌خواهم… | استفاده از |
|------------|--------|
| ساخت یک برنامه وب با صفحات، فرم‌ها و حساب‌ها | [POORIA Web](/fa/frameworks/pooria-web) |
| ساخت یک REST API / سرویسbackend | [POORIA Web](/fa/frameworks/pooria-web) یا [کتابخانه `Web`/`API`](/fa/stdlib/web) |
| ساخت یک برنامه دسکتاپ با پنجره‌ها و widgetها | [POORIA UI](/fa/frameworks/pooria-ui) |
| محاسبات عددی/ماتریس/تصویر سنگین روی GPU | [POORIA GPU](/fa/frameworks/pooria-gpu) |
| نقاشی گرافیک 2D/3D و خروجی تصویر | [POORIA Graphics](/fa/frameworks/pooria-graphics) |
| نوشتن یک سرویس یا کلاینت شبکه‌ای (TCP، HTTPS، WebSocket) | [POORIA Network](/fa/frameworks/pooria-network) |
| ساخت صدا، موسیقی یا تحلیل صوت | [POORIA Audio](/fa/frameworks/pooria-audio) |
| پردازش تصویر /  sight کامپیوتری | [POORIA Vision](/fa/frameworks/pooria-vision) |
| علوم داده / آمار / نمودارها | [POORIA Data](/fa/frameworks/pooria-data) |
| ساخت یک بازی ۲D | [POORIA Game](/fa/frameworks/pooria-game) |
| ساخت یک برنامه Android واقعی | [POORIA Mobile](/fa/frameworks/pooria-mobile) |
| انجام AR/VR / ردیابی نماد | [POORIA XR](/fa/frameworks/pooria-xr) |
| کنترل ربات‌ها، حسگرها یا دستگاه‌های IoT | [POORIA Robotics](/fa/frameworks/pooria-robotics) |
| اجرای POORIA روی یک kernel برهاق | [POORIA OS](/fa/frameworks/pooria-os) |
| فراخوانی یک API چت/embedding AI | [POORIA AI](/fa/frameworks/pooria-ai) |
| نوشتن و اجرای تست | [POORIA Test](/fa/frameworks/pooria-test) |
| خودکارسازی فایل‌سیستم، دسکتاپ یا مرورگر | [POORIA Automation](/fa/frameworks/pooria-automation) |
| ساخت یک برنامه full-featured با تنظیمات، منابع و فروشگاه | [فریم‌ورک POORIA](/fa/frameworks/pooria-framework) |

## وضعیت پیش از ۱٫۰

هر فریم‌ورک در نسخه **۰٫۱٫۰** (پیش از ۱٫۰) است. APIها ممکن است قبل از ۱٫۰ تغییر کنند. README و مستندات هر فریم‌ورک، منبع الزامی برای ماژول‌ها و توابع دقیق آن است؛ این مستندات هر کدام را خلاصه می‌کند و کد POORIA واقعی و قابل اجرا نشان می‌دهد.
