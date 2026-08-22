# Upstream drift

Applies whenever this repository is touched. Perplexity is a moving target and
every failure below is silent: nothing throws, nothing logs, the feature just
stops happening and the settings panel still says it is on.

## The rule

Before shipping a change that touches any of the following, re-derive it
against the live site. Do not carry a value forward because it was correct
last time.

| Kind | Where it lives | How to re-derive |
|---|---|---|
| Model roster | `pplx-language-models/defaults.ts` (fallback only) | `GET /rest/models/config/v2` and read `search_config` |
| API version | `pplx-api/endpoints.ts`, `pplx-api/index.ts`, `message-tts` | `performance.getEntriesByType("resource")` on a loaded page, read `version=` |
| DOM selectors | `dom-selectors/defaults.ts` | `pnpm warmup` then `pnpm selectors` |
| Skin palettes | `custom-themes/themes/skins.ts` | read the target app's own custom properties off `document.documentElement` |
| Icon ids | `custom-themes/themes/skin-icons.ts` | `node scripts/generate-skin-icons.mjs`, which fails on a 404 |
| Hide rules | `custom-themes/themes/hideable-elements.ts` | check each selector matches on a live page |

## Prefer fetching over pinning

A list that Perplexity also maintains should be fetched, not copied. The model
roster is the worked example: 28 hardcoded codes were shipped, every one had
been retired, and the picker would have offered nothing that worked. It now
reads `/rest/models/config/v2`, the same call the composer's own picker makes,
and the bundled list is a fallback for a signed-out load.

When a value genuinely has to be pinned, date it in a comment and say where it
came from.

## Three traps that read as working code

These have each shipped in this repo and each looked correct in review.

1. **`use[href="#..."]` matches almost nothing.** 79 of the 80 `<use>` elements
   on a thread carry `href` in the XLink namespace. Always write `use[*|href=]`.

2. **`:has()` cannot nest inside `:has()`.** Chrome drops the whole rule with no
   warning. Match the icon directly instead of reaching through the button.

3. **Never gate a plugin's mounting on an element that may vanish.** `isReadOnly`
   was derived from a rewrite button that moved into a menu, so every message
   was marked read-only and five plugins stopped mounting at once. Gate on the
   thing you need, not on a neighbour.

## Parsing

Schemas over Perplexity's responses stay permissive. A strict schema turns one
renamed field into an empty list, which is how the command menu used to blank
itself. Validate what you read; ignore what you do not.

## Verification

A selector or a payload change is not done until it has been seen working on
the real site. `pnpm build && pnpm shot` for the panel, the live page for
anything that touches Perplexity's own DOM. Code review cannot catch a
selector that matches nothing.
