# Developer Experience (DX)

## Requirements

- Node.js ^22
- PNPM package manager
- Google Chrome (this extension is Chrome only)

## Quickstart

1. **Clone the repository**

2. **Install dependencies:**

   ```bash
   pnpm i -g turbo
   pnpm install
   pnpm turbo build --filter="./packages/*"
   ```

3. **Start the development server:**

   ```bash
   cd perplexity/extension
   pnpm dev
   ```

4. **Load the extension:**
   - Enable "Developer mode" on `chrome://extensions`
   - Load unpacked extension from `perplexity/extension/dist/chrome` folder

> **Note:** Initial transpilation may take up to 30 seconds. HMR issues? See [HMR Support](./hmr.md).

## Common Tasks

### Linting and Formatting

- `pnpm lint`: Run ESLint
- `pnpm lintq`: Run ESLint (errors only)
- `pnpm lintf`: Run ESLint with auto-fix
- `pnpm fmt`: Format all code with Prettier
- `pnpm clean`: Delete `node_modules` and `dist` directories

### Testing

- **Unit tests (Vitest):**
  - `pnpm test`: Run tests
  - `pnpm test:ui`: Run tests with UI

- **End-to-end (Playwright):**
  - `pnpm e2e`: build, then run the smoke suite (~15s)
  - `pnpm e2e:ui`: the same suite in Playwright's UI mode
  - `pnpm e2e:report`: open the last HTML report
  - `pnpm shot`: screenshot every panel route, light and dark, into
    `e2e/screenshots/`
  - `pnpm inspect`: open the panel in a real browser and hand over to the
    Playwright Inspector
  - `pnpm verify`: types, lint, unit tests and the smoke suite in one go

### How the browser is launched

Two things are easy to trip over:

- **Chrome 137 dropped `--load-extension` from stable.** Pointing `CHROME_PATH`
  at a normal Chrome gives you a browser with no extension and no error, so the
  suite uses Playwright's bundled Chrome for Testing.
- **Chromium does not load extensions headless.** Runs are headed on purpose;
  `HEADLESS=true` exists only for experimenting and will fail.

### The stub site

`pnpm e2e` does not touch perplexity.ai. The settings panel mounts into the
extension's own root and reads nothing off the page, so the suite serves a
minimal stub from the perplexity.ai origin instead. That keeps runs fast and
deterministic, and avoids the Cloudflare challenge that automated browsers
attract.

Use `pnpm e2e:live` to run the same suite against the real site. If Cloudflare
challenges it, run `pnpm warmup` once, clear the challenge by hand, and the
clearance is reused from the shared profile in `e2e/chrome-instances/`.

Tests that need a Pro session live under `e2e/tests/pro` and read
`NEXT_AUTH_*` cookies from `.env.e2e`: `pnpm e2e:pro`.

## Build & Distribution

```bash
# Build into dist/chrome
pnpm turbo build

# Package dist/chrome into release/
pnpm zip
```

## Editor Setup (VSCode)

> [!TIP]
> For the best experience, open `/perplexity/extension` as a dedicated workspace.

### Configuration Features

- File exclusions to keep explorer clean
- TailwindCSS (v4) IntelliSense support for jQuery methods
- Adjust `typescript.tsserver.maxTsServerMemory` to match your system specs

### ESLint Rules

In addition to common TypeScript/React rules, this project includes:

- Strict null checks ([`@typescript-eslint/strict-boolean-expressions`](https://typescript-eslint.io/rules/strict-boolean-expressions/))
- Filename casing enforcement (`PascalCase`, `kebab-case`, `camelCase`)
- Automatic global imports via `unimport` ([config](../../src/auto-imports-config.ts))
- Import scoping via [`eslint-plugin-boundaries`](https://github.com/javierbrea/eslint-plugin-boundaries) ([config](../../eslint-config/boundaries/index.js))

## Troubleshooting

### Development Server

- **Initial build time:** Up to 30 seconds for first transpilation
- **HMR not working?** See [HMR Support](./hmr.md)

### Code Quality

- **Prettier:** Includes TailwindCSS class sorting
- **React components:** Uses `react-lazily` instead of `React.lazy` for better VSCode TypeScript references ([issue](https://github.com/microsoft/TypeScript/issues/50957#issuecomment-2562425998))

## Related Docs

- [Tech Stack](./tech-stack.md) - Technologies and tools overview
- [HMR](./hmr.md) - Hot Module Replacement troubleshooting
- [Architecture](./architecture.md) - System structure and boundaries
