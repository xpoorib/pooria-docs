# آموزش API CRUD JSON

ساخت یک API REST کامل با استفاده از ماژول‌های Web، API و DB — یک سرویس‌وب کامل که تنها در POORIA اجرا می‌شود.

## پروژه

یک API مدیریت تسک ساده با:
- ساخت تسک‌ها (POST)
- فهرست تسک‌ها (GET)
- گرفتن تسک با ID (GET)
- بروزرسانی تسک (PUT)
- حذف تسک (DELETE)

## کد کامل

```pooria
use Web.
use API.
use DB.
use JSON.
use Collections.
use Binary.
use Time.
use Conversion.

# باز کردن دیتابیس
let db be DB.open("tasks").

# ساخت app
let app be Web.app().

# middleware دستیابی خطای (ابتدا ثبت کنید!)
Web.middleware(app, API.errors()).

# CORS
Web.middleware(app, Web.cors("*")).

# فهرست همه تسک‌ها
Web.get(app, "/tasks", function(req as Request) as Map[Any, Any]
  let keys be DB.keys(db).
  let tasks be [].
  for key in keys do
    let key_text be Conversion.expect_text(key).
    let result be DB.get(db, key_text).
    if result[0] == 1 then
      let bytes be Conversion.expect_list(result[1]).
      let text be Binary.bytes_str(bytes).
      Collections.push(tasks, {"id": key_text, "data": JSON.parse(text)}).
    end
  end
  return API.ok(tasks).
end).

# گرفتن تسک با ID
Web.get(app, "/tasks/:id", function(req as Request) as Map[Any, Any]
  let id be API.path_param(req, "id").
  let result be DB.get(db, id).
  if result[0] == 0 then
    return API.not_found("Task not found").
  end
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  return API.ok({"id": id, "data": JSON.parse(text)}).
end).

# ساخت تسک
Web.post(app, "/tasks", function(req as Request) as Map[Any, Any]
  let body be API.body_object(req).
  let missing be API.missing_fields(body, ["title"]).
  if len(missing) > 0 then
    return API.bad_request("Missing fields: " + JSON.stringify(missing)).
  end
  let id be to_text(Time.now()).
  DB.put(db, id, Binary.str_bytes(JSON.stringify(body))).
  return API.created({"id": id, "data": body}).
end).

# بروزرسانی تسک
Web.put(app, "/tasks/:id", function(req as Request) as Map[Any, Any]
  let id be API.path_param(req, "id").
  let result be DB.get(db, id).
  if result[0] == 0 then
    return API.not_found("Task not found").
  end
  let body be API.body_object(req).
  DB.put(db, id, Binary.str_bytes(JSON.stringify(body))).
  return API.ok({"id": id, "data": body}).
end).

# حذف تسک
Web.del(app, "/tasks/:id", function(req as Request) as Map[Any, Any]
  let id be API.path_param(req, "id").
  if DB.delete(db, id) then
    return API.no_content().
  else
    return API.not_found("Task not found").
  end
end).

print("Task API running on http://127.0.0.1:8080").
Web.serve(app, "127.0.0.1", 8080).
```

## توضیح

### تنظیم دیتابیس

```pooria
let db be DB.open("tasks").
```

فایل‌های `tasks.pdb`، `tasks.idx` و `tasks.wal` را برای ذخیره‌سازی پایدار می‌سازد.

### قرارداد DB

`DB` یک ذخیره‌سازی کلید-مقدار روی **لیست‌های بایت** است، نه متن. دو قانون در اینجا مهم است:

- `DB.put(db, key, val)`، `val` را به عنوان یک `List[Int]` از بایت‌ها ذخیره می‌کند. برای ذخیره متن JSON، آن را رمزگذاری کنید: `Binary.str_bytes(JSON.stringify(body))`.
- `DB.get(db, key)` یک لیست دو عنصری `List[Any]` برمی‌گرداند: `[1, value]` وقتی وجود دارد، `[0, []]` وقتی پنهان است، `[-1, []]` وقتی خراب است. قبل از استفاده از `result[1]`، `result[0]` را بررسی کنید، مقدار را با `Conversion.expect_list` narrow کنید، سپس با `Binary.bytes_str` decod کنید.

```pooria
let result be DB.get(db, id).
if result[0] == 0 then
  return API.not_found("Task not found").
end
let bytes be Conversion.expect_list(result[1]).
let text be Binary.bytes_str(bytes).
```

### پادکست‌ر خطا

```pooria
Web.middleware(app, API.errors()).
```

خطاهای تجزیه JSON و validation fault را دستگیر می‌کند و به پاکت‌های 400 تبدیل می‌کند.

### validation

```pooria
let body be API.body_object(req).
let missing be API.missing_fields(body, ["title"]).
if len(missing) > 0 then
  return API.bad_request("Missing fields: " + JSON.stringify(missing)).
end
```

`API.body_object` body را تجزیه می‌کند و تضمین می‌کند که یک Map[Any, Any] است. `API.missing_fields` فیلدهای الزامی را بررسی می‌کند.

### پاکت‌های پاسخ

همه پاسخ‌ها از شکل پاکت API استفاده می‌کنند:

**موفقیت:**
```json
{ "ok": true, "data": { ... } }
```

**خطا:**
```json
{ "ok": false, "error": { "code": "not_found", "message": "Task not found" } }
```

## آزمایش با curl

```bash
# ساخت یک تسک
curl -X POST http://127.0.0.1:8080/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn POORIA", "done": false}'

# فهرست همه تسک‌ها
curl http://127.0.0.1:8080/tasks

# گرفتن یک تسک خاص
curl http://127.0.0.1:8080/tasks/1234567890

# بروزرسانی یک تسک
curl -X PUT http://127.0.0.1:8080/tasks/1234567890 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn POORIA", "done": true}'

# حذف یک تسک
curl -X DELETE http://127.0.0.1:8080/tasks/1234567890
```

## نکات کلیدی

| مفهوم | ماژول |
|--------|--------|
| routing HTTP | `Web` |
| پاکت‌های JSON | `API` |
| ذخیره‌سازی پایدار | `DB` (مقایمت لیست‌های بایت) |
| تجزیه/سریال‌سازی JSON | `JSON` |
| رمزگذاری بایت | `Binary.str_bytes` / `Binary.bytes_str` |
| validation | `API.missing_fields`, `API.require` |
| مدیریت خطا | پادکست‌ر `API.errors()` |
| پارامتر مسیر | `API.path_param(req, name)` |
| تجزیه body | `API.body_object(req)` |

## معماری

```
┌──────────┐    ┌──────────┐    ┌──────────┐
│  Client   │───►│   Web    │───►│   API    │
│ (curl)    │    │ (routes) │    │(envelopes)│
└──────────┘    └──────────┘    └──────────┘
                     │                │
                     ▼                ▼
                ┌──────────┐    ┌──────────┐
                │   JSON   │    │    DB    │
                │(parse/   │    │(persist) │
                │ stringify)│    └──────────┘
                └──────────┘
```

## گام‌های بعدی

- مرجعهای [ Web ](/fa/stdlib/web)، [ API ](/fa/stdlib/api) و [ DB ](/fa/stdlib/db) را بررسی کنید
- [ مدیریت خطا ](/fa/reference/errors) را با تفصیل یاد بگیرید
- برای اشتراک API خود، مستندات [ پادکست‌منجر ](/fa/tools/package-manager) را بخوانید
