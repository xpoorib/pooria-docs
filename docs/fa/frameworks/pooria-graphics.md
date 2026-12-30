# POORIA Graphics

**ساختگاه:** [`xpoorib/pooria-graphics`](https://github.com/xpoorib/pooria-graphics)

**فریم‌ورک رسمی توسعه گرافیک برای POORIA.**

POORIA Graphics پایه گرافیک استفاده‌پذیر است که فریم‌ورک‌های دیگر POORIA روی آن ساخته می‌شوند: یک rasterizer نرم 2D/3D، یک canvas وکی، ترکیب تصویر، textureها، فونت وکی، shaderهای عبارت، هدف‌های render با بافر عمق، و خروجی PPM/BMP/PNG — پشت یک API POORIA یکنواخت.

## وضعیت

- **backend نرم: پیاده‌سازی و تست شده** (فقط C11 + libm). اجزای 2D، مسیرها، gradien‌ها، blending، clipping، عملیات تصویر، textureها، فونت وکی، shaderهای عبارت، meshهای 3D، دوربین‌ها، مواد، نوری، render خارج از صفحه، خروجی، زندگی‌چرخه منابع، profiler.
- **OpenGL، Vulkan، WebGPU: پیش‌بینی شده، ساخته‌نشده.** آن‌ها به‌عنوان نامتوفر گزارش می‌شوند (`Graphics.backend_available` `false` برمی‌گرداند) و هرگز به‌عنوان کارکرده تبلیق نمی‌شوند.

## شروع سریع

```bash
git clone https://github.com/xpoorib/pooria-graphics && cd pooria-graphics
make            # کامپایل bin/por-pgx
./bin/por-pgx run examples/vector.pooria
```

```pooria
use Canvas.
use Color.
use Gradient.

let cv be Canvas.make(480, 320).
Canvas.clear(cv, Color.NAVY).
let sky be Gradient.two(Color.NAVY, Color.SKY).
Canvas.gradient_rect(cv, 0.0, 0.0, 480.0, 120.0, 0.0, 0.0, 480.0, 120.0, sky).
Canvas.circle(cv, 240.0, 90.0, 40.0, Color.YELLOW).
Canvas.text_center(cv, "Hello, graphics!", 240.0, 200.0, 20.0, Color.WHITE).
Canvas.save_image(cv, "hello.png").
```

## ماژول‌ها

فریم‌ورک در ماژول‌های متمرکز زیر `src/` سازمان‌دهی می‌شود:

| ماژول | هدف |
| --- | --- |
| `Canvas` | سطح نقاشی 2D: اجزا، gradien‌ها، متن، ذخیره/بارگذاری |
| `Color` | الثان‌های رنگ و حساب رنگ |
| `Gradient` | gradien خطی/توری |
| `Path` | مسیرهای وکی و fill/stroke |
| `Image` | ترکیب تصویر و عملیات پیکسل |
| `Texture` | منابع texture |
| `Font` | render فونت وکی |
| `Shader` | shaderهای عبارت |
| `Vec2` / `Vec3` / `Rect` | اجزا هندسی |
| `Mat4` | ماتریس‌های ۴×۴ |
| `Mesh` | meshهای 3D |
| `Camera3` | دوربین 3D |
| `Light` / `Material` | نورپردازی و مواد |
| `RenderTarget` | هدف‌های render خارج از صفحه/با بافر عمق |
| `Graphics` | دسترسی و زندگی‌چرخه backend سطح بالا |
| `Profiler` | profiler بر اساس عملیات |

## خروجی

canvasهای render‌شده می‌توانند به‌صورت **PPM، BMP یا PNG** نوشته شوند، که POORIA Graphics را برای تولید تصاویر مفید می‌کند و به‌عنوان لایه render که POORIA GPU و POORIA Vision روی آن ساخته می‌شوند.

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-graphics) — فهرست کامل ماژول و مثالها
- [`docs/backends.md`](https://github.com/xpoorib/pooria-graphics/blob/main/docs/backends.md) — وضعیت backend و backendهای GPU پیش‌بینی‌شده
