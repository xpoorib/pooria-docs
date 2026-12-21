# POORIA Hub Integration

<span class="badge badge-experimental">Experimental</span>

::: info Integration Guide
This guide covers the POORIA Hub — the ecosystem of packages, registries, and community resources.
:::

## What is POORIA Hub?

POORIA Hub is the ecosystem around the POORIA language, encompassing:

- **Package Registry** — official and community packages
- **Framework** — the POORIA web framework package
- **PooriaDB** — the persistent database package
- **Ecosystem Tools** — additional developer tools

## The Official Registry

The official package registry is hosted in the POORIA language repository:

```bash
REG=https://raw.githubusercontent.com/xpoorib/pooria-language/main/registry
```

### Available Packages

| Package | Version | Source | Description |
|---------|---------|--------|-------------|
| `framework` | 0.1.0 | [pooria-framework](https://github.com/xpoorib/pooria-framework) | Web framework with routing, middleware, static files |
| `pooriadb` | 0.1.0 | [pooria-db](https://github.com/xpoorib/pooria-db) | Persistent key-value database |
| `ecosystem` | 0.1.0 | [pooria-ecosystem](https://github.com/xpoorib/pooria-ecosystem) | Ecosystem tools and extensions |

### Installing from the Registry

```bash
por install framework --registry $REG
por install pooriadb  --registry $REG
por install ecosystem --registry $REG
por verify
```

## Setting Up a Local Registry

For offline development or private packages, you can set up a local registry:

```bash
# Create registry structure
mkdir -p my-registry/packages
# Add index.json and package metadata
# Use as registry:
por install my-package --registry /path/to/my-registry
```

See [Registry Documentation](https://github.com/xpoorib/pooria-language/blob/main/docs/registry.md) for the complete schema.

## Publishing Packages

### Prerequisites

1. A `pooria.json` manifest with `name`, `version`, and `repository`
2. A GitHub repository for the package

### Publishing

```bash
# Validate and pack
por publish
# Creates: dist/<name>-<version>.ppkg + .sha256 + release.json

# Upload to GitHub Releases
por publish --upload
```

### Package Format

Packages are `.ppkg` archives containing:
- Source files
- Manifest
- Integrity data (SHA-256 per file)

See [Package Format](https://github.com/xpoorib/pooria-language/blob/main/docs/package-format.md) for the specification.

## Community Resources

| Resource | Link |
|----------|------|
| Language Repository | [github.com/xpoorib/pooria-language](https://github.com/xpoorib/pooria-language) |
| Framework | [github.com/xpoorib/pooria-framework](https://github.com/xpoorib/pooria-framework) |
| Database | [github.com/xpoorib/pooria-db](https://github.com/xpoorib/pooria-db) |
| Ecosystem | [github.com/xpoorib/pooria-ecosystem](https://github.com/xpoorib/pooria-ecosystem) |
| Documentation | [github.com/xpoorib/pooria-docs](https://github.com/xpoorib/pooria-docs) |
| Author | [Pooria Bahrami](https://github.com/xpoorib) |

## Contributing to the Hub

See the [Contributing Guide](/community/contributing) for how to:
- Submit packages to the registry
- Report issues
- Contribute to the language and tools
- Improve documentation
