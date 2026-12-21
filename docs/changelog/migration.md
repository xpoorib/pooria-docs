# Migration Guide

POORIA is at version **0.1.0** with no published releases. This page will document migration steps when future versions are released.

## Current Version: 0.1.0

There are no prior versions to migrate from. All code written for 0.1.0 is current.

## Compatibility Policy

Per the language specification §13, POORIA follows these compatibility principles:

### Within 0.x

- **Additive changes** (new functions, new modules) may happen without a version bump
- **Breaking changes** (syntax changes, removed functions, changed semantics) will be documented here
- **Deprecation** will be announced before removal

### For 1.0

When POORIA reaches 1.0:
- The language syntax will be stabilized
- Standard library API will follow semantic versioning
- Breaking changes will require a major version bump
- Migration guides will be provided for each major version

## Preparing for Future Versions

### Use `por check` Regularly

```bash
por check src/
```

This catches compatibility issues early by running the full compiler analysis without executing.

### Pin Dependencies

In your `pooria.json`, use specific version ranges:

```json
{
  "dependencies": {
    "framework": "^0.1.0"
  }
}
```

### Watch the Changelog

Monitor [CHANGELOG.md](https://github.com/xpoorib/pooria-language/blob/main/CHANGELOG.md) for upcoming changes.

### Use `por verify`

```bash
por verify
```

This re-checks all installed package checksums, catching any integrity issues.

## Feature Deprecation Process

When a feature is deprecated:

1. A warning is added to the compiler output
2. The deprecation is documented in the changelog
3. A migration path is provided
4. The feature is removed in the next breaking release

## Known Limitations

These are known limitations of 0.1.0 that may change in future versions:

| Limitation | Future Plan |
|-----------|-------------|
| No `finally` blocks | Planned for error handling completeness |
| No nullable types (`T?`) | Planned |
| No async runtime | Staged foundation documented |
| No standalone LSP | Planned |
| No debugger | Planned |
| No self-hosting | Staged plan in roadmap |
| Web server: no TLS | Reverse proxy recommended |
| Web server: single-threaded | Concurrency planned for future |
