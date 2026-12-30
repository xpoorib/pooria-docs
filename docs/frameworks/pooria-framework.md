# POORIA Framework (PF)

**Repo:** [`xpoorib/pooria-framework`](https://github.com/xpoorib/pooria-framework)

POORIA Framework (PF) is a POORIA-first application framework. It builds on the
language's `Web` and `API` standard-library modules and adds application-level
wiring: configuration, a PooriaDB-backed document store, schema-defined resource
routes, validation, and bootstrap.

> **Status:** runnable experimental foundation, not production-ready. It does
> not provide secure sessions, CSRF, authorization, login/account management,
> TLS, or concurrency. PooriaDB itself is experimental; durability and
> production readiness are not established.

## Requirements

Linux/POSIX, Git, a C11 compiler, Make, Python 3, pthreads, SQLite 3, and
OpenSSL `libcrypto` (the last two are dependencies of the legacy compatibility
bridge). `curl` is also required at runtime for the optional outbound ecosystem
API client.

## Build

The build fetches the pinned POORIA language and PooriaDB source into the
ignored `.build/` directory (they are not vendored in this repo).

```bash
git clone https://github.com/xpoorib/pooria-framework
cd pooria-framework
./tools/build.sh
./bin/pooria doctor
./tests/run.sh
```

`tools/build.sh` builds PooriaDB's static C library and the current toolchain
with PF's narrow binding as `bin/por-pf`.

## Run the Framework API

```bash
PF_PORT=8080 PF_DATABASE=./items.pdb ./bin/pooria serve examples/framework-api/server.pooria
```

Defaults: `PF_HOST=127.0.0.1`, `PF_PORT=0` (OS-selected ephemeral port),
`PF_DATABASE` in the system temp directory, `PF_MAX_BODY=1048576`, no CORS. The
server prints its actual listening URL.

Endpoints of the example server:

- `GET /health`
- `GET /api/items`
- `POST /api/items` — JSON `{ "name": "...", "description": "..." }`
- `GET /api/items/:id`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`
- `GET/POST/PUT/DELETE /api/notes[/:id]` — independent typed schema fields

## Framework Modules

The current framework lives under `framework/`:

| Module | Purpose |
|--------|---------|
| `Config` | Application configuration loading |
| `Framework` | Bootstrap and `Framework.create(config)` / `Framework.run(app)` |
| `Resources` | Schema-driven resource routes (`Resources.field`, `Resources.register`) |
| `Store` | PooriaDB-backed document collections |
| `PooriaDB` / `PooriaDBNative` | POORIA wrapper over the PooriaDB engine |
| `Auth` | Password helpers (scrypt KDF) |
| `EcosystemAPI` | Optional HTTP client for the separate `pooria-ecosystem` REST service |

The `Store` persists framework collections in PooriaDB tables through the
POORIA `PooriaDB` module and a small native binding. It is a **thin document
layer, not a full ORM**. The language's built-in `DB` module is a distinct
key/value store and is **not** used by this `Store`.

## Example

```pooria
use "../../framework/Config".
use "../../framework/Framework".
use "../../framework/Resources".
use "../../framework/Store".

let config be Config.load().
let application be Framework.create(config).
let store be Store.open(config.database_path).
let items be Store.collection(store, "items").
let schema as Map[Text, Any] be {
  "name": Resources.field("text", true, 160),
  "description": Resources.field("text", false, 4000)
}.
Resources.register(application, items, "/api/items", schema).
Framework.run(application).
```

## Legacy API

The earlier PF API (`src/Http.pooria`, `Router.pooria`, middleware, DI, events,
plus the SQLite adapter) remains in the repository with its own pinned-toolchain
integration suite. **New applications should start with the current `framework/`
modules**, the language's official `Web`/`API`, and PF's experimental
PooriaDB-backed `Store`.

## Security and Deployment Limits

The stack is synchronous, sequential, HTTP/1.1 only, and connection-close based.
Use a trusted TLS reverse proxy for HTTPS. PF does not implement sessions,
secure cookies, CSRF, authentication flows, authorization, rate limiting, MFA,
or secret rotation. Scrypt helpers are only a password KDF, not a complete
authentication solution.

## License

MIT.
