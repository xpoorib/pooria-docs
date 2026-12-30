# Installation

POORIA is built from source. The compiler, VM, standard library, and package tools all live in a single binary called `por`.

## Prerequisites

- A **C11 compiler**: `gcc` or `clang` on Linux/macOS, MSYS2 UCRT64 with MinGW-w64 on Windows
- **Make** (GNU Make)
- **Git**

> **MSVC is not supported.** On Windows, use MSYS2 UCRT64 with MinGW-w64.

## Build from Source

```bash
git clone https://github.com/xpoorib/pooria-language
cd pooria-language
make              # builds ./por with your C11 compiler
```

The `por` binary is placed in the repository root. There is no separate runtime — the compiler, VM, standard library and package tools are all in this single binary.

## Verify the Build

```bash
./por version     # should print "pooria 0.1.0"
make test         # full suite: unit, pkg, integration, package, examples, spec
```

### Test Suite Overview

| Suite | Count | Description |
|-------|-------|-------------|
| Unit tests (`tests/unit.c`) | 659+ | Compiler internals, runtime values, GC |
| Package unit (`tests/pkg.c`) | 149+ | Package manager foundations |
| Integration (`tests/integration.sh`) | 112+ | Golden programs through the real `por` binary |
| Package E2E (`tests/package.sh`) | 69+ | Full lifecycle against a local mock registry |
| Example programs | 21+ | Runnable programs in `examples/` |
| Spec conformance | 124+ | Tests against the normative specification |

### Address Sanitizer Build

To run the full test suite under AddressSanitizer and UndefinedBehaviorSanitizer:

```bash
make test-asan    # everything again under ASan/UBSan with leak detection
```

## Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| **Linux** (Ubuntu) | ✅ Supported and tested | Full CI on every push |
| **Windows** (MSYS2 UCRT64) | ✅ Supported and tested | Full CI on every push |
| **macOS** | ⚠️ Expected to work | POSIX paths, but untested in CI |
| **MSVC** | ❌ Not supported | Use MSYS2/MinGW-w64 on Windows |

## Running Programs

Once built, you can compile and run POORIA programs. Both the `.por` and
`.pooria` file extensions are accepted (`.pooria` is the canonical extension and
is tried first for extensionless imports):

```bash
./por run hello.pooria      # compile and execute
./por build hello.pooria    # compile to a .pbc file
./por check hello.pooria    # parse + analyze only, don't run
./por repl                  # interactive REPL
```

## Next Steps

Head to the [Quick Start](/guide/quick-start) to write your first POORIA program.
