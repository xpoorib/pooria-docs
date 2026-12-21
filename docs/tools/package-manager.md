# Package Manager

The package manager is part of the `por` CLI — there is no separate binary. It installs dependencies from a configurable registry, records exact versions in a lockfile, verifies every artifact with SHA-256, and exposes installed packages to the compiler as modules.

## Commands

| Command | Purpose |
|---------|---------|
| `por init [directory]` | Create `pooria.json`, `src/main.pooria`, `pooria.lock`, `.gitignore` |
| `por install [name[@version]] [--registry URL] [--offline]` | Add a dependency or sync all from manifest |
| `por remove <name> [--registry URL]` | Drop a dependency and prune its files |
| `por update [name] [--registry URL]` | Re-resolve within declared ranges |
| `por list` | List installed packages |
| `por search <query> [--registry URL]` | Search the registry index |
| `por info <name> [--registry URL]` | Show registry metadata and versions |
| `por verify` | Re-hash every installed file against `.integrity.json` and the lock |
| `por publish [--upload]` | Validate + pack `dist/<name>-<version>.ppkg`; `--upload` publishes via `gh` |
| `por validate <path>…` | Validate manifests, lockfiles, registry documents, or `.ppkg` archives |

## Quick Start

```bash
por init my-app
cd my-app
por install hello --registry /path/to/registry

# Edit src/main.pooria:
#   use hello.
#   print(hello.greet("world")).

por run src/main.pooria
por verify
```

## Project Layout

```
my-app/
  pooria.json                          # manifest (name, version, deps)
  pooria.lock                          # resolved versions, SHA-256, registry
  src/
    main.pooria                        # entry point
  .pooria/
    packages/<name>/<version>/         # installed files (0644)
    packages/<name>/<version>/.integrity.json   # per-file SHA-256
  dist/                                # created by por publish
```

## Manifest (`pooria.json`)

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "My POORIA application",
  "main": "src/main.pooria",
  "pooria": ">=0.1.0",
  "dependencies": {
    "hello": "^1.0.0"
  }
}
```

### Required Fields

| Field | Format |
|-------|--------|
| `name` | `^[a-z0-9]([a-z0-9._-]*[a-z0-9])?$`, ≤64 chars |
| `version` | `X.Y.Z[-prerelease]` |

### Optional Fields

| Field | Default |
|-------|---------|
| `description` | — |
| `license` | — |
| `repository` | Required by `por publish`; must be `https://github.com/OWNER/REPO` |
| `main` | `src/main.pooria` |
| `pooria` | `>=0.1.0` (compiler compatibility range) |
| `registry` | — |
| `authors` | — |
| `keywords` | — |
| `dependencies` | `{}` |

## Version Ranges

| Syntax | Meaning |
|--------|---------|
| `1.2.3` or `=1.2.3` | Exact version |
| `^1.2.3` | ≥1.2.3 <2.0.0 |
| `~1.2.3` | ≥1.2.3 <1.3.0 |
| `>=1.2.0` | Greater or equal |
| `1.2` | ≥1.2.0 <1.3.0 |
| `*` or empty | Any release |
| Space/comma | AND |
| `\|\|` | OR |

## Resolution

- **Deterministic**: package names processed alphabetically, versions tried newest-first
- Lockfile-pinned versions tried first
- Backtracking with a work cap (20,000)
- Conflicts report the package, competing ranges, and who required them
- Dependency cycles are rejected with the cycle path
- `pooria.lock` records per-package: name, version, source, SHA-256, dependencies, registry

## Registry

### Selection Priority

`--registry` > `$POORIA_REGISTRY` > project `pooria.json` `registry` > `$POORIA_HOME/config.json` `registry` > default

### Official Registry

```bash
REG=https://raw.githubusercontent.com/xpoorib/pooria-language/main/registry

por install framework --registry $REG
por install pooriadb  --registry $REG
por install ecosystem --registry $REG
por verify
```

### Available Packages

| Package | Version | Description |
|---------|---------|-------------|
| `framework` | 0.1.0 | Web framework from pooria-framework |
| `pooriadb` | 0.1.0 | Database from pooria-db |
| `ecosystem` | 0.1.0 | Ecosystem tools from pooria-ecosystem |

### Local Registry

The registry may be a URL or a plain local directory (useful for offline development):

```bash
por install my-package --registry /path/to/local/registry
```

## Offline Mode

```bash
POORIA_OFFLINE=1 por install        # env var
# or in config.json: "offline": true
```

- Never touches the network
- Metadata from mirror, artifacts from cache
- Missing cache entry is an error naming what to run once online

## Module Integration

A bare `use name.` resolves:

1. Standard library (always first)
2. Project's installed packages (lockfile-pinned)

```pooria
use hello.
print(hello.greet("world")).
```

If not installed → compile error: `unknown module 'hello' … run 'por install hello'`.

## Security

- Every artifact verified against SHA-256 (lockfile/metadata)
- Archives extracted with traversal/symlink/bomb protections
- No package code or hooks run during install
- Tokens never printed and never placed on command lines

See [package-security.md](https://github.com/xpoorib/pooria-language/blob/main/docs/package-security.md) for the full threat model.
