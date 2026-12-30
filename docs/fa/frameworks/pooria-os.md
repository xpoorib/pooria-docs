# POORIA OS

**ساختگاه:** [`xpoorib/pooria-os`](https://github.com/xpoorib/pooria-os)

**POORIA OS** یک ابزار‌کدهای توسعه سیستم‌عامل آزمایشی برای زبان برنامه‌نویسی POORIA است: یک kernel i386 freestanding کوچک (بدون سیستم‌عامل میزبان زیرین) که در QEMU boot می‌شود و برنامه‌های POORIA واقعی را اجرا می‌کند.

یک تغییرناپذیر هسته VM بایت‌کد POORIA را روی یک libc freestanding سفارشی (`libk`) و nativeهای مبتنی بر kernel قرار می‌دهد. برنامه‌ها با کامپایل‌ر میزبان `por` stock به بایت‌کد قابل‌حمل `.pbc` کامپایل می‌شوند، در زمان کامپایل در تصویر kernel پخته می‌شوند، در boot توسط تأییدکننده بایت‌کد خود VM تأیید می‌شوند، و به‌عنوان یک تسک kernel اجرا می‌شوند.

## کامپایل و boot

```bash
git clone https://github.com/xpoorib/pooria-os && cd pooria-os
make            # کامپایل build/pooria-os.bin (برنامه hello گنجانده)
make iso        # کامپایل build/pooria-os.iso (GRUB، سیدی bootable)
make test       # boot در QEMU، بررسی خروجی serial + وضعیت خروجی
make test-all   # goldenهای میزبان + همه پنج برنامه دمو در QEMU
make unicorn-test  # boot بدون QEMU (تقلیدکننده CPU Unicorn)
```

مثال کنسول serial (QEMU یا Unicorn):

```
POORIA OS 0.1.0 -- experimental (boot via Multiboot)
[000000 ms][INFO] boot: multiboot magic=0x2badb002 ...
[000000 ms][INFO] pmm: tracked 128 MiB, free 126 MiB
[000000 ms][INFO] vmm: paging on, identity-mapped 128 MiB
[000000 ms][INFO] heap: 32 MiB at ...
===POORIA-PROGRAM-BEGIN===
Hello from POORIA OS!
This POORIA program ran on a freestanding kernel (no host OS).
6 * 7 = 42
===POORIA-PROGRAM-END===
POORIA OS: embedded POORIA program completed successfully
```

## برنامه‌های دمو (`programs/`)

| برنامه | نشان می‌دهد |
| --- | --- |
| `hello.pooria` | ساده‌ترین برنامه که روی kernel اجرا می‌شود |
| `fizzbuzz.pooria` | کنترل جریان و چرخه‌ها روی برهاق |
| `echo.pooria` | I/O کنسول serial |
| `features.pooria` | یک تور از قابلیت‌های kernel موجود |
| `error.pooria` | مدیریت خطا روی VM برهاق |

## نحوه کارکرد

1. با کامپایل‌ر **میزبان `por` stock** یک برنامه POORIA بنویسید → بایت‌کد قابل‌حمل `.pbc`.
2. کامپایل kernel، تصاویر `.pbc` را در تصویر kernel پخته می‌کند.
3. در boot، VM گنجانده‌شده POORIA kernel هر تصویر را با تأییدکننده بایت‌کد خود **تأیید** می‌کند قبل از اجرای آن.
4. برنامه به‌عنوان یک تسک kernel روی kernel freestanding (`libk` سفارشی، بدون سیستم‌عامل میزبان) اجرا می‌شود.

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-os) — معماری kernel، برنامه‌های دمو و جزئیات کامپایل
