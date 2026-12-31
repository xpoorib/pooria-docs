# آموزش سرور وب

ساخت یک سرور HTTP با routing، middleware و ارائه فایل استاتیک با استفاده از ماژول `Web`.

## سرور اولیه

```pooria
use Web.

let app be Web.app().

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>Hello from POORIA!</h1>").
end).

print("Starting server on http://127.0.0.1:8080").
Web.serve(app, "127.0.0.1", 8080).
```

اجرای آن:

```bash
por run server.pooria
```

در مرورگر خود، `http://127.0.0.1:8080` را باز کنید.

## اضافه کردن مسیرها

```pooria
use Web.
use JSON.

let app be Web.app().

# صفحه اصلی
Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>POORIA Web Server</h1>").
end).

# مسیر JSON
Web.get(app, "/api/status", function(req as Request) as Map[Any, Any]
  return Web.json(200, {"status": "ok", "version": "0.1.0"}).
end).

# پارامترهای مسیر
Web.get(app, "/users/:id", function(req as Request) as Map[Any, Any]
  let id be req.params["id"].
  return Web.json(200, {"id": id, "name": "User " + id}).
end).

# handler POST
Web.post(app, "/users", function(req as Request) as Map[Any, Any]
  let data be JSON.parse(req.body).
  return Web.json(201, {"created": true, "data": data}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

::: tip `Web.json` کد وضعیت می‌گیرد
آرگومان دوم `Web.json` کد وضعیت HTTP است. همیشه آن را صریح بفرستید —
`Web.json(200, value)`، `Web.json(201, value)`، و به همین شکل.
:::

## اضافه کردن middleware

```pooria
use Web.
use Time.

let app be Web.app().

# پادکست‌ر لاگ
Web.middleware(app, function(req as Request, next as Func) as Map[Any, Any]
  let start be Time.clock().
  let resp be next(req).
  let elapsed be Time.elapsed(start).
  print(req.method + " " + req.path + " - " + to_text(elapsed) + "s").
  return resp.
end).

# پادکست‌ر CORS
Web.middleware(app, Web.cors("*")).

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.text("Hello!").
end).

Web.serve(app, "127.0.0.1", 8080).
```

## ارائه فایل استاتیک

```pooria
use Web.

let app be Web.app().

# ارائه فایل‌ها از ./public در /static
Web.mount_static(app, "/static", "./public").

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>Home</h1><img src='/static/logo.png'>").
end).

Web.serve(app, "127.0.0.1", 8080).
```

## پارامترهای query

```pooria
use Web.

let app be Web.app().

Web.get(app, "/search", function(req as Request) as Map[Any, Any]
  let q be req.query["q"].
  if q == nil then
    return Web.bad_request("Missing 'q' parameter").
  end
  return Web.json(200, {"query": q, "results": []}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

آزمایش: `http://127.0.0.1:8080/search?q=pooria`

## مرجع دستیارهای پاسخ

| دستیار | برمی‌گرداند |
|---------|--------|
| `Web.text(body)` | 200 `text/plain` |
| `Web.html(body)` | 200 `text/html` |
| `Web.json(status, value)` | `application/json` با وضعیت درخواستی |
| `Web.redirect(location)` | 302 redirect |
| `Web.not_found()` | 404 |
| `Web.bad_request(msg)` | 400 |
| `Web.internal_error(msg)` | 500 |

handlerها **باید** یک مپ پاسخ برگردانند (`{"status": Int, "headers": Map[Any, Any], "body": Text}`).
هر چیز دیگر، 500 می‌شود.

## نکات کلیدی

| مفهوم | سینتکس POORIA |
|--------|----------------|
| ساخت app | `Web.app()` |
| اضافه کردن مسیر | `Web.get(app, path, handler)` |
| پارامتر مسیر | `:name` در مسیر، `req.params["name"]` |
| پارامتر query | `req.query["key"]` |
| middleware | `Web.middleware(app, fn)` |
| پاسخ‌ها | `Web.text` / `Web.html` / `Web.json(status, value)` / `Web.redirect` |
| شروع سرور | `Web.serve(app, host, port)` |
| فایل استاتیک | `Web.mount_static(app, prefix, dir)` |

## گام‌های بعدی

- یک [API CRUD JSON](/fa/tutorials/api-crud) کامل بسازید
- مرجع ماژول [ Web ](/fa/stdlib/web) را بررسی کنید
- برای پاکت‌های REST، [ لایه API ](/fa/stdlib/api) را یاد بگیرید
