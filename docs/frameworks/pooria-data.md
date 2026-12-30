# POORIA Data

**Repo:** [`xpoorib/pooria-data`](https://github.com/xpoorib/pooria-data)

Data science for POORIA: typed N-dimensional arrays, linear algebra, random
numbers, data frames, time series, integration, optimisation and charts — with
PooriaDB, POORIA AI and POORIA Graphics built in.

POORIA has no plug-in interface for native code, so this repository builds its
**own runtime, `bin/por-data`**: the pinned POORIA toolchain plus these natives
and modules. It runs ordinary POORIA programs too.

## Build

Needs Linux, `git`, `make`, a C11 compiler, Python 3.10+ and BLAS/LAPACK.

```bash
sudo apt install liblapack-dev libblas-dev   # or: pip install scipy-openblas32
git clone https://github.com/xpoorib/pooria-data && cd pooria-data
python3 tools/build.py
bin/por-data run examples/scientific.pooria
```

Dependencies are cloned at the commits pinned in `tools/deps.json`.

| Option | Effect |
| --- | --- |
| `--blas auto\|system\|openblas\|scipy-openblas` | choose BLAS/LAPACK |
| `--openmp` | parallel elementwise kernels (optional) |
| `--march-native` | compile for this CPU's SIMD instructions (optional, not portable) |
| `--asan` | AddressSanitizer and UBSan build |

With `scipy-openblas`, the binary loads the library from the Python installation
used to build it.

## A Short Example

```pooria
use Frame.
use ND.

let sales as DataFrame be Frame.parse_csv("region,units\nNorth,12\nSouth,5\nNorth,\n").
let totals as DataFrame be Frame.groupby(sales, ["region"], ["units"], ["sum"]).
print(totals.h).
print(ND.mean(Frame.values(totals, "units_sum"))).
```

## Modules

| Module | Purpose |
| --- | --- |
| `ND` | N-dimensional typed arrays |
| `Vectors` | Vector algebra |
| `Linalg` | Linear algebra (BLAS/LAPACK backed) |
| `Frame` | DataFrames: parse CSV, groupby, aggregations |
| `Series` | Time series |
| `Stats` | Statistics (mean, median, stddev, …) |
| `Random` | Random number generation |
| `Integrate` | Numerical integration |
| `Optimize` | Optimisation |
| `Plot` | Charts |
| `DataDB` | PooriaDB data access |

## More

- [Repository](https://github.com/xpoorib/pooria-data) — full module reference and examples
  (`examples/scientific.pooria`, `spreadsheet.pooria`, `statistics.pooria`, `charts.pooria`, `database.pooria`)
