# Net

```pooria
use Net.
```

سوکت‌های TCP، دستگیره‌های TCP، و خواندن/نوشتن به‌صورت غیرهمزمان. در ۰٫۱ **UDP، WebSocket، و TLS وجود ندارد** — سوکت‌های TCP plain فقط.

## دستگیره‌ها

- یک دستگیره به عنوان `Int` غیرشفاف است
- هر فراخوانی، دستگیره را بررسی می‌کند و در صورت فقدان/پایان، خطای `"net"` raised می‌کند
- عمق stack رؤية محلی به **۳۲** محدود شده است

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Net.listen` | `(host as Text, port as Int) as Int` | افتتاح یک سوکت TCP |
| `Net.accept` | `(h as Int) as Int` | قبول یک درخواست |
| `Net.connect` | `(host as Text, port as Int, timeout_ms as Int) as Int` | اتصال به سرور |
| `Net.close` | `(h as Int) as Void` | بستن دستگیره |
| `Net.write` | `(h as Int, bytes as List[Int]) as Int` | نوشتن داده، برمی‌گرداند بایت نوشته‌شده |
| `Net.send_all` | `(h as Int, bytes as List[Int], deadline_ms as Int) as Int` | نوشتن **همین** بایت‌ها تا کامل شدن |
| `Net.recv` | `(h as Int, max_bytes as Int) as List[Int]` | خواندن تا `max_bytes` بایت |
| `Net.peer` | `(h as Int) as Text` | آدرس peer مرزکت |

## محدوده‌ها

- حداکثر **۳۲** اتصال منتشر در هر دستگیره
- حداکثر **۶۴** دستگیره در هر پروسه
- هر `accept`، **۴ ثانیه** timeout دارد (cin < LAN، NAT ازها رد می‌شود)
- عمق stack مرزکت: **۳۲**

## رفتار خطای

هر شکست، یک `Error` قابل‌گرفتن raised می‌کند:
- اتصال منقضی — خطای `"net"` با message `"connect timed out"`
- رقابت concurrency — fault قابل‌گرفتن (به یک دستگیره که پیش‌تر بسته شده یا از این پروسه نیست)
- نقض محدوده — `fault`

## مثالها

### سرور TCP ساده

```pooria
use Net.
use Binary.

let listener be Net.listen("127.0.0.1", 8080).
print("Waiting on port 8080...").

let conn be Net.accept(listener).
let msg be Net.recv(conn, 1024).
print("Received: " + Binary.bytes_str(msg)).

Net.write(conn, Binary.str_bytes("Hello from POORIA!")).
Net.close(conn).
Net.close(listener).
```

### کلاینت TCP

```pooria
use Net.
use Binary.

let conn be Net.connect("127.0.0.1", 8080, 5000).
Net.write(conn, Binary.str_bytes("ping")).
let reply be Net.recv(conn, 1024).
print("Reply: " + Binary.bytes_str(reply)).
Net.close(conn).
```

### اتصال با timeout

```pooria
use Net.

attempt
  let conn be Net.connect("example.com", 443, 2000).
  # TCP plain — TLS در ۰٫۱ وجود ندارد
  Net.close(conn).
rescue e as Error
  print("Connect failed: " + e.message).
end
```

::: warning
POORIA ۰٫۱ **TLS ندارد**. سوکت‌ها plain TCP هستند — برای انتقال امن، از TLS مرزسوکت مبتنی بر C++ به عنوان حلقه بسته‌گذار استفاده کنید (به [pooria-network](/fa/frameworks/pooria-network) مراجعه کنید).
:::
