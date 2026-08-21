<div align="center">

# Perplexity Enhancement Suite

The Chrome extension. See the [repository README](../../README.md) for what it
does and how to install it.

</div>

## Commands

```bash
pnpm dev          # vite dev server, reloads the extension on save
pnpm build        # production build into dist/chrome
pnpm verify       # types, lint, unit tests and the smoke suite

pnpm check-types  # tsc
pnpm lint         # eslint
pnpm test         # vitest
pnpm e2e          # build, then the Playwright smoke suite (~15s)
pnpm shot         # screenshot every panel route, light and dark
pnpm inspect      # open the panel in a browser and poke at it
pnpm zip          # package dist/chrome into release/
```

For an edit-and-see loop: run `pnpm dev`, load `dist/chrome` once through
`chrome://extensions`, and it reloads on save.

See [DX](./docs/development/dx.md) for how the test browser is launched and why
the suite does not hit perplexity.ai.

## Documentation

- [Architecture](./docs/development/architecture.md)
- [Tech stack](./docs/development/tech-stack.md)
- [Developer experience](./docs/development/dx.md)
- [Context loaders](./docs/development/context-loaders.md)
- [Writing a plugin](./docs/development/build-your-own-plugin.md)

## Privacy

No data collection, local storage only. [Privacy policy](./PRIVACY.md).

## License

[Mozilla Public License 2.0](../../LICENSE), except for branding.
See [TRADEMARKS.md](../../TRADEMARKS.md).
