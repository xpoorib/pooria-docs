# POORIA UI

**Repo:** [`xpoorib/pooria-ui`](https://github.com/xpoorib/pooria-ui)

The **official GUI framework for POORIA** — native application windows, a full
widget set, declarative layouts, reactive state, theming, canvas drawing,
Unicode + Persian RTL, dialogs, clipboard, accessibility and high-DPI, exposed
through a clean POORIA API.

## Features

- **Native windows** — real OS windows (SDL2 renderer), resizable, high-DPI
  aware, event pump driven from POORIA.
- **Widgets** — label, button, input, checkbox, radio, slider, progress,
  separator, image, canvas, list, dropdown, table, tree, tabs, menubar, menu,
  menuitem, scroll, spacer — plus root/box containers (`vbox`/`hbox`).
- **Layouts** — declarative `ui.view(parent, {…})` tree building with
  grow/shrink, padding/gap, align/justify, absolute positioning, min/max
  constraints; two-pass measure/arrange engine.
- **Events + reactive state** — typed event maps (`click`, `input`, `change`,
  `select`, `key`, `menu`, `sort`, `wheel`, …), a `Store` with subscriptions and
  `ui.bind(widget, store, key, prop)` two-way-ish binding.
- **Themes** — light/dark built in, per-widget color overrides, `app.theme`
  switch at runtime.
- **Canvas drawing** — rects, lines, circles, polylines, text, images,
  clipping; PNG/BMP screenshots.
- **Unicode & RTL** — HarfBuzz shaping + FriBidi bidi, Persian text renders
  correctly, per-codepoint font fallback (incl. CJK candidates).
- **Dialogs & clipboard** — modal message dialogs, native-style file open/save
  dialogs, clipboard get/set.
- **Accessibility & keyboard** — focus traversal (Tab/Shift+Tab), modal focus
  scoping, menu accelerators (`Ctrl+S`…), access tree export.
- **Animations** — tween any numeric widget property with easings.

## Platform Support

Priority order: **Windows → Linux → macOS**.

| Platform | Status |
| --- | --- |
| Linux | supported, CI-tested on every push (static SDL2/FreeType/HarfBuzz/FriBidi build) |
| Windows | supported, CI-tested (MSYS2 UCRT64: build + test suite green) |
| macOS | expected to work (POSIX paths); exercised via the manual "Portable CI" workflow |

No system libraries are required: `tools/deps.sh` builds pinned static
dependencies from source (SDL2, FreeType, HarfBuzz, FriBidi).

## Build from Source

Requirements: `git`, `python3`, and `cmake` + `ninja` + `meson`
(`pip3 install --user cmake ninja meson` is enough), a C toolchain.

```bash
git clone https://github.com/xpoorib/pooria-ui
cd pooria-ui
bash tools/build.sh          # deps → patched language runtime → bin/por-pui
```

`bin/por-pui` is the POORIA toolchain with the UI native layer linked in — it is
a drop-in `por` (check / test / run / fmt / lint / doc / init / install /
publish / …) plus every `ui_*` native.

## Run the Demos

```bash
./bin/por-pui run demos/calculator.pooria   # calculator
./bin/por-pui run demos/gallery.pooria      # every widget, themes, RTL, canvas
./bin/por-pui run demos/editor.pooria       # text editor (open/save, menus)
./bin/por-pui run demos/filemgr.pooria      # file manager
./bin/por-pui run demos/dashboard.pooria    # KPI store, sortable table, tabs
```

Headless smoke (used by CI):

```bash
SDL_VIDEODRIVER=dummy POORIA_UI_SMOKE_FRAMES=8 ./bin/por-pui run demos/gallery.pooria
```

## Use It in Your App

Install the `ui` package with the POORIA package manager (the registry is this
repository's `registry/` tree, served from raw.githubusercontent):

```bash
por init my-app && cd my-app
por install ui --registry https://raw.githubusercontent.com/xpoorib/pooria-ui/main/registry
```

```pooria
use ui.

let app be ui.app("Hello", 480, 320).
let body as Int be ui.view(app, {"kind": "vbox", "props": {"padding": 16.0, "gap": 8.0}}).
let lbl as Int be ui.view(body, {"kind": "label", "props": {"text": "Hello, POORIA UI!"}}).
let btn as Int be ui.view(body, {"kind": "button", "props": {"text": "Click me"}}).
ui.on(btn, "click", function(ev as Map[Any, Any]) as Void
  ui.set_prop(lbl, "text", "Clicked!").
end).
ui.run(app).
```

Run it with the UI-enabled runtime (`bin/por-pui run app.pooria`, or `por` once
the native layer is merged upstream).

## Full API

The complete API reference — every function, widget kind, property, event,
store, canvas operation and dialog — is in
[`docs/api.md`](https://github.com/xpoorib/pooria-ui/blob/main/docs/api.md) in
the repository.

## Tests & CI

```bash
./bin/por-pui test          # POORIA test suite (tests/*_test.pooria)
```
