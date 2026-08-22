# Perplexity Enhancement Suite

A Chrome extension that restyles and extends perplexity.ai. Fork of Complexity
(pnd280), MPL-2.0. Source lives in `perplexity/extension`.

## Rule router

Load the rule whose trigger matches; do not bulk-load.

| Trigger | Rule |
|---|---|
| Any change touching model lists, API versions, DOM selectors, skin palettes, icon ids, or hide rules | `.agents/rules/upstream-drift.md` |

## The one thing to know

Everything this extension does hangs off markup and payloads Perplexity owns
and changes without notice, and every one of those failures is silent. A
selector that stops matching does not throw; the plugin simply never mounts,
and the settings panel still shows it enabled. When 14 of 19 shared anchors had
gone stale, the extension reported itself perfectly healthy.

So: re-derive against the live site, prefer fetching a list over copying it,
and treat "it looked right in review" as worth nothing. `e2e/selector-health.md`
holds the current reading; `pnpm selectors` regenerates it.

## Commands

Run from `perplexity/extension`.

```
pnpm build          bundle to dist/chrome
pnpm zip            package to release/
pnpm test           vitest
pnpm e2e            build, then the Playwright smoke suite
pnpm shot           build, then screenshot every panel route
pnpm warmup         clear Cloudflare once on the shared e2e profile
pnpm selectors      report which shared selectors still match (needs warmup)
```

`tsc` runs without `--noEmit`. Lint with `pnpm lint`.
