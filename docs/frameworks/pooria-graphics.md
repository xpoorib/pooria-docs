# POORIA Graphics

**Repo:** [`xpoorib/pooria-graphics`](https://github.com/xpoorib/pooria-graphics)

**The official graphics development framework for POORIA.**

POORIA Graphics is the reusable graphics foundation the other POORIA frameworks
build on: a software 2D/3D rasterizer, a vector canvas, image composition,
textures, a vector font, expression shaders, depth-buffered render targets, and
PPM/BMP/PNG export — behind one consistent POORIA API.

## Status

- **Software backend: implemented and tested** (C11 + libm only). 2D primitives,
  paths, gradients, blending, clipping, image ops, textures, vector font,
  expression shaders, 3D meshes, cameras, materials, lighting, offscreen
  rendering, export, resource lifecycle, profiling.
- **OpenGL, Vulkan, WebGPU: planned, not built.** They are reported as
  unavailable (`Graphics.backend_available` returns `false`) and are never
  advertised as working.

## Quick Start

```bash
git clone https://github.com/xpoorib/pooria-graphics && cd pooria-graphics
make            # build bin/por-pgx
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

## Modules

The framework is organised into focused modules under `src/`:

| Module | Purpose |
| --- | --- |
| `Canvas` | 2D drawing surface: primitives, gradients, text, save/load |
| `Color` | Color constants and color math |
| `Gradient` | Linear/radial gradients |
| `Path` | Vector paths and fill/stroke |
| `Image` | Image composition and pixel ops |
| `Texture` | Texture resources |
| `Font` | Vector font rendering |
| `Shader` | Expression shaders |
| `Vec2` / `Vec3` / `Rect` | Geometry primitives |
| `Mat4` | 4×4 matrices |
| `Mesh` | 3D meshes |
| `Camera3` | 3D camera |
| `Light` / `Material` | Lighting and materials |
| `RenderTarget` | Offscreen / depth-buffered render targets |
| `Graphics` | Top-level backend access and lifecycle |
| `Profiler` | Per-operation profiling |

## Export

Rendered canvases can be written out as **PPM, BMP or PNG**, which makes
POORIA Graphics useful for generating images and as the rendering layer that
POORIA GPU and POORIA Vision build on.

## More

- [Repository](https://github.com/xpoorib/pooria-graphics) — full module list and examples
- [`docs/backends.md`](https://github.com/xpoorib/pooria-graphics/blob/main/docs/backends.md) — backend status and the planned GPU backends
