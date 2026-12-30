# مشارکت در POORIA

از علاقه شما برای مشارکت در POORIA قدردانی می‌کنیم! این راهنما پوشش می‌دهد که چگونه مشارکت کنید.

## قوانین بنیادی

POORIA اصول مهندسی سختگیرانه دارد:

1. **بدون قابلیت‌های جعلی** — تنها چیزی را ارائه دهید که demonstr شده و تست شده
2. **بدون ضعیف‌سازی تست** — هرگز پوشش تست را برای passing کردن چیزی کاهش ندهید
3. **هر ادعای مدارک دارد** — مستندات باید با پیاده‌سازی تطابق داشته باشد
4. **ادعاهای بی‌ادعا** — اگر چیزی کار نمی‌کند، به‌صورت صریح بگویید

## روش‌های مشارکت

### گزارش باگ

issueها را در [github.com/xpoorib/pooria-language/issues](https://github.com/xpoorib/pooria-language/issues) ثبت کنید همراه با:
- نسخه POORIA (`por version`)
- پلتفرم (لینوکس/ویندوز/macOS)
- نمونه reproduction minimal
- رفتار موردانتظار vs. واقعی

### بهبود مستندات

مستندات در ساختگاه [pooria-docs](https://github.com/xpoorib/pooria-docs) قرار دارد:

```bash
git clone https://github.com/xpoorib/pooria-docs
cd pooria-docs
npm install
npm run dev
```

### مشارکت کد

1. ساختگاه [pooria-language](https://github.com/xpoorib/pooria-language) را fork کنید
2. یک شاخه قابلیت بسازید
3. برای تغییرات خود تست بنویسید
4. تأمین کنید که `make test` عبور می‌کند
5. یک pull request submit کنید

### مشارکت پادکست‌ها

پادکست‌ها را به رجیستری POORIA publish کنید:

```bash
por init my-package
# ... پادکست خود را بنویسید ...
por publish --upload
```

## تنظیم توسعه

```bash
git clone https://github.com/xpoorib/pooria-language
cd pooria-language
make              # کامپایل
make test         # اجرای همه تست‌ها
make test-asan    # اجرای با AddressSanitizer
```

## الزامات تست

هر تغییر باید عبور کند:

| مجموعه | توضیح |
|--------|--------|
| `tests/unit.c` | ۶۵۹+ تست واحد |
| `tests/pkg.c` | ۱۴۹+ تست واحد پادکست |
| `tests/integration.sh` | ۱۱۲+ تست یکپارچه |
| `tests/package.sh` | ۶۹+ تست E2E پادکست |
| برنامه‌های الگوی | ۲۱+ مثال قابل اجرا |
| تست spec | ۱۲۴+ تست انطباق |

## سبک کد

- **منبع C:** از سبک موجود استفاده کنید (کمان K&R، indentation ۲ خطی)
- **منبع POORIA:** از `por fmt` برای fmt استفاده کنید
- **تست‌ها:** هر قابلیت نیاز به تست دارد. تست‌های یکپارچه در `tests/integration.sh` قرار می‌گیرند

## استانداردهای مستندات

- همه مستندات باید قابلیت‌های پیاده‌سازی‌شده را به‌درستی بازتاب دهند
- هرگز قابلیت‌های پیش‌بینی‌شده را مانندة پیاده‌سازی‌شده مستند نکنید
- قابلیت‌های آزمایشی و پشتیبانی‌نشده را با وضوح نشان دهید
- نمونه‌های کد باید بر اساس کامپایل‌ر واقعی تست شوند

## آگاهی roadmap

قبل از شروع کار، [ROADMAP.md](https://github.com/xpoorib/pooria-language/blob/main/ROADMAP.md) را بررسی کنید تا بفهمید چه چیزی پیش‌بینی شده و چه چیزی در محدوده ۰٫۱ نیست.

## کد رفتاری

- با احترام و ساخت‌گرا باشید
- روی ارزش مهندسی تمرکز کنید
- به تازه‌واردان در یادگیری زبان کمک کنید
- مسائل امنیتی را به‌صورت خصوصی گزارش دهید (به [SECURITY.md](https://github.com/xpoorib/pooria-language/blob/main/SECURITY.md) مراجعه کنید)
