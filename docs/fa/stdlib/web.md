# Web

```pooria
use Web.
```

یک فرافریم‌ورک سرور HTTP/1.1 که روی سوکت‌های `Net` ساخته شده است. یک سرویس‌وب کامل با routing، middleware و ارائه فایل استاتیک بسازید — بدون نیاز به سرور خارجی.

## تنظیم برنامه

```pooria
use Web.

let app be Web.app().
Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.text("Hello, POORIA!").
end).
Web.serve(app, "127.0.0.1", 8080).
```

## رکورد درخواست

 handlerها یک `Map[Any, Any]` با این فیلدها می‌گیرند:

| فیلد | تایپ | توضیح |
|-------|------|--------|
| `method` | `Text` | روش HTTP |
| `path` | `Text` | مسیر decod-شده درصد (همیشه با `/` شروع می‌شود) |
| `query` | `Map[Text, Text]` | پارامترهای query decod-شده |
| `params` | `Map[Text, Text]` | پارامترهای مسیر (بخش‌های `:name`) |
| `headers` | `Map[Text, Text]` | نام‌های header کوچک‌سازی‌شده |
| `body` | `Text` | body محدود به Content-Length |

## routing

```pooria
Web.get(app, "/users", handler).
Web.post(app, "/users", handler).
Web.put(app, "/users/:id", handler).
Web.patch(app, "/users/:id", handler).
Web.del(app, "/users/:id", handler).
```

- بخش‌های `:name` به `req.params` ضبط می‌شوند
- صفر در انتهای مسیر نادیده گرفته می‌شود
- مسیرها بر اساس ترتیب ثبت تطبیق می‌دهند
- روش اشتباه روی مسیر تطبیق‌شونده → **۴۰۵** با header `Allow`
- عدم تطبیق → به mounts استاتیک می‌رود، سپس **۴۰۴**

## دستیارهای پاسخ

| تابع | توضیح |
|-------|--------|
| `Web.text(body)` | 200 `text/plain` |
| `Web.html(body)` | 200 `text/html` |
| `Web.json(status, value)` | `application/json` با وضعیت درخواستی |
| `Web.redirect(location)` | 302 redirect |
| `Web.not_found()` | 404 |
| `Web.bad_request(msg)` | 400 |
| `Web.internal_error(msg)` | 500 |
| `Web.add_header(resp, name, value)` | اضافه کردن header به پاسخ |
| `Web.cors(origin)` | پادکست‌ر CORS |

::: warning `Web.json` وضعیت می‌گیرد
`Web.json(status, value)` **دو** آرگومان می‌گیرد — یک کد وضعیت و مقدار
برای سریال‌سازی. شکل رایج `Web.json(value)` که در بسیاری از نمونه‌ها نمایش داده شده
**مشتق** است؛ همیشه وضعیت را صریح بفرستید (مثلاً `Web.json(200, value)`).
:::

handlerها **باید** یک مپ پاسخ برگردانند: `{"status": Int, "headers": Map[Any, Any], "body": Text}`. هر چیز دیگر، 500 می‌شود.

## middleware

```pooria
Web.middleware(app, function(req as Request, next as Func) as Map[Any, Any]
  print(req.method + " " + req.path).
  let resp be next(req).
  return resp.
end).
```

middleware بر اساس ترتیب ثبت در اطراف handler تطبیق‌شونده اجرا می‌شود. `next(req)` ادامه زنجیره است.

### CORS

```pooria
Web.middleware(app, Web.cors("*")).
```

پیش‌بردارهای `OPTIONS` (204) را پاسخ می‌دهد و headers CORS را به درخواست‌های دیگر اضافه می‌کند.

## فایل‌های استاتیک

```pooria
Web.mount_static(app, "/static", "./public").
```

## API برنامه

| تابع | توضیح |
|-------|--------|
| `Web.app()` | ایجاد یک برنامه جدید |
| `Web.serve(app, host, port)` | شروع سرور (مسدود می‌کند) |
| `Web.match_route(app, path, method)` | تطبیق مسیر (برای تست) |
| `Web.parse_request(text)` | تجزیه درخواست HTTP raw |
| `Web.parse_query(text)` | تجزیه رشته query |
| `Web.percent_decode(text)` | decod کردن URL |
| `Web.format_response(resp)` | چیدمان پاسخ به متن HTTP |

## محدوده‌ها

| محدوده | پیش‌فرض | قابل تنظیم |
|--------|---------|-------------|
| بلوک header | ۱۶ KiB | `app["config"]` |
| body | ۱ MiB | `app["config"]` |
| درخواست‌های همزمان | ۱ | قابل تنظیم نیست |

- `Transfer-Encoding: chunked` رد می‌شود
- بدون keep-alive (هر پاسخ `Connection: close` می‌فرستد)
- در ۰٫۱ TLS وجود ندارد — در یک فروشنده معکوس پایان دهید

## مثال کامل

```pooria
use Web.
use JSON.

let app be Web.app().

# پادکست‌ر لاگ
Web.middleware(app, function(req as Request, next as Func) as Map[Any, Any]
  print(req.method + " " + req.path).
  return next(req).
end).

# CORS
Web.middleware(app, Web.cors("*")).

# مسیرها
Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.json(200, {"message": "Welcome to POORIA"}).
end).

Web.get(app, "/users/:id", function(req as Request) as Map[Any, Any]
  let id be req.params["id"].
  return Web.json(200, {"id": id, "name": "User " + id}).
end).

Web.post(app, "/users", function(req as Request) as Map[Any, Any]
  let data be JSON.parse(req.body).
  return Web.json(201, {"created": true, "data": data}).
end).

# فایل‌های استاتیک
Web.mount_static(app, "/static", "./public").

print("Starting server...").
Web.serve(app, "127.0.0.1", 8080).
```

## در ۰٫۱ نیست

- WebSockets
- HTTP/2
- bodies درخواستی جریانی
- keep-alive
- پادکست‌رهای سشن/کیک سرور
- پलेट‌िंग
