# POORIA Vision

**ساختگاه:** [`xpoorib/pooria-vision`](https://github.com/xpoorib/pooria-vision)

فریم‌ورک sight کامپیوتری رسمی برای POORIA — مبتنی بر **OpenCV 5.x**، **NumPy**، **ONNX Runtime**، و [RapidOCR](https://github.com/RapidAI/RapidOCR) offline اختياری (PP-OCR ONNX)، ادغام‌شده با کامپایل‌ر POORIA واقعی و VM C11.

> **وضعیت:** v0.1.0 (MVP پیش از ۱٫۰). همه پردازش تصویر هسته، segmentation، ردیابی feature/optical-flow، I/Oدوربین، کالیبراسیون دوربین، اصلاح perspective، نمادهای ArUco/AprilTag، اسکن QR/بارکد، OCR offline، تشخیص صورت بر اساس privacy

## نقاط قوت

- **ادغام بوم‌مل POORIA** — کامپایل‌ر/VM `pooria-language` پین‌شده، تغییرناپذیر را با `runtime/pv_bridge.c` link می‌کند و همه ۱۰ ماژول Vision رافرا می‌کند.
- **بر اساس privacy
- **تشخیص صورت بدون شناخت هویت** — `Detect.faces` تنها جعبه‌های محاط‌کننده (و landmarkهای ۵ نقطه با YuNet ONNX) برمی‌گرداند. شناخت هویت پیش‌فرض غیرفعال است و در صورت درخواست، خطای دستگیرپذیر `"privacy"` raised می‌کند.
- **IPC پایدار بدون socket** — پیکسل‌ها در حافظه در داخل یک worker پایدار پشت handleهایعد بررسی‌شده بر اساس generation در لوله‌های OS بی‌نام می‌مانند (بدون سرور TCP/HTTP). یک vtable backend C11 (`runtime/pv_backend.h`) link مستقیم C++ `libopencv`/`libonnxruntime` را برای کامپایل‌های embedded مستند می‌کند.
- **CPU پیش‌فرض + تقویت GPU اختياری** — انتخاب دستگاه اجرا (`cpu`، `auto`، `cuda`، `opencl`، `directml`، `coreml`، `openvino`، `rocm`) ارائه‌دهندگان موجود را به‌صورت شفاف گزارش می‌دهد و در صورت نامتوفر، به CPU به‌صورت صریح fallback می‌کند.
- **بدون نتیجه AI جعل‌شده** — مدل‌های ONNX فقدان به‌صورت صریح شکست می‌خورد؛ تله‌شناسی کنج دست، `ml_landmarks: false` را اعلام می‌کند؛ ردیابی پوز بدون مدل `.task`، `available: false` برمی‌گرداند.

## نیازمندی‌ها

- GCC یا Clang (`std=c11`)، `make` (یا CMake 3.16+)
- Python 3.9+ با OpenCV، NumPy و ONNX Runtime:

```bash
python3 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt
# اختياری: تولید QR، OCR offline (RapidOCR ONNX) و fixtures تست
.venv/bin/pip install -r backend/requirements-full.txt
.venv/bin/pip install --no-deps rapidocr-onnxruntime
```

## کامپایل و اجرا

```bash
git clone https://github.com/xpoorib/pooria-vision && cd pooria-vision
make                         # جذب pooria-language پین‌شده و کامپایل ./pooria-vision
make test                    # تولید fixtures، اجرای تست‌های backend، بررسی ماژول‌ها، اجرای تست‌ها و مثال‌های POORIA
make bench                   # micro-benchmarkهای CPU قابل reproduction
```

## مثال minimal POORIA

```pooria
use Vision.
use Image.
use Filter.
use Segment.

# خواندن یک تصویر، اعمال یک فیلتر، ذخیره نتیجه — همه در POORIA.
let img be Image.read("input.png").
let blurred be Filter.gaussian(img, 5.0).
Image.save(blurred, "blurred.png").
```

## ماژول‌ها

| ماژول | هدف |
| --- | --- |
| `Image` | بارگذاری/ذخیره/تبدیل تصویر، دسترسی پیکسل |
| `Filter` | blur، sharpen، لبه، konvolution، رنگ |
| `Segment` | thresholding، segmentation منطقه |
| `Feature` | تشخیص feature، ردیابی optical-flow |
| `VisionCam` | ضبط و کالیبراسیون دوربین |
| `Geometry` | اصلاح perspective، homographyها |
| `Scan` | اسکن QR / بارکد، نمادهای ArUco/AprilTag |
| `Detect` | تشخیص صورت (جعبه‌های محاط‌کننده + landmarkها) |
| `Integrate` | دستیارهای استنتاج ONNX Runtime |
| `Vision` | دسترسی سطح بالا backend، حالت privacy، انتخاب دستگاه |

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-vision) — مرجع API کامل و مثالها
