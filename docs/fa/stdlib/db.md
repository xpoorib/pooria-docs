# دیتابیس

```pooria
use DB.
```

یک دیتابیس کلید-مقدار پایدار با صفحه، هش ایندکس، لاگ پیش‌نوشت (WAL)، تراکنش‌ها و قفل‌گذاری فایل — همه در POORIA پیاده‌سازی شده. یک موتور **آماده‌ساز ذخیره‌سازی** است، نه یک DBMS کامل.

## باز کردن دیتابیس

```pooria
use DB.

let db be DB.open("mydata").
# در صورت فقدان، mydata.pdb، mydata.idx، mydata.wal را می‌سازد
```

`DB.open(path)` یک رکورد `Db` برمی‌گرداند. روی `path + ".lock"` یک `Files.lock` انحصاری با timeout ۲ ثانیه می‌گیرد. باز کردن دوم همان مسیر در یک پروسه، `"DB: already open in this process: ..."` raised می‌کند؛ دیتابیس قفل‌شده، `"DB: database is locked by another process: ..."` raised می‌کند. `DB.close(db)` را flush می‌کند، قفل را رها می‌کند و دیتابیس را می‌بندد.

## عملیات هسته

| تابع | امضا | توضیح |
|-------|-------|--------|
| `DB.open` | `(path as Text) as Db` | باز/ساختن دیتابیس (ساخت یا احیاء) |
| `DB.close` | `(db as Db) as Void` | flush و رها کردن قفل |
| `DB.put` | `(db as Db, key as Text, val as List[Any]) as Bool` | ذخیره یک رکورد؛ `val` یک **لیست بایت** است |
| `DB.get` | `(db as Db, key as Text) as List[Any]` | خواندن یک رکورد — صحت به شکل خروجی زیر |
| `DB.delete` | `(db as Db, key as Text) as Bool` | حذف یک کلید؛ برمی‌گرداند آیا وجود داشت |
| `DB.keys` | `(db as Db) as List[Any]` | همه کلیدها، مرتب‌شده (تنها ایندکس commit‌شده) |
| `DB.begin` | `(db as Db) as Void` | شروع تراکنش |
| `DB.commit` | `(db as Db) as Void` | پایدار کردن تراکنش |
| `DB.rollback` | `(db as Db) as Void` | دور انداختن تراکنش |
| `DB.integrity` | `(db as Db) as List[Any]` | `[ok_pages, bad_pages]` |
| `DB.last_recovery` | `Int` | تصویر صفحاتی که بازریزی آخر `open()` بازتکرار کرد |

### شکل خروجی `DB.get`

`DB.get` **اصلی یک مقدار یا nil** برمی‌گرداند. یک **لیست دو عنصری `List[Any]`** برمی‌گرداند:

| نتیجه | معنا |
|--------|-------|
| `[1, value]` | کلید وجود دارد؛ `value` **لیست بایت** ذخیره‌شده است |
| `[0, []]` | کلید پنهان است |
| `[-1, []]` | رکورد ذخیره‌شده خراب است |

همیشه عنصر وضعیت را قبل از استفاده از مقدار بررسی کنید:

```pooria
let result be DB.get(db, "user:1").
if result[0] == 1 then
  # result[1] لیست بایت ذخیره‌شده است؛ ابتدا آن را narrow کنید
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  print(text).
else
  print("key not found").
end
```

### `DB.put` بایت می‌گیرد

`DB.put(db, key, val)`، `val` را به عنوان یک **لیست بایت `List[Int]`** ذخیره می‌کند، نه `Text`. برای ذخیره متن JSON، ابتدا آن را به بایت رمزگذاری کنید:

```pooria
use JSON.
use Binary.

let record be JSON.stringify({"name": "Alice", "age": 30}).
DB.put(db, "user:1", Binary.str_bytes(record)).
```

برای خواندن دوباره، بایت‌ها را decod کنید:

```pooria
let result be DB.get(db, "user:1").
if result[0] == 1 then
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  let data be JSON.parse(text).
  print(data["name"]).
end
```

## تراکنش‌ها

```pooria
DB.begin(db).
DB.put(db, "user:3", Binary.str_bytes("{\"name\": \"Carol\"}")).
DB.delete(db, "user:2").
DB.commit(db).
```

یا rollback کنید:

```pooria
DB.begin(db).
DB.put(db, "user:3", Binary.str_bytes("{\"name\": \"Carol\"}")).
DB.rollback(db).
# put بالا دور انداخته می‌شود
```

`begin`/`commit`/`rollback` باید درون یک تراکنش فراخوانی شوند؛ فراخوانی خارج از آن، raised می‌کند. `commit` ابتدا WAL را به‌صورت پایدار می‌نویسد، سپس ایندکس را اعمال می‌کند، سپس صفحات را به‌صورت پایدار می‌نویسد (ترتیب redo). `rollback` تصویر صفحات در حافظه را دور می‌اندازد. `put` غیرتراکنش‌ی، صفحات را مستقیم می‌نویسد (بدون مسیر redo WAL).

