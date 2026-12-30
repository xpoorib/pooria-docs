# POORIA Game

**Repo:** [`xpoorib/pooria-game`](https://github.com/xpoorib/pooria-game)

A small 2D game framework for POORIA. It combines the POORIA language runtime
with a native game layer built on **raylib** for windowing/rendering/audio and
**Box2D** for 2D physics.

Games are written (and run) directly from `.pooria` files — no project
scaffolding is required for small games, and the framework modules are embedded
into the `pooria-game` executable so `use Game.`, `use Physics.`, `use UI.` and
so on work anywhere.

## Features

- **Game loop & windowing** — fixed-size logical resolution with `fit`, `pixel`,
  `stretch`, `expand` and `none` scaling, fixed-step callbacks, timing/FPS
  helpers.
- **Drawing** — clear colour, rectangles/circles/lines/rotated shapes,
  textures, sprites, off-screen canvases, gradients and pixel read-back.
- **Text** — built-in font subset covering Latin plus **Persian/Arabic**, with
  Arabic joining/shaping, bidi (RTL) ordering, wrapping and measurement. Custom
  TrueType (`.ttf`) and bitmap (`.fnt`) fonts are supported.
- **Input** — keyboard, mouse, touch and gamepads behind named actions and axes
  (`Input.bind("jump", "space")`).
- **Audio** — short sound effects (WAV/OGG/MP3/FLAC/QOA), generated tones,
  streamed music (OGG/MP3/WAV/FLAC/QOA/XM/MOD), per-bus volumes and a
  positioned-sound listener. Games keep running silently when no audio device
  exists.
- **Physics** — Box2D rigid bodies in metres (x right, y up, degrees at the
  POORIA boundary): boxes, circles, capsules, segments and polygons; sensors;
  distance/rope, hinge, spring and rigid joints; ray casts, overlap queries,
  contact and sensor events.
- **Gameplay helpers** — camera (follow/zoom/rotate, screen↔world conversion),
  sprite-sheet animation, tilemaps, particles, vectors/rectangles, seeded
  random, UI widgets (buttons, sliders, checkboxes, progress bars, text input,
  dialogs, virtual joystick) and asset loading.
- **Headless/automation support** — environment knobs to run a fixed number of
  frames, fix the delta time, script input and save a screenshot, plus an EGL
  null-window build for CI.

## Requirements

- CMake 3.16 or newer
- A C17 compiler: GCC or Clang. (MSVC is not supported — on Windows use
  MinGW-w64 via MSYS2 UCRT64.)
- Ninja (recommended) and Python 3 (used at build time to embed the POORIA
  modules)

On Debian/Ubuntu, the packages used by CI are:

```bash
sudo apt-get install -y ninja-build xorg-dev libgl1-mesa-dev libegl1-mesa-dev libgles2-mesa-dev
```

On macOS: install the Xcode Command Line Tools, then `brew install cmake ninja`.

On Windows: use an MSYS2 **UCRT64** shell with `mingw-w64-ucrt-x86_64-gcc`,
`mingw-w64-ucrt-x86_64-cmake`, `mingw-w64-ucrt-x86_64-ninja`,
`mingw-w64-ucrt-x86_64-python` and `mingw-w64-ucrt-x86_64-mesa`.

## Build

```bash
git clone https://github.com/xpoorib/pooria-game && cd pooria-game
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build
```

This produces `build/pooria-game` (`build/pooria-game.exe` on Windows).

## Modules

| Module | Purpose |
| --- | --- |
| `Game` | Top-level game loop, window, timing |
| `Window` | Windowing and scaling |
| `Draw` | 2D drawing primitives |
| `Canvas` | Off-screen canvases, pixel read-back |
| `Texture` / `Sprite` | Textures and sprite-sheet animation |
| `Font` | Text rendering (Latin + Persian/Arabic) |
| `Input` | Keyboard, mouse, touch, gamepad, named actions/axes |
| `Audio` / `Sound` / `Music` | Sound effects, tones, streamed music |
| `Physics` | Box2D 2D physics |
| `Camera` | Camera follow/zoom/rotate |
| `Tilemap` | Tilemaps |
| `Particles` | Particle systems |
| `Random` | Seeded random |
| `Vec2` / `Rect` / `Color` | Geometry and colour helpers |
| `UI` | In-game UI widgets |
| `Assets` | Asset loading |
| `Log` | Logging |
| `Animation` | Animation helpers |

## More

- [Repository](https://github.com/xpoorib/pooria-game) — full API reference and examples
