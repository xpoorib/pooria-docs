# POORIA Vision

**Repo:** [`xpoorib/pooria-vision`](https://github.com/xpoorib/pooria-vision)

The official computer vision framework for POORIA — backed by **OpenCV 5.x**,
**NumPy**, **ONNX Runtime**, and optional offline **RapidOCR** (PP-OCR ONNX),
integrated with the real POORIA compiler and C11 virtual machine.

> **Status:** v0.1.0 (pre-1.0 MVP). All core image processing, segmentation,
> feature/optical-flow tracking, video I/O, camera calibration, perspective
> correction, ArUco/AprilTag markers, QR/barcode scanning, offline OCR,
> privacy-first face detection, and offline ONNX Runtime inference are
> implemented and tested against real inputs — **zero fake AI results**.

## Highlights

- **Native POORIA integration** — links the pinned unmodified `pooria-language`
  compiler/VM with `runtime/pv_bridge.c` and embeds all 10 Vision modules.
- **Privacy-first by default** — Camera and image processing stay **100%
  local**. Network URLs (`http://`, `https://`, `rtsp://`, `rtmp://`, `ftp://`)
  are blocked at both the C11 runtime and backend boundaries unless explicit
  consent is granted (`Vision.set_privacy_mode(false, true)`).
- **Face detection without identity recognition** — `Detect.faces` returns
  bounding boxes (and 5-point landmarks with YuNet ONNX) only. Identity
  recognition is disabled by default and raises a catchable `"privacy"` error if
  requested.
- **Persistent zero-socket IPC** — pixels live in memory inside a persistent
  worker behind generation-checked integer handles over anonymous OS pipes (no
  TCP/HTTP servers). A C11 backend vtable (`runtime/pv_backend.h`) documents
  direct C++ `libopencv`/`libonnxruntime` linkage for embedded builds.
- **CPU default + optional GPU acceleration** — execution device selection
  (`cpu`, `auto`, `cuda`, `opencl`, `directml`, `coreml`, `openvino`, `rocm`)
  transparently reports available providers and falls back honestly to CPU when
  unavailable.
- **No fabricated AI results** — missing ONNX models fail explicitly; hand
  contour heuristics declare `ml_landmarks: false`; pose tracking without a
  `.task` model returns `available: false`.

## Requirements

- GCC or Clang (`std=c11`), `make` (or CMake 3.16+)
- Python 3.9+ with OpenCV, NumPy, and ONNX Runtime:

```bash
python3 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt
# Optional: QR generation, offline OCR (RapidOCR ONNX), and test fixtures
.venv/bin/pip install -r backend/requirements-full.txt
.venv/bin/pip install --no-deps rapidocr-onnxruntime
```

## Build & Run

```bash
git clone https://github.com/xpoorib/pooria-vision && cd pooria-vision
make                         # fetches pinned pooria-language & builds ./pooria-vision
make test                    # generates fixtures, runs backend tests, checks modules, runs POORIA tests & examples
make bench                   # reproducible CPU micro-benchmarks
```

## Minimal POORIA Example

```pooria
use Vision.
use Image.
use Filter.
use Segment.

# Read an image, apply a filter, save the result — all in POORIA.
let img be Image.read("input.png").
let blurred be Filter.gaussian(img, 5.0).
Image.save(blurred, "blurred.png").
```

## Modules

| Module | Purpose |
| --- | --- |
| `Image` | Load/save/convert images, pixel access |
| `Filter` | Blur, sharpen, edge, convolution, colour |
| `Segment` | Thresholding, region segmentation |
| `Feature` | Feature detection, optical-flow tracking |
| `VisionCam` | Camera capture and calibration |
| `Geometry` | Perspective correction, homographies |
| `Scan` | QR / barcode scanning, ArUco/AprilTag markers |
| `Detect` | Face detection (bounding boxes + landmarks) |
| `Integrate` | ONNX Runtime inference helpers |
| `Vision` | Top-level backend access, privacy mode, device selection |

## More

- [Repository](https://github.com/xpoorib/pooria-vision) — full API reference and examples