## رکوردها (فرمتِ v1)

رکوردها به شکل ذخیره می‌شوند: `[version u8=1][klen u16][vlen u16][key][value][crc32]`. تابع‌های دستیار برای کار مستقیم با فرمت رکورد export شده‌اند:

| تابع | توضیح |
|-------|--------|
| `DB.make_record(key, val)` | ساخت لیست بایت رکورد از یک کلید و لیست بایت مقدار |
| `DB.record_ok(r)` | `true` وقتی رکورد well-formed است (version، طول، CRC) |
| `DB.record_value(r)` | بایت‌های مقدار یک رکورد |

`DB.get` روی یک رکورد خراب `[-1, []]` برمی‌گرداند — هرگز مقدار نیم‌تکرار.

## معماری

دیتابیس از یک مدل ذخیره‌سازی **صفحه‌ای** استفاده می‌کند:

- **صفحه‌ها:** بلوک‌های ثابت ۴۰۹۶ بیتی برای ذخیره‌سازی داده
- **هش ایندکس:** هش ایندکس ۶۴ بکیت روی کلیدها
- **WAL (لاگ پیش‌نوشت):** احیاء در برابر خاموش شدن — عملیات قبل از اعمال در لاگ ضبط می‌شوند
- **تراکنش‌ها:** مجموعه‌های اتمی چندعملیتی
- **قفل‌گذاری فایل:** دسترسی انحصاری از طریق قفل‌های مشورتی سطح OS

روی `open`، دیتابیس تصاویر WAL commit‌شده را بازتکرار می‌کند (redo ایده‌آل)، انتهای پوشیده را بریده می‌کند، و لاگ را به خالی check‌پُرد می‌کند. تعداد بازتکرارشده به عنوان `DB.last_recovery` قابل دسترسی است.

## مثال

```pooria
use DB.
use JSON.
use Binary.
use Conversion.

# باز کردن دیتابیس
let db be DB.open("users").

# ذخیره رکوردها (DB.put لیست بایت می‌گیرد)
DB.put(db, "user:1", Binary.str_bytes("{\"name\": \"Alice\", \"age\": 30}")).
DB.put(db, "user:2", Binary.str_bytes("{\"name\": \"Bob\", \"age\": 25}")).

# خواندن دوباره
let result be DB.get(db, "user:1").
if result[0] == 1 then
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  print(JSON.parse(text)["name"]).    # Alice
end

# تراکنش
DB.begin(db).
DB.put(db, "user:3", Binary.str_bytes("{\"name\": \"Carol\"}")).
DB.delete(db, "user:2").
DB.commit(db).

# بررسی وضعیت از طریق DB.get
let r2 be DB.get(db, "user:2").
print(to_text(r2[0])).    # 0 (پنهان)
let r3 be DB.get(db, "user:3").
print(to_text(r3[0])).    # 1 (وجود دارد)

# فهرست کلیدها
for key in DB.keys(db) do
  print(key).
end

DB.close(db).
```

## ترکیب با Web + API

```pooria
use Web.
use API.
use DB.
use JSON.
use Binary.
use Conversion.

let app be Web.app().
let db be DB.open("api-data").

Web.middleware(app, API.errors()).

Web.get(app, "/data/:key", function(req as Request) as Map[Any, Any]
  let key be API.path_param(req, "key").
  let result be DB.get(db, key).
  if result[0] == 0 then
    return API.not_found("Key not found").
  end
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  return API.ok({"key": key, "value": JSON.parse(text)}).
end).

Web.put(app, "/data/:key", function(req as Request) as Map[Any, Any]
  let key be API.path_param(req, "key").
  let body be API.body_json(req).
  DB.put(db, key, Binary.str_bytes(JSON.stringify(body))).
  return API.ok({"stored": key}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

## محدوده‌ها

- اندازه صفحه ۴۰۹۶ بایت؛ کلید/مقدار به اندازه‌ای که در صفحه بنخندد
- هش ایندکس ۶۴ بکیت
- نویسنده تک (نویسنده‌های همزمان رد می‌شوند، هرگز رتبه‌بندی نمی‌شوند)
- عدم تضمین query، ایندکس ثانویه، فشرده‌سازی، رپلیکیشن یا عدالت در انتظار قفل

## در ۰٫۱ نیست

- SQL / زبان query
-cursor / API اسکن
- ایندکس ثانویه
- query‌های بازه
- TTL
- پشتیبان‌ها
- هم‌نویسی چندتکه‌ای
- فشرده‌سازی / vakum
- رپلیکیشن
