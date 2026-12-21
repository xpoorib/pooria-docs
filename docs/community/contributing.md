# Contributing to POORIA

Thank you for your interest in contributing to POORIA! This guide covers how to get involved.

## Ground Rules

POORIA has strict engineering principles:

1. **No fake features** — only ship what's demonstrated and tested
2. **No weakened tests** — never reduce test coverage to make something pass
3. **Every claim has evidence** — documentation must match implementation
4. **Honest non-claims** — if something doesn't work, say so explicitly

## Ways to Contribute

### Report Bugs

File issues at [github.com/xpoorib/pooria-language/issues](https://github.com/xpoorib/pooria-language/issues) with:
- POORIA version (`por version`)
- Platform (Linux/Windows/macOS)
- Minimal reproduction case
- Expected vs. actual behavior

### Improve Documentation

The documentation lives in the [pooria-docs](https://github.com/xpoorib/pooria-docs) repository:

```bash
git clone https://github.com/xpoorib/pooria-docs
cd pooria-docs
npm install
npm run dev
```

### Contribute Code

1. Fork the [pooria-language](https://github.com/xpoorib/pooria-language) repository
2. Create a feature branch
3. Write tests for your changes
4. Ensure `make test` passes
5. Submit a pull request

### Contribute Packages

Publish packages to the POORIA registry:

```bash
por init my-package
# ... write your package ...
por publish --upload
```

## Development Setup

```bash
git clone https://github.com/xpoorib/pooria-language
cd pooria-language
make              # build
make test         # run all tests
make test-asan    # run with AddressSanitizer
```

## Testing Requirements

Every change must pass:

| Suite | Description |
|-------|-------------|
| `tests/unit.c` | 659+ unit tests |
| `tests/pkg.c` | 149+ package unit tests |
| `tests/integration.sh` | 112+ integration tests |
| `tests/package.sh` | 69+ package E2E tests |
| Example programs | 21+ runnable examples |
| Spec tests | 124+ conformance tests |

## Code Style

- **C source**: Follow the existing style (K&R braces, 2-space indent)
- **POORIA source**: Use `por fmt` for formatting
- **Tests**: Every feature needs a test. Integration tests go in `tests/integration.sh`

## Documentation Standards

- All documentation must accurately reflect implemented features
- Never document planned features as if they're implemented
- Label experimental and unsupported features clearly
- Code examples must be tested against the real compiler

## Roadmap Awareness

Before starting work, check [ROADMAP.md](https://github.com/xpoorib/pooria-language/blob/main/ROADMAP.md) to understand what's planned and what's out of scope for 0.1.

## Code of Conduct

- Be respectful and constructive
- Focus on technical merit
- Help newcomers learn the language
- Report security issues privately (see [SECURITY.md](https://github.com/xpoorib/pooria-language/blob/main/SECURITY.md))
