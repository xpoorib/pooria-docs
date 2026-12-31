# HTTP

```pooria
use HTTP.
```

کلاینت HTTP/1.1 با پشتیبانی GET، POST، PUT، DELETE.

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `HTTP.http_request` | `(method, url, headers, body, timeout_ms) as Map[Any, Any]` | درخواست کامل |
| `HTTP.get` | `(url as Text) as Map[Any, Any]` | درخواست GET |
| `HTTP.post` | `(url as Text, body as Text) as Map[Any, Any]` | درخواست POST |
| `HTTP.put` | `(url as Text, body as Text) as Map[Any, Any]` | درخواست PUT |
| `HTTP.delete` | `(url as Text) as Map[Any, Any]` | درخواست DELETE |

## مپ پاسخ

هر پاسخ یک `Map[Any, Any]` با این کلیدها است:

| کلید | تایپ | توضیح |
|-------|------|--------|
| `"status"` | `Int` | کد وضعیت HTTP |
| `"body"` | `Text` | body پاسخ |
| `"headers"` | `Map[Text, Text]` | headers پاسخ (نام‌ها کوچک‌سازی‌شده) |

## scheme‌های پشتیبانی‌شده

| scheme | رفتار |
|--------|--------|
| `http://` | HTTP از طریق `curl` سیستم |
| `https://` | HTTPS از طریق `curl` سیستم |
| `file://` یا مسیر plain | خواندن فایل مستقیم، وضعیت 200 |
| هر چیز دیگر | fault با نوع `http` raised می‌کند |

## رفتار

- redirectها دنبال می‌شوند.
- پاسخ‌های HTTP 4xx/5xx به‌صورت عادی برمی‌گردند (بررسی `status`).
- شکست‌های انتقال، نوع `http` raised می‌کنند.
- `timeout_ms` بر کل درخواست اعمال می‌شود؛ `0` پیش‌فرض را انتخاب می‌کند (۳۰ ثانیه).
- body پاسخ به **۶۴ MiB** محدود است.
- `http(s)` نیازمند `curl` در `PATH` است؛ دستور به عنوان یک vector arg و هرگز از طریق یک shell ساخته می‌شود.

## مثالها

### GET ساده

```pooria
use HTTP.
use JSON.
use Conversion.

let resp be HTTP.get("https://api.example.com/data").
let status be Conversion.expect_int(resp["status"]).
let body be Conversion.expect_text(resp["body"]).

print("Status: " + to_text(status)).
if status == 200 then
  let data be JSON.parse(body).
  print(data).
end
```

### POST با body JSON

```pooria
use HTTP.
use JSON.

let payload be JSON.stringify({"name": "Alice", "age": 30}).
let headers as Map[Any, Any] be {"content-type": "application/json"}.
let resp be HTTP.http_request("POST", "https://api.example.com/users", headers, payload, 10000).

print("Status: " + to_text(resp["status"])).
print(resp["body"]).
```

### خواندن فایل‌های محلی

```pooria
use HTTP.

# scheme file://
let resp be HTTP.get("file:///path/to/data.json").
print(resp["body"]).

# یا مسیر plain
let resp2 be HTTP.get("./config.json").
print(resp2["body"]).
```
