# Selector health

Captured 2026-08-22 against a live signed-in thread, by hand, because
Cloudflare challenges the automated browser until `pnpm warmup` has cleared
the shared profile.

Regenerate with:

    pnpm warmup
    E2E_THREAD_URL=https://www.perplexity.ai/search/... pnpm selectors

**14 of 19 shared anchors matched nothing.** This is why plugins appear
enabled and do nothing: a plugin whose anchor has gone does not throw and does
not log, it simply never mounts.

| matches | key | selector |
|---|---|---|
| DEAD | `THREAD.MESSAGE.FOOTER` | `.gap-y-sm.flex.flex-col > .flex.items-center.justify-between:has(>:nth-child(2))` |
| DEAD | `THREAD.MESSAGE.FOOTER_CHILD.REWRITE_BUTTON` | `button:has(use[*\|href="#pplx-icon-repeat"])` |
| DEAD | `THREAD.MESSAGE.ANSWER` | `div[id*='markdown-content-']` |
| DEAD | `THREAD.MESSAGE.ANSWER_TEXT_CONTENT` | `.prose.text-pretty` |
| DEAD | `THREAD.MESSAGE.STICKY_HEADER` | `.h-headerHeight.fixed.z-10` |
| DEAD | `THREAD.QUERY_WRAPPER` | `[role=tabpanel] .flex.flex-col > .bg-base` |
| DEAD | `THREAD.SOURCES` | `.gap-sm.grid.grid-cols-4.md\:px-0` |
| DEAD | `CODE_BLOCK.NATIVE_HEADER` | `.codeWrapper>div:first-child` |
| DEAD | `CODE_BLOCK.LANGUAGE_INDICATOR` | `[data-testid='code-language-indicator']` |
| DEAD | `SIDEBAR.WRAPPER` | `.w-sideBarWidth:has(+.scrollable-container)` |
| DEAD | `HOME.SLOGAN` | `.mb-lg.md\:absolute.text-center` |
| DEAD | `QUERY_BOX.PRO_SEARCH_TOGGLE` | `button#copilot-toggle` |
| DEAD | `QUERY_BOX.INCOGNITO_TOGGLE` | `.mr-xs.flex.shrink-0.items-center` |
| DEAD | zen mode chrome | `[class^="erp"][style^="padding"]` |
| DEAD | zen mode related questions | `.mt-md:has(> .border-subtlest.ring-subtlest.divide-subtlest)` |
| 1 | `ROOT` | `#root` |
| 1 | `QUERY_BOX.WRAPPER` | `.grow.block` |
| 1 | `QUERY_BOX.MAIN` | `#ask-input` |
| 1 | message blocks root | `:is(#root > .border-subtlest…, #root > .contents)` |
| 3 | `CODE_BLOCK.WRAPPER` | `div.w-full.md\:max-w-\[90vw\]:has(>pre)` |
| 27 | overflow menu | `div:not(:is(.invisible *)):has(>button svg > use[*\|href="#pplx-icon-dots"])` |

## Verified replacements

| was | is now |
|---|---|
| `div[id*='markdown-content-']` | `[data-renderer="lm"]` |
| `.prose.text-pretty` | `[data-renderer="lm"]` |
| `.gap-sm.grid.grid-cols-4.md\:px-0` (sources) | no equivalent found; the row moved into the Sources side pane |
| `.mt-md:has(> .border-subtlest…)` | `.max-w-threadContentWidth > .border-t.border-subtlest` |
| composer shell | `[data-ask-input-container="true"]` |
| answer tabs | `[role="tablist"]` |

## Note on `use[href]`

Every icon selector must be written `use[*|href="…"]`. 79 of the 80 `<use>`
elements on a thread carry the attribute in the XLink namespace, so a plain
`[href=…]` matches one icon out of eighty while reading like it works.
