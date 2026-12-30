# POORIA Data

**ساختگاه:** [`xpoorib/pooria-data`](https://github.com/xpoorib/pooria-data)

علوم داده برای POORIA: آرایه‌های N-بعدی تایپ‌شده، جبر خطی، اعداد تصادفی، داده‌پردازه‌ها، سری‌های زمانی، integrasi، optimizاسیون و نمودارها — با PooriaDB، POORIA AI و POORIA Graphics داخی.

POORIA رابط plug-in برای کد بوم‌مل ندارد، بنابراین این ساختگاه **runtime خودش، `bin/por-data`** را کامپایل می‌کند: ابزار chain POORIA پین‌شده به‌علاوه این natives و ماژول‌ها. همچنین برنامه‌های عادی POORIA را اجرا می‌کند.

## کامپایل

نیازمند لینوکس، `git`، `make`، یک کامپایل‌ر C11، Python 3.10+ و BLAS/LAPACK است.

```bash
sudo apt install liblapack-dev libblas-dev   # یا: pip install scipy-openblas32
git clone https://github.com/xpoorib/pooria-data && cd pooria-data
python3 tools/build.py
bin/por-data run examples/scientific.pooria
```

وابستگی‌ها در commitهای پین‌شده در `tools/deps.json` کلونو می‌شوند.

| اختياری | اثر |
| --- | --- |
| `--blas auto\|system\|openblas\|scipy-openblas` | انتخاب BLAS/LAPACK |
| `--openmp` | kernelهای بر اساس عنصر همزمان (اختياری) |
| `--march-native` | کامپایل برای دستورات SIMD این CPU (اختياری، قابل حمل نیست) |
| `--asan` | کامپایل AddressSanitizer و UBSan |

با `scipy-openblas`، باینال کتابخانه را از نصب Python که با آن کامپایل شده، بارگذاری می‌کند.

## یک مثال کوتاه

```pooria
use Frame.
use ND.

let sales as DataFrame be Frame.parse_csv("region,units\nNorth,12\nSouth,5\nNorth,\n").
let totals as DataFrame be Frame.groupby(sales, ["region"], ["units"], ["sum"]).
print(totals.h).
print(ND.mean(Frame.values(totals, "units_sum"))).
```

## ماژول‌ها

| ماژول | هدف |
| --- | --- |
| `ND` | آرایه‌های N-بعدی تایپ‌شده |
| `Vectors` | جبر وکی |
| `Linalg` | جبر خطی (مبتنی بر BLAS/LAPACK) |
| `Frame` | DataFrameها: تجزیه CSV، groupby، جمع‌بندی‌ها |
| `Series` | سری‌های زمانی |
| `Stats` | آمار (mean، median، stddev، …) |
| `Random` | تولید اعداد تصادفی |
| `Integrate` | integrasi عددی |
| `Optimize` | optimizاسیون |
| `Plot` | نمودارها |
| `DataDB` | دسترسی داده PooriaDB |

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-data) — مرجع کامل ماژول و مثالها
  (`examples/scientific.pooria`، `spreadsheet.pooria`، `statistics.pooria`، `charts.pooria`، `database.pooria`)
