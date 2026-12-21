# مدیریت خطا

## بالا انداختن خطا

```pooria
raise "خطایی رخ داد".
```

## گرفتن خطا

```pooria
attempt
  let x be 1 / 0.
rescue e as Error
  print(e.message).     # "division by zero"
  print(e.kind).        # "fault"
end
```

## انواع خطا

| نوع | منبع |
|------|------|
| `"error"` | `raise` کاربر |
| `"fault"` | خطاهای ران‌تایم |
| `"io"` | خطاهای فایل‌سیستم |
| `"json"` | خطاهای JSON |
| `"net"` | خطاهای شبکه |
| `"http"` | خطاهای HTTP |

## مثال

```pooria
use JSON.

attempt
  let data be JSON.parse("{bad").
rescue e as Error
  print("خطای JSON: " + e.message).
end
```
