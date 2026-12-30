# POORIA GPU

**ساختگاه:** [`xpoorib/pooria-gpu`](https://github.com/xpoorib/pooria-gpu)

محاسبات GPU برای POORIA: حساب روی بافرهای بزرگ، ماتریس‌ها، فیلترهای تصویر و compute shaderهای خود شما. از هر کارت گرافیک که ماشین دارد از طریق Vulkan، Metal یا Direct3D 12 (شامل گرافیک Intel وابسته) استفاده می‌کند و زمانی که هیچ کارت وجود ندارد، همان برنامه را روی CPU اجرا می‌کند. سخت‌افزار NVIDIA **لازم نیست**.

```pooria
use GPU.
use GPUMatrix.

let gpu be GPU.open().                                  # بهترین GPU، یا CPU
print("computing on " + gpu.name).

let a be GPUMatrix.random(gpu, 1024, 1024, 1, -1.0, 1.0).
let b be GPUMatrix.random(gpu, 1024, 1024, 2, -1.0, 1.0).
let c be GPUMatrix.multiply(a, b).                      #هموندا برمی‌گرداند
print(GPU.greatest(c.data)).                            # منتظر نتیجه می‌ماند

GPU.close(gpu).                                         # همه را آزاد می‌کند
```

> **چه چیزی تست شده.** هر عملیات با یک مرجع CPU روی Mesa lavapipe (Vulkan) و Microsoft WARP (Direct3D 12) — هر دو راننده نرم — و روی GPU Metal فرضی یک ماشین macOS در GitHub مقایسه شده است. هنوز مستقیم روی یک کارت گرافیک فیزیکی (Intel، AMD یا NVIDIA) اجرا نشده است. به [`docs/HARDWARE.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/HARDWARE.md) مراجعه کنید.

## دریافت آن

کد GPU نیاز به توابع بوم‌مل دارد که یک پادکست POORIA نمی‌تواند آن را حمل کند، بنابراین POORIA GPU **کامپایل‌های خودش از خط دستور POORIA، `por-gpu`** است. همچنین برنامه‌های عادی POORIA را اجرا می‌کند.

archiveهای آثار روی [صفحه آثار](https://github.com/xpoorib/pooria-gpu/releases) قرار دارد. برای کامپایل خود شما نیاز به git، make، gcc و Python 3 دارید (روی ویندوز، MSYS2 با ابزار chain UCRT64 آن):

```bash
git clone https://github.com/xpoorib/pooria-gpu && cd pooria-gpu
make                 # bin/por-gpu، و کتابخانه WebGPU کنار آن
make examples
make test            # مقایسه هر دستگاه یافت‌شده با مرجع CPU
make bench
```

```bash
bin/por-gpu run examples/devices.pooria   # فهرست دستگاه‌های یافت‌شده
```

اگر GPU شما فقدان است، راننده کنونی فروشنده را نصب کنید؛ روی لینوکس معمولاً بسته `mesa-vulkan-drivers` است.

## ماژول‌ها

| ماژول | برای |
| --- | --- |
| `GPU` | دستگاه‌ها، بافرها، انتقال‌ها، حساب بر اساس عنصر، کاهش‌ها، خواندن غیرهمزمان، fenceها |
| `GPUMatrix` | محصولات، transpose، عملیات ردیف |
| `GPUImage` | blur، لبه، sharpen، تغییر اندازه، تنظیم رنگ، هر konvolution |
| `GPUKernel` | compute shaderهای نوشته‌شده در WGSL، با fallback POORIA اختياری |
| `GPUProfiler` | زمان بر اساس عملیات، از clock خود GPU وقتی راننده دارد |
| `GPUAI` | جستجوی وکی که آنچه `AI.retrieve()` POORIA AI برمی‌گرداند را برمی‌گرداند |
| `GPUData` | آمار و همبستگی ستون‌های عدد |
| `GPUGame` | سیستم‌های ذره که مانند نظام‌های POORIA Game حرکت می‌کنند |
| `GPUGraphics` | تصاویر POORIA Graphics به GPU و برمی‌گرد |
| `GPUVision` | تصاویر POORIA Vision به GPU و برمی‌گرد |

[`docs/API.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/API.md) همه را توصیف می‌کند. دو مورد آخر به توابع پروژه دیگر نیاز دارند، بنابراین با کامپایل‌های بزرگ‌تر می‌آیند: `tools/build.sh full` (Graphics و AI)، `game` و `vision`. `make integrations` هر سه را کامپایل و تست می‌کند.

## نکات مهم

- **اعداد روی GPU ۳۲ بیتی هستند.** `Num` POORIA حدود ۱۶ رقم، یک عنصر بافر حدود ۷ رقم دارد.
- **کارهای کوچک روی CPU سریع‌تر است.** sending کار به یک GPU هزینه ثابت دارد. روی یک GPU آنتن‌ال که تا کنون اندازه‌گیری شده، یک blur عری از یک تصویر full HD ۲۲× سریع‌تر از یک core CPU اجرا شده و یک محصول ماتریس ۱۲۸×۱۲۸ بسیار کندتر. [`docs/BENCHMARKS.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/BENCHMARKS.md) اعداد را دارد؛ `make bench` اعداد خود شما را می‌دهد.
- **حافظه دستگاه گردش‌سنج جمع نمی‌کند.** بافرها را آزاد کنید، کار را در `GPU.scope()` بپیچید، یا دستگاه را ببندید.
- **`GPU.open()` هرگز راننده نرم را انتخاب نمی‌کند.** یک GPU واقعی یا backend CPU داخی را می‌گیرد، که سریع‌تر از یک تقلید GPU است.

## بیشتر

- [`docs/API.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/API.md) — هر ماژول، خطای و تنظیمات
- [`docs/HARDWARE.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/HARDWARE.md) — چه چیزی تست شده و چه چیزی آزمایشی
- [`docs/BENCHMARKS.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/BENCHMARKS.md) — GPU در برابر CPU، اندازه‌گیری‌شده
- [`docs/BACKENDS.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/BACKENDS.md) — چرا WebGPU، در مقایسه با OpenCL، Vulkan، CUDA
- [`docs/DEVELOPMENT.md`](https://github.com/xpoorib/pooria-gpu/blob/main/docs/DEVELOPMENT.md) — layout، تست‌ها و آثار

مجوز MIT. کتابخانه WebGPU [wgpu-native](https://github.com/gfx-rs/wgpu-native) است (MIT یا Apache-2.0).
