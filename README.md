# pooria-docs

The official documentation website for the [POORIA programming language](https://github.com/xpoorib/pooria-language).

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # build for production
npm run preview   # preview production build
```

## Deployment

The site is automatically deployed to GitHub Pages via GitHub Actions on every push to `main`.

## Structure

```
docs/
  .vitepress/        # VitePress configuration and theme
  guide/             # Getting started, installation, quick start
  reference/         # Language syntax and semantics
  stdlib/            # Standard library API reference (15 modules)
  tools/             # CLI, package manager, compiler, debugger, VS Code
  integration/       # POORIA AI and POORIA Hub guides
  tutorials/         # Step-by-step project tutorials
  faq/               # FAQ and troubleshooting
  community/         # Contributing guidelines
  changelog/         # Version history and migration
  fa/                # Persian (Farsi) documentation
  public/            # Static assets (logo, favicon)
```

## License

MIT
