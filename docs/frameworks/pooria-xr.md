# POORIA XR

**Repo:** [`xpoorib/pooria-xr`](https://github.com/xpoorib/pooria-xr)

The official extended reality framework for POORIA. Built first for Android
devices — **including devices without ARCore certification** — using live camera
rendering, device sensors, and printed-marker tracking. No root access, no ADB,
and no ARCore required for the fallback modes.

```pooria
use "../../modules/XR".
use "../../modules/Marker".

let state as MarkerState be Marker.make_state(42).
set state to Marker.update(state, 42, 2, 2).   # lock after 2 sightings
print("locked: " + to_text(state.locked)).
```

## Honest Tracking

The fallback provides **3-DOF orientation** plus **marker-relative pose while
the marker is visible**. It does **not** provide 6-DOF positional tracking or
SLAM, and this repository never claims otherwise. ARCore and OpenXR backends are
interfaces with loud-failing stubs until real SDKs are linked — see
[`docs/TRACKING.md`](https://github.com/xpoorib/pooria-xr/blob/main/docs/TRACKING.md)
for the full contract.

## What's Inside

| Layer | Path | Contents |
| --- | --- | --- |
| POORIA modules | `modules/` | `XR`, `Sensor`, `Marker`, `Ray`, `VR`, `Sync`, `Scene`, `Capability` — pure POORIA, tested with the real compiler |
| Portable core | `core/` | C11 math, sensor fusion, raycasting, marker detection + homography pose, capability detection, stereo, sync, scene, backend vtable |
| Android host | `android/` | Java + OpenGL ES 2.0, Camera2, SensorManager, JNI — framework-only, no AndroidX |
| Examples | `examples/` | Viewer, Marker AR, Mobile VR, Edu Game, Interactive 3D — each runnable headless |

## Quick Start

```bash
git clone https://github.com/xpoorib/pooria-xr && cd pooria-xr
make test        # C core tests + POORIA module/example tests
make marker      # generate a sample marker (id 42)
```

## Modules

| Module | Purpose |
| --- | --- |
| `XR` | Top-level XR state and session |
| `Sensor` | Device sensor access and fusion |
| `Marker` | Printed-marker detection and pose |
| `Ray` | Raycasting |
| `VR` | VR scene and stereo |
| `Sync` | Frame synchronization |
| `Scene` | Scene graph and rendering |
| `Capability` | Device capability detection |

## More

- [Repository](https://github.com/xpoorib/pooria-xr) — full module reference, tracking contract, and examples
