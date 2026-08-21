<div align="center">

<img src="branding/logo/128.png" width="72" height="72" alt="">

# Perplexity Enhancement Suite

Twenty-five plugins for Perplexity AI in Chrome. Every one is off until you turn it on.

</div>

## What it does

Switch the model mid-thread, including the ones the web UI keeps out of reach.
Export a thread to Markdown. Long answers get a table of contents. Code blocks
get real highlighting and a sticky header. Mermaid and React artifacts render
inline instead of sitting there as text you cannot read.

Ctrl+K opens a command menu for jumping between threads, spaces and settings.
Prompt history is searchable. Any message can be read aloud. Each answer can
show its token count and how long it took.

Themes ship built in, and you can write CSS against the live page and watch it
apply as you type.

Settings live in a panel that slides over Perplexity, so you never lose the
thread you were reading. The interface is translated into twenty-five
languages. Everything you configure is stored in your browser. There is no
account, no server, and nothing is sent anywhere.

## Install

There is no store listing yet, so build it and load it unpacked.

```bash
pnpm install && pnpm build
```

Open `chrome://extensions`, turn on Developer mode, click Load unpacked, and
pick `perplexity/extension/dist/chrome`.

You need Node 22.12 or newer and pnpm 10.

## Development

```bash
pnpm dev          # dev build with hot reload
pnpm check-types  # tsc
pnpm lint         # eslint
pnpm test         # vitest
```

Read [architecture](perplexity/extension/docs/development/architecture.md)
first. [Writing a plugin](perplexity/extension/docs/development/build-your-own-plugin.md)
covers the part you probably came for. There are also notes on the
[tech stack](perplexity/extension/docs/development/tech-stack.md) and
[developer experience](perplexity/extension/docs/development/dx.md).

## Where this came from

This is a fork of [Complexity](https://github.com/pnd280/complexity). What
changed:

Chrome only. Firefox and Comet are gone, which cut a lot of branching that
existed to paper over browser differences.

No options tab. Settings moved into an in-page overlay.

No CDN. DOM selectors, model lists and changelogs ship inside the extension, so
a bad remote config can no longer take the extension down with it.

Streaming answers cost less. Response bodies no longer cross the isolated-world
boundary, DOM observation matches selectors natively, and the thread poller
stopped deep-copying every answer ten times a second.

## License

The source is under the [Mozilla Public License 2.0](LICENSE), inherited from
upstream. MPL-2.0 is file-level copyleft: modify a covered file and your version
of that file stays MPL-2.0. Everything else in a larger work is yours.

Branding is not covered by that license. See [TRADEMARKS.md](TRADEMARKS.md).

[CREDITS.md](CREDITS.md) says who wrote what.

Not affiliated with, sponsored by, or endorsed by Perplexity AI.
