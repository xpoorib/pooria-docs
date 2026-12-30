# Frameworks

POORIA is not just a language — it is a whole ecosystem of **frameworks**, each a
separate repository under the [`xpoorib` GitHub account](https://github.com/xpoorib).
A framework is a library of POORIA modules (and usually a native runtime) that
lets you build a specific kind of application: a website, a GUI, a game, a
GPU kernel, a mobile app, and so on.

Every framework is written in/for POORIA. You write your application in POORIA
and the framework's modules and native layer do the work. None of them require
Node, Python, or any other language to run your code.

## The Framework Ecosystem

| Framework | Repo | What you build |
|-----------|------|----------------|
| [POORIA Framework](/frameworks/pooria-framework) | [`pooria-framework`](https://github.com/xpoorib/pooria-framework) | Full application framework: config, schema-driven resources, PooriaDB-backed store |
| [POORIA Web](/frameworks/pooria-web) | [`pooria-web`](https://github.com/xpoorib/pooria-web) | Full-stack websites: pages, forms, state, accounts, browser programs |
| [POORIA UI](/frameworks/pooria-ui) | [`pooria-ui`](https://github.com/xpoorib/pooria-ui) | Native desktop GUI: windows, widgets, layouts, canvas, themes |
| [POORIA GPU](/frameworks/pooria-gpu) | [`pooria-gpu`](https://github.com/xpoorib/pooria-gpu) | GPU computing: buffers, matrices, image filters, compute shaders |
| [POORIA Graphics](/frameworks/pooria-graphics) | [`pooria-graphics`](https://github.com/xpoorib/pooria-graphics) | 2D/3D software graphics: canvas, paths, meshes, shaders, export |
| [POORIA Network](/frameworks/pooria-network) | [`pooria-network`](https://github.com/xpoorib/pooria-network) | Networking: TCP/UDP, HTTP(S), WebSockets, async loop, RPC |
| [POORIA Audio](/frameworks/pooria-audio) | [`pooria-audio`](https://github.com/xpoorib/pooria-audio) | Sound and music: play, record, mix, synthesize, analyse |
| [POORIA Vision](/frameworks/pooria-vision) | [`pooria-vision`](https://github.com/xpoorib/pooria-vision) | Computer vision: filters, segmentation, tracking, OCR, inference |
| [POORIA Data](/frameworks/pooria-data) | [`pooria-data`](https://github.com/xpoorib/pooria-data) | Data science: N-D arrays, DataFrames, linear algebra, charts |
| [POORIA Game](/frameworks/pooria-game) | [`pooria-game`](https://github.com/xpoorib/pooria-game) | 2D games: window, drawing, physics, input, audio, UI |
| [POORIA Mobile](/frameworks/pooria-mobile) | [`pooria-mobile`](https://github.com/xpoorib/pooria-mobile) | Real Android applications |
| [POORIA XR](/frameworks/pooria-xr) | [`pooria-xr`](https://github.com/xpoorib/pooria-xr) | Extended reality: orientation tracking, markers, VR scenes |
| [POORIA Robotics](/frameworks/pooria-robotics) | [`pooria-robotics`](https://github.com/xpoorib/pooria-robotics) | Robotics, embedded and IoT: GPIO, PWM, sensors, MQTT, kinematics |
| [POORIA OS](/frameworks/pooria-os) | [`pooria-os`](https://github.com/xpoorib/pooria-os) | A freestanding OS kernel that runs POORIA programs in QEMU |
| [POORIA AI](/frameworks/pooria-ai) | [`pooria-ai`](https://github.com/xpoorib/pooria-ai) | AI integration: chat, embeddings, retrieval (over the HTTP stdlib) |
| [POORIA Test](/frameworks/pooria-test) | [`pooria-test`](https://github.com/xpoorib/pooria-test) | A testing framework: assertions, property tests, mocks |
| [POORIA Automation](/frameworks/pooria-automation) | [`pooria-automation`](https://github.com/xpoorib/pooria-automation) | Automate files, desktop, browsers and web APIs from POORIA scripts |

## What Is **Not** a Framework

These `xpoorib` repositories are **not** application frameworks and are not
documented here as such:

- **`pooria-cms`** — a content management system written in Python. It is **not
  a POORIA framework** and is out of scope for this documentation.
- **`pooria-language`** — the language itself: compiler, VM, and the 15
  standard-library modules. See [Guide](/guide/) and [Reference](/reference/).
- **`pooria-db`** (PooriaDB) — the native SQL database engine that some
  frameworks (POORIA Framework, POORIA Web) build on. It is a data engine, not
  an application framework.
- **`pooria-docs`**, **`pooria-hub`**, **`pooria-playground`**,
  **`pooria-lsp`**, **`pooria-debugger`**, **`pooria-installer`**,
  **`pooria-textmate-grammar`** — tooling and infrastructure, not frameworks.

## How Frameworks Are Distributed

Most frameworks ship as a **custom build of the `por` toolchain** — the POORIA
compiler and VM with the framework's native functions linked in. This is because
POORIA has no plug-in interface for native code, so a framework that needs native
functions (a GUI, a GPU, an audio mixer) provides its own `por`-like binary. A
few frameworks (POORIA AI, POORIA Test, and the POORIA standard-library
`Web`/`API`/`DB` modules) run on the stock `por` binary.

The general pattern is:

```bash
# 1. Get the framework
git clone https://github.com/xpoorib/<framework>
cd <framework>

# 2. Build its toolchain (example: POORIA UI)
bash tools/build.sh        # produces bin/por-pui

# 3. Write and run a POORIA program that uses the framework
./bin/por-pui run app.pooria
```

Because each framework is its own toolchain, **install the framework you need
and use its binary** to compile and run your program. The `por` binary from
`pooria-language` runs plain POORIA and the standard-library `Web`/`API`/`DB`
stack; framework binaries add the framework's modules and natives on top.

## Choosing a Framework

| I want to… | Use |
|------------|-----|
| Build a web app with pages, forms and accounts | [POORIA Web](/frameworks/pooria-web) |
| Build a REST API / backend service | [POORIA Web](/frameworks/pooria-web) or the [`Web`/`API` stdlib](/stdlib/web) |
| Build a desktop application with windows and widgets | [POORIA UI](/frameworks/pooria-ui) |
| Do heavy numeric / matrix / image compute on a GPU | [POORIA GPU](/frameworks/pooria-gpu) |
| Draw 2D/3D graphics and export images | [POORIA Graphics](/frameworks/pooria-graphics) |
| Write a networked service or client (TCP, HTTPS, WebSocket) | [POORIA Network](/frameworks/pooria-network) |
| Make sound, music or analyse audio | [POORIA Audio](/frameworks/pooria-audio) |
| Process images / do computer vision | [POORIA Vision](/frameworks/pooria-vision) |
| Do data science / statistics / charts | [POORIA Data](/frameworks/pooria-data) |
| Make a 2D game | [POORIA Game](/frameworks/pooria-game) |
| Build a real Android app | [POORIA Mobile](/frameworks/pooria-mobile) |
| Do AR/VR / marker tracking | [POORIA XR](/frameworks/pooria-xr) |
| Control robots, sensors or IoT devices | [POORIA Robotics](/frameworks/pooria-robotics) |
| Run POORIA on a bare-metal kernel | [POORIA OS](/frameworks/pooria-os) |
| Call an AI chat/embedding API | [POORIA AI](/frameworks/pooria-ai) |
| Write and run tests | [POORIA Test](/frameworks/pooria-test) |
| Automate the filesystem, desktop or browser | [POORIA Automation](/frameworks/pooria-automation) |
| Build a full-featured app with config, resources and a store | [POORIA Framework](/frameworks/pooria-framework) |

## Pre-1.0 Status

Every framework is at version **0.1.0** (pre-1.0). APIs may change before 1.0.
Each framework's own README and docs are the authoritative source for its
exact modules and functions; this documentation summarises each one and shows
real, runnable POORIA code.
