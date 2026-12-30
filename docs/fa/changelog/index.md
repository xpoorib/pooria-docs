# changelog

همه تغییرات قابل توجه در زبان POORIA، کامپایل‌ر، VM و کتابخانه استاندارد اینجا مستند شده‌اند. POORIA پیش از ۱٫۰ است و ارائه‌های منتشرشده ندارد — این لاگ ردیابی میله‌های توسعه است.

## نسخه ۰٫۱٫۰ (فعلی)

### زبان

- ✅ زبان استاتیک‌تایب‌دار با سینتکس جمله‌ای انگلیسی
- ✅ `Int` (۶۴ بیتی)، `Num` (IEEE-754)، `Bool`، `Text`، `Void`، `Nil`، `Any`، `Func`، `Error`
- ✅ مجموعه‌های generik `List[T]` و `Map[K,V]`
- ✅ تایپ‌های رکورد با پارامترهای generik (`type Box[T] { v as T }`)
- ✅ توابع درجه‌ی الأول و کلوزرها با تحریک مبتنی بر cell
- ✅ مدل bind `let`/`fix`/`set` (بدون عملگر `=`)
- ✅ `if`/`else if`/`else`، `while`، `for...in`، `for...from...to`
- ✅ مدیریت خطا `attempt`/`rescue` با تایپ `Error`
- ✅ `raise` با wrapping متن و faultهای زمان اجرا
- ✅ `break`، `continue`، `return` با تمیزسازی صحیح stack handler
- ✅ سیستم ماژول: `use Name.`, `use "path".`, `use package.`
- ✅ دقیقاً یک تبدیل ضمنی: `Int → Num`
- ✅ بدون حقیقت‌گرایی — شرایط باید `Bool` باشد
- ✅ بررسی سرریز عدد صحیح (`fault` raised می‌کند)
- ✅ تعریف‌های تایپ و تابع generik با استنتاج

### کامپایل‌ر

- ✅ parser تجزیه بازگشتی → AST
- ✅ جدول نماد، تجزیه‌کننده scope، بررسی‌کننده تایپ
- ✅ IR + ISA بایت‌کد سفارشی (حدود ۶۰ opcode)
- ✅ تأییدکننده بایت‌کد (ساختار، جریان کنترل، جریان داده بالشه)
- ✅ فرمت فایل `.pbc` با محافظت CRC32
- ✅ تا ۱۰ خطای سینتکس در هر فایل با resynchronizing

### ماشین مجازی

- ✅ ماشین بالشه با frame فراخوانی
- ✅ cells و upvalues برای کلوزرها
- ✅ مدیریت خطا try/unwind
- ✅ محافظت‌های سرریز بالشه (۱۶،۳۸۴ مقدار)
- ✅ گردش‌سنج mark-and-sweep

### کتابخانه استاندارد (۱۵ ماژول)

- ✅ `Math` — sqrt، مثلثات، گرد، min/max، clamp
- ✅ `Strings` — find، replace، split، case، trim، join
- ✅ `Collections` — push، pop، sort، map_list، filter، reduce
- ✅ `IO` — line، die
- ✅ `Files` — read، write، دایرکتوری‌ها، env، قفل‌های مشورتی
- ✅ `Time` — now، clock، elapsed، sleep، date
- ✅ `Conversion` — expect_int/num/text/bool/list/map/func
- ✅ `JSON` — parse، stringify، stringify_pretty، valid
- ✅ `Binary` — بافرهای بایت، I/O فایل، رمزگذاری، CRC32
- ✅ `Encoding` — base64، hex
- ✅ `Net` — listen TCP، connect، accept، send، recv
- ✅ `HTTP` — کلاینت GET، POST، PUT، DELETE
- ✅ `Web` — سرور HTTP با routing، middleware، فایل استاتیک
- ✅ `API` — پاکت‌های REST JSON، validation، mapping خطا
- ✅ `DB` — دیتابیس کلید-مقدار پایدار با WAL و تراکنش‌ها

### ابزارها

- ✅ CLI `por`: run، build، check، dis، test، fmt، lint، doc، clean، repl
- ✅ پادکست‌منجر: init، install، remove، update، list، search، info، verify، publish، validate
- ✅ extension VS Code با ۸۹ تست
- ✅ REPL با تعریف‌های مستمر

### تست

- ۶۵۹+ تست واحد زبان
- ۱۴۹+ تست واحد پادکست
- ۱۱۲+ تست یکپارچه
- ۶۹+ تست E2E پادکست‌منجر
- ۲۱+ برنامه الگو
- ۱۲۴+ تست انطباق spec
- تست فزز smoke با ۸ هدف

### پلتفرم‌ها

- ✅ لینوکس (Ubuntu) — تست CI
- ✅ ویندوز (MSYS2 UCRT64/MinGW-w64) — تست CI

### در ۰٫۱ نیست

- ❌ بلوک‌های `finally`
- ❌ تایپ‌های null (`T?`)
- ❌ محدوده‌ها/TRAITهای generik
- ❌ آرگومان‌های تایپ صریح در محل فراخوانی
- ❌، overloading عملگر
- ❌ روش‌ها روی رکوردها
- ❌ تغییر نام وارد کردن
- ❌ LSP مستقل (`por lsp`)
- ❌ debugger
- ❌ خود-نصب
- ❌runtime غیرهمزمان (پایه‌ای مستندشده طرح‌ریزی‌شده)
- ❌ TLS در سرور Web
- ❌ WebSockets، HTTP/2
- ❌ پشتیبانی MSVC

## تاریخچه نسخه‌ها

برای change log کامل با مدارک تست، [CHANGELOG.md](https://github.com/xpoorib/pooria-language/blob/main/CHANGELOG.md) در ساختگاه زبان را ببینید.

## ارائه‌ها

| ارائه | محتوا |
|---------|----------|
| [`packages-0.1.0`](https://github.com/xpoorib/pooria-language/releases/tag/packages-0.1.0) | پادکست‌های قابل نصب `framework`، `pooriadb`، `ecosystem` |
