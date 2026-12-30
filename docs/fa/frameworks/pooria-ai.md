# POORIA AI

**ساختگاه:** [`xpoorib/pooria-ai`](https://github.com/xpoorib/pooria-ai)

POORIA AI یک کتابخانه ادغام AI کوچک، کاربردی است که در POORIA نوشته شده. از ماژول‌های استاندارد POORIA واقعی `HTTP`، `JSON`، `Files`، `Collections`، `Strings` و `Time` استفاده می‌کند؛ **بدون نتیجه مدل جعل‌شده، بدون خدمات پولی الزامی و بدون وابستگی موتور استنتاج بوم‌مل**.

> **وضعیت:** اولیه، پیش از ۱٫۰. چت، embedding، تجزیه JSON ساختاریافته، پیشنهاد tool-call، دSittenگی متن محلی، همگرایی cosine و یک دستیار بازیابی پیاده‌سازی شده‌اند. streaming، cancellation و link مستقیم llama.cpp/ONNX Runtime **پیاده‌سازی نشده‌اند**.

## کامپایل و تست

این ساختگاه منبع کتابخانه POORIA را دربر دارد؛ کامپایل‌ر/runtime در [`xpoorib/pooria-language`](https://github.com/xpoorib/pooria-language) قرار دارد. آن ابزار chain را کامپایل کنید، سپس اجرا کنید:

```bash
git clone https://github.com/xpoorib/pooria-ai && cd pooria-ai
make -C /path/to/pooria-language
make check POR=/path/to/pooria-language/por
make test POR=/path/to/pooria-language/por
```

`make test` یک برنامه POORIA را بر اساس یک دهنده HTTP فرضی محلی، صریح در `tests/provider_contract.py` اجرا می‌کند. **با یک فروشنده AI تماس نمی‌گیرد** و خروجی fixture را به‌عنوان استنتاج ارائه نمی‌دهد.

## شروع سریع

وارد کردن از یک checkout (مسیر مثال نسبت به `examples/` است):

```pooria
use "../src/AI.pooria".
use Files.
use Conversion.

let client be AI.configure("openai", Files.env_or("POORIA_AI_MODEL", "gpt-4o-mini")).
if not Conversion.expect_bool(client["ok"]) then
  print("Provider configuration failed: " + Conversion.expect_text(client["message"])).
else
  let history as List[Any] be [
    AI.message("system", "You are a concise assistant."),
    AI.message("user", "Explain POORIA in one sentence.")
  ].
  let answer be AI.chat(client, history).
  if Conversion.expect_bool(answer["ok"]) then
    print(answer["content"]).
  else
    print("AI request failed (" + Conversion.expect_text(answer["category"]) + ")").
  end
end
```

## قابلیت‌ها

| قابلیت | وضعیت |
| --- | --- |
| چت (completions) | ✅ پیاده‌سازی شده |
| embedding | ✅ پیاده‌سازی شده |
| تجزیه JSON ساختاریافته | ✅ پیاده‌سازی شده |
| پیشنهاد tool-call | ✅ پیاده‌سازی شده |
| دSittenگی متن محلی | ✅ پیاده‌سازی شده |
| همگرایی cosine | ✅ پیاده‌سازی شده |
| دستیار بازیابی (`AI.retrieve()`) | ✅ پیاده‌سازی شده |
| streaming | ❌ پیاده‌سازی نشده |
| cancellation | ❌ پیاده‌سازی نشده |
| link مستقیم llama.cpp / ONNX Runtime | ❌ پیاده‌سازی نشده |

## ماژول‌ها

فریم‌ورک یک ماژول یک‌تا، `AI` است، که ارائه می‌دهد:

- `AI.configure(provider, model)` — ساخت یک کلاینت تنظیم‌شده
- `AI.message(role, content)` — ساخت یک پیام
- `AI.chat(client, history)` — اجرای یک completion چت
- `AI.embed(...)` — تولید embedding
- `AI.retrieve(...)` — بازیابی مبتنی بر همگرایی

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-ai) — مرجع API کامل و تست‌های قرارداد دهنده
