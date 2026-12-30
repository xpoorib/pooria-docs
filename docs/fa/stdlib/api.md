# API

```pooria
use API.
```

پاکت‌های REST JSON و دستیارهای validation که روی فرافریم‌ورک [Web](/fa/stdlib/web) ساخته شده‌اند.

## پاکت‌ها

### موفقیت

```json
{ "ok": true, "data": ... }
```

### خطا

```json
{ "ok": false, "error": { "code": "...", "message": "..." } }
```

## دستیارهای پاسخ

| تابع | وضعیت | توضیح |
|-------|--------|--------|
| `API.ok(data)` | 200 | پاکت موفقیت |
| `API.created(data)` | 201 | پاکت ایجاد |
| `API.no_content()` | 204 | بدوندستیاره |

## دستیارهای خطا

| تابع | وضعیت | کد |
|-------|--------|------|
| `API.bad_request(msg)` | 400 | `"bad_request"` |
| `API.unauthorized(msg)` | 401 | `"unauthorized"` |
| `API.forbidden(msg)` | 403 | `"forbidden"` |
| `API.not_found(msg)` | 404 | `"not_found"` |
| `API.conflict(msg)` | 409 | `"conflict"` |
| `API.server_error(msg)` | 500 | `"server_error"` |
| `API.fail(status, code, msg)` | سفارشی | خطا سفارشی |

## تجزیه درخواست

| تابع | توضیح |
|-------|--------|
| `API.body_json(req)` | تجزیه body به عنوان JSON (`""` → `{}`؛ JSON اشتباه fault با نوع `"json"`) |
| `API.body_object(req)` | body به عنوان Map (غیراشیاء `"API: ..."` raised می‌کند) |
| `API.body_array(req)` | body به عنوان List (غیرآرایه `"API: ..."` raised می‌کند) |
| `API.path_param(req, name)` | گرفتن پارامتر مسیر (نداشتن `"API: ..."` raised می‌کند) |
| `API.query_int(req, name, fallback)` | تجزیه query int (نداشتن/معتبر نبودن → fallback) |

## validation

| تابع | توضیح |
|-------|--------|
| `API.missing_fields(obj, fields)` | فهرست نام‌های فیلد پنهان یا null؛ هرگز raised نمی‌کند |
| `API.require(cond, message)` | `"API: ..."` raised می‌کند مگر اینکه `cond` true باشد |

## پادکست‌ر خطا

```pooria
Web.middleware(app, API.errors()).
```

**اول** در among پادکست‌رها ثبت کنید. تبدیل می‌کند:
- fault تجزیه JSON (نوع `"json"`) → پاکت‌های 400
- validation fault با پیشوند `"API: "` → پاکت‌های 400
- همه faultهای دیگر → بازپس‌داده می‌شوند، از طریق Web به 500 تبدیل می‌شوند

## مثال: API CRUD

```pooria
use Web.
use API.
use JSON.

let app be Web.app().

# پادکست‌ر مدیریت خطا (اول ثبت کنید!)
Web.middleware(app, API.errors()).

let store as Map[Text, Any] be {}.

# لیست همه آیتم‌ها
Web.get(app, "/items", function(req as Map) as Map
  return API.ok(store).
end).

# ایجاد آیتم
Web.post(app, "/items", function(req as Map) as Map
  let body be API.body_object(req).
  let missing be API.missing_fields(body, ["name"]).
  if len(missing) > 0 then
    return API.bad_request("Missing fields: " + JSON.stringify(missing)).
  end
  let id be to_text(len(store) + 1).
  set store[id] to body.
  return API.created({"id": id, "data": body}).
end).

# گرفتن آیتم با ID
Web.get(app, "/items/:id", function(req as Map) as Map
  let id be API.path_param(req, "id").
  if not Collections.has(store, id) then
    return API.not_found("Item not found").
  end
  return API.ok(store[id]).
end).

Web.serve(app, "127.0.0.1", 8080).
```

## در ۰٫۱ نیست

- الگوریتم‌های احراز هویت/دسترسی
- دستیارهای pagination
- مذاکره محتوای
- تولید OpenAPI
