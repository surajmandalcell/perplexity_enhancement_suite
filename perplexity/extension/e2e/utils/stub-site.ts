import type { BrowserContext } from "@playwright/test";

/**
 * Serves a minimal stand-in for perplexity.ai from the browser itself.
 *
 * The settings panel does not read anything off Perplexity's page. It mounts
 * into the extension's own root and portals everything from there, so testing
 * it against the live site buys nothing and costs a lot: Cloudflare challenges
 * automated browsers on fingerprint, and a challenge page fails the run for
 * reasons that have nothing to do with the extension.
 *
 * The content script needs three things, all of which are here: the
 * perplexity.ai origin so its match pattern fires, `#root` to mount after, and
 * a body without the `no-js` class its Cloudflare guard bails on.
 *
 * Use `E2E_LIVE=1` to test against the real site instead.
 */
const STUB_HTML = `<!doctype html>
<html lang="en" data-color-scheme="light">
  <head>
    <meta charset="utf-8" />
    <title>Perplexity</title>
    <style>
      /* cs.css maps --font-sans onto these, so the panel picks up the same
         typography it gets on the real site. */
      :root {
        --pplx-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
        --pplx-mono: "JetBrains Mono", ui-monospace, monospace;
      }
      body { margin: 0; font-family: var(--pplx-sans); background: #fcfcf9; }
      #root { min-height: 100vh; display: grid; place-items: center; color: #8a8a80; }
    </style>
  </head>
  <body>
    <div id="root">e2e stub page</div>
  </body>
</html>`;

export async function stubPerplexity(context: BrowserContext) {
  await context.route("https://www.perplexity.ai/**", async (route) => {
    if (route.request().resourceType() === "document") {
      await route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        body: STUB_HTML,
      });
      return;
    }

    // Everything else is Perplexity's own API. Refuse it rather than let the
    // extension wait on a request that will never arrive.
    await route.abort();
  });
}
