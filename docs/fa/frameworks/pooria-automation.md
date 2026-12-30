# POORIA Automation

**ساختگاه:** [`xpoorib/pooria-automation`](https://github.com/xpoorib/pooria-automation)

خودکارسازی فایل‌ها، برنامه‌ها، دسکتاپ، مرورگرها و APIهای وب با اسکریپت‌های POORIA یا workflowهای JSON، روی ویندوز، لینوکس و macOS.

یک برنامه است، `pooria-automation`: کامپایل‌ر و ماشین مجازی POORIA به‌علاوه توابع خودکارسازی بوم‌مل و یک مجموعه از ماژول‌های POORIA. محلی اجرا می‌شود، نیازی به حساب یا خدمات پولی ندارد، و تا زمانی که اجازه ندهدید هیچ کاری حساس انجام نمی‌دهد.

```pooria
use Batch.
use Browser.

let plan be Batch.organize("Downloads", { "Images": ["*.png"], "Papers": ["*.pdf"] }).
print(Batch.describe(plan)).
Batch.apply(plan, { "conflict": "number" }).

Browser.with({}, function(page as Map[Any, Any]) as Any
  Browser.go(page, "https://example.com").
  print(Browser.text(page, "h1")).
  return nil.
end).
```

## مجوزهای بر اساس ایمنی

خودکارسازی می‌تواند با فایل‌ها، صفحه و مرورگر شما در تماس باشد، بنابراین از یک مدل اعطا صریح استفاده می‌کند. یک اجرای تنفيذ به‌صورت دقیق می‌گوید یک اسکریپت چه می‌کند و چه مجوزهایی نیاز دارد:

```console
$ pooria-automation --dry-run run tidy.pooria
[dry-run] files.write: /home/me/Downloads/cat.png
...
[dry-run] a real run needs these grants:
  --allow "files.write=/home/me/Downloads/Images"
  --allow "files.write=/home/me/Downloads/cat.png"
  --allow "browser=example.com:443"

$ pooria-automation --allow files.write=Downloads --allow browser=example.com run tidy.pooria
```

## چه چیزی می‌تواند انجام دهد

| حوزه | ماژول‌ها |
| --- | --- |
| فایل‌ها و دایرکتوری‌ها | `Batch`، `Folders`، `CSV` |
| دسکتاپ و پنجره‌ها | `Screen`، `Window`، `Clipboard`، `Input` |
| مرورگرها | `Browser` |
| APIهای وب | `Rest` |
| برنامه‌ریزی و workflowها | `Schedule`، `Workflow`، `Auto` |
| پروسه‌ها | `Proc` |
| sight و visुअल | `Vision`، `Visual` |
| دستیار و تاریخچه | `Assistant`، `History`، `Log`، `Retry` |
| CLI | `AutomationCli` |

## کامپایل

```bash
git clone https://github.com/xpoorib/pooria-automation && cd pooria-automation
make            # کامپایل باینال pooria-automation
make test
```

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-automation) — مرجع کامل ماژول، مدل اعطای مجوز و مستندات workflow
