# Credits

## Upstream

This project is a fork of [Complexity](https://github.com/pnd280/complexity) by
[pnd280](https://github.com/pnd280) and its contributors.

They did the hard part. The plugin system, the DOM observation layer that keeps
up with a React app nobody documented, the interception of Perplexity's own
network traffic, and most of the twenty-five plugins are theirs. This fork
trimmed the extension to Chrome, moved settings in-page, removed the CDN
dependency and made streaming cheaper. That is a much smaller job than building
the thing in the first place.

If you find this useful, the credit mostly belongs upstream.

## This fork

Built and maintained by [Suraj Mandal](https://github.com/surajmandalcell).

## Third party

Vite and CRXJS build it. React, Zustand, TanStack Query, Ark UI, Radix UI,
Tailwind CSS and Zod hold it together. Shiki highlights code, Mermaid draws the
diagram artifacts, and Dexie handles local storage. Each carries its own
license.

Icons are [Tabler Icons](https://tabler.io/icons), pulled through Iconify.

## Perplexity AI

"Perplexity" and the Perplexity logo belong to Perplexity AI. This is a
third-party extension. It is not affiliated with, sponsored by, or endorsed by
Perplexity AI.
