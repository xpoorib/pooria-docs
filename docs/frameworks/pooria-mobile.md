# POORIA Mobile

**Repo:** [`xpoorib/pooria-mobile`](https://github.com/xpoorib/pooria-mobile)

**Build real Android applications in POORIA** — the statically-typed language
with its own compiler, verified bytecode (`.pbc`) and C11 virtual machine. Your
app logic, UI and navigation are written in POORIA; the framework compiles them
to verified bytecode, bundles the real POORIA VM into `libpooria.so`
(arm64-v8a primary), and ships installable APK/AAB artifacts.

```pooria
use "../lib/Mobile".

let st as Map[Any, Any] be Mobile.state().
let count as Int be Mobile.state_int(st, "count", 0).
if Mobile.event_type() == "tap" and Mobile.event_id() == "increment" then
  set count to count + 1.
end
set st["count"] to count.
Mobile.show(
  Mobile.screen("home", "POORIA Mobile",
    Mobile.column([Mobile.text("Count: " + to_text(count)),
                   Mobile.button("increment", "Increment")])),
  st).
```

## Status — Honest MVP (v0.1.0)

What works today, and what deliberately doesn't yet, is documented in
[`docs/RUNTIME.md`](https://github.com/xpoorib/pooria-mobile/blob/main/docs/RUNTIME.md).
The short version:

- ✅ **Real Android builds:** debug APK + release APK/AAB, arm64-v8a (+
  armeabi-v7a, x86_64), minSdk 26, targetSdk 35 (Android 15), verified in CI.
- ✅ **Declarative responsive UI** rendered from POORIA trees, navigation in
  POORIA state, tap/long-press/text-input events.
- ✅ **Device effects from POORIA:** camera, GPS, sensors (snapshots),
  microphone, notifications, HTTP, SQLite, permissions, Keystore secure
  storage, media playback, JobScheduler background runs.
- ✅ **Desktop simulator** (`pooria-mobile run`) exercising the *same* bytecode
  and protocol — develop and test POORIA logic without a device.
- ⚠️ **Execution model:** the host runs your program **once per event** and you
  return UI + state + effects. Programs must terminate each run. Live-VM
  callbacks are Phase 2.
- ⚠️ **HTTP:** POORIA's desktop HTTP native uses the system `curl` binary, which
  Android apps don't have — so HTTP goes through the host bridge effect instead
  (documented, with a clear runtime error from the native path).

## Modules and API

The core module is `Mobile`, with functions such as:

| Function | Purpose |
| --- | --- |
| `Mobile.state()` | Get the current app state map |
| `Mobile.state_int(st, key, fallback)` | Read an integer from state |
| `Mobile.event_type()` / `Mobile.event_id()` | Inspect the current event |
| `Mobile.screen(title, name, tree)` | Build a screen from a widget tree |
| `Mobile.column([...])` / `Mobile.row([...])` | Layout containers |
| `Mobile.text(s)` / `Mobile.button(id, label)` | Widgets |
| `Mobile.show(screen, state)` | Render the screen and persist state |

## More

- [Repository](https://github.com/xpoorib/pooria-mobile) — full API reference, runtime model, and project templates
  (`calculator`, `camera`, `notes`, `weather`)
