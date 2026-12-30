# POORIA Network

**ساختگاه:** [`xpoorib/pooria-network`](https://github.com/xpoorib/pooria-network)

فریم‌ورک شبکه رسمی برای POORIA. یک کتابخانه شبکه C11 استفاده‌پذیر، بدون infrastructure پولی (`libpoorianet.a` / `libpoorianet.so`)، یک CLI مستقل (`poorianet`)، و ماژول‌های `.pooria` stock POORIA با ادغام‌ها برای POORIA Web، POORIA Game، POORIA Mobile، POORIA AI و POORIA Robotics ارائه می‌دهد.

## آنچه بر کتابخانه استاندارد اضافه می‌کند

`pooria-language` stock (`pooria 0.1.0`) سوکت‌های TCP IPv4/IPv6 مسدودکننده (`Net`) و یک کلاینت HTTP مسدودکننده مبتنی بر `curl` (`HTTP`) ارائه می‌دهد، با **بدون** UDP، بدون TLS، بدون WebSocket، بدون غيرهمزمان، بدون pool اتصال. POORIA Network این خلأها را **بدون تغییر `pooria-language` یا تقلید کلمات کلیدی غيرهمزمان** پر می‌کند. runtimeهای بوم‌مل (`pooria-game`، `pooria-mobile`، `pooria-robotics`) مستقیم `libpoorianet.a` را link می‌کنند، در حالی که برنامه‌های `por 0.1.0` stock از ماژول‌های `lib/*.pooria` امروز استفاده می‌کنند.

## قابلیت‌ها

| سامانه زیر | header / ماژول | وضعیت |
|---|---|---|
| سوکت‌های TCP & UDP (IPv4، IPv6، دوگانه، multicast، broadcast) | `pn_socket.h` | پیاده‌سازی و تست شده |
| تجزیه DNS و جستجوی معکوس | `pn_socket.h` | پیاده‌سازی و تست شده |
| کلاینت و سرور HTTP/1.1 (routing، پارامتر، query، middleware، chunked، keep-alive) | `pn_http.h`, `lib/NetHTTP.pooria` | پیاده‌سازی و تست شده |
| HTTPS و TLS 1.2/1.3 (OpenSSL 3.x، تأیید سرت + hostname ON) | `pn_tls.h` | پیاده‌سازی و تست شده |
| WebSocket و WSS (کلاینت/سرور RFC 6455) | `pn_ws.h` | پیاده‌سازی و تست شده |
| چرخه رویداد غيرهمزمان (`poll()`، تایمرها، wake pipe، تسک‌های فراخطی) | `pn_loop.h` | پیاده‌سازی و تست شده |
| pool اتصال (بر اساس منشاء، TTL بی‌کار، بررسی سلامت، اخراج) | `pn_pool.h` | پیاده‌سازی و تست شده |
| timeout، token cancellation، backoff نمایی با jitter CSPRNG | `pn_time.h`, `lib/NetCore.pooria` | پیاده‌سازی و تست شده |
| جریان‌های بایت under pressure و Server-Sent Events (SSE) | `pn_stream.h`, `lib/NetHTTP.pooria` | پیاده‌سازی و تست شده |
| انتقال فایل chunked (SHA-256، ادامه، rename اتمی، محافظت traversal) | `pn_filetransfer.h` | پیاده‌سازی و تست شده |
| codec JSON سخت‌گیر و باینری big-endian با framing PNET/CRC-32 | `pn_json.h`, `pn_binary.h`, `lib/NetCore.pooria` | پیاده‌سازی و تست شده |
| JSON-RPC 2.0 و RPC framing PNET | `pn_rpc.h`, `lib/NetRPC.pooria` | پیاده‌سازی و تست شده |
| کشف سرویس multicast/broadcast UDP LAN (`pooria-disc-v1`) | `pn_discovery.h`, `lib/NetDiscovery.pooria` | پیاده‌سازی و تست شده |
| پیام‌گذاری framing کلاینت-سرور و سرور broadcast | `pn_server.h` | پیاده‌سازی و تست شده |
| اجزا چندنفره (اتاق‌ها، seq/ack، RTT/jitter، tick ثابت) | `pn_multiplayer.h`, `lib/NetGame.pooria` | پیاده‌سازی و تست شده |
| محدودیت نرخ (token bucket، پنجره رایجی) و محافظت منابع | `pn_ratelimit.h` | پیاده‌سازی و تست شده |
| دیگ‌نوشت شبکه (probe DNS/TCP/TLS، latency p50/p95/p99/jitter) | `pn_diag.h` | پیاده‌سازی و تست شده |

## ماژول‌های POORIA

| ماژول | هدف |
| --- | --- |
| `NetCore` | انواع هسته: timeout، cancellation، codec JSON/بایت‌ی |
| `NetHTTP` | کلاینت و سرور HTTP/1.1، chunked، keep-alive، SSE |
| `NetRPC` | JSON-RPC 2.0 و RPC framing PNET |
| `NetDiscovery` | کشف سرویس LAN (`pooria-disc-v1`) |
| `NetGame` | اجزا چندنفره |
| `NetWeb` | ادغام با POORIA Web |
| `NetMobile` | ادغام با POORIA Mobile |
| `NetRobotics` | ادغام با POORIA Robotics |
| `NetAI` | ادغام با POORIA AI |

## پیش‌فرض‌های امنیتی

- **بدون رمزنگاری سفارشی.** TLS 1.2/1.3، SHA-1 (تنها دست‌نویس RFC 6455)، SHA-256 و CSPRNG تنها از OpenSSL 3.x می‌آیند. CRC-32 IEEE تنها برای integrity framing غیررمزنگاری استفاده می‌شود.
- **تأیید گواهی ON پیش‌فرض.** SNI، validation زنجیر X.509، و تطابق hostname/IP SAN روی هر اتصال کلاینت TLS فعال است. `insecure_skip_verify` تنها اختياری صریح است.
- **حداقل TLS 1.2**، مجموعه‌های cipher AEAD قوی، تجدید معامله قدیمی غیرفعال.
- **validation و محدوده‌های صریح ورودی** — فهرست مجاز scheme URL، ردع نویسه‌های کنترلی CR/LF، محدوده header/body/frame/عمق JSON/اندازه فایل، UTF-8 سخت‌گیر، ردع traversal مسیر، فایل موقت + rename اتمی هنگام دریافت فایل.

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-network) — header کامل، CLI و مرجع ماژول
