import type { ManifestV3Export } from "@crxjs/vite-plugin";

/* eslint-disable @limegrass/import-alias/import-alias, import/order */
// Relative, not aliased: vite.config.ts imports this file to build the
// manifest, and that happens before Vite's alias resolution exists.
import { APP_CONFIG } from "./app.config";

import packageData from "../package.json";
/* eslint-enable @limegrass/import-alias/import-alias, import/order */

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export type ManifestV3Options = Exclude<Awaited<ManifestV3Export>, Function>;

export const manifest = {
  manifest_version: 3,
  name: "Perplexity Enhancement Suite",
  description:
    "Power-user toolkit: Quick model switching, custom themes, enhanced code blocks, export tools, and 20+ productivity features.",
  version: packageData.version,
  homepage_url:
    "https://github.com/surajmandalcell/perplexity_enhancement_suite",

  /*
   * Pins the extension ID. Without it Chrome derives the ID from wherever the
   * unpacked folder happens to sit, so every "Load unpacked" produced a new
   * identity and a new, empty storage area: settings, themes and plugin state
   * all reset. This is the public half of a keypair and is safe to publish.
   */
  key: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAo9T9jMNsUQTZwugFOMCwYecAVPV9+SMIGnYYDvzK8ySIFYRkjTCiHyD/Id9GJSKPLXXSi8sPGsrlSr7ElTclHn2OFrwkSDtEUOU3ZeOvqoeYCYXi++yQAm2wkd3HFp9QviSSgUl0n/fPeKepdKAAfND1HLCgvyRx7bwZyKPZLBOpMTF+V2IVThiWwGg2lIPwRtdLN75qbWWeAx+0FYe071hREuAvZJcQ51u8Rqaohc1XguG2K/y0uJ1TRgFQUA25SMoyIg6yXQ48JDyiaPVusu44//Hwo72D8zo9RCzxx/TNvGQuIeKeH3E6fkb3hD0ZLlcGuEeIJihhH9NL1g36WwIDAQAB",

  icons: {
    16: "public/img/logo-16.png",
    32: "public/img/logo-34.png",
    48: "public/img/logo-48.png",
    128: "public/img/logo-128.png",
  },
  action: {
    default_icon: "public/img/logo-48.png",
  },
  background: {
    service_worker: "src/entrypoints/contexts/background/index.ts",
    type: "module",
  },

  permissions: ["storage", "unlimitedStorage", "contextMenus", "scripting"],
  optional_permissions: ["webNavigation"],

  host_permissions: [
    ...APP_CONFIG["perplexity-ai"].globalMatches,
    ...(APP_CONFIG.IS_DEV ? ["http://localhost:8811/*"] : []),
  ],
  optional_host_permissions: [],

  content_scripts: [
    {
      matches: APP_CONFIG["perplexity-ai"].globalMatches,
      exclude_matches: APP_CONFIG["perplexity-ai"].globalExcludeMatches,
      js: ["src/entrypoints/contexts/content-scripts/index.ts"],
      run_at: "document_start",
    },
    {
      matches: APP_CONFIG["perplexity-ai"].globalMatches,
      exclude_matches: APP_CONFIG["perplexity-ai"].globalExcludeMatches,
      js: ["src/entrypoints/contexts/content-scripts/starting-styles.ts"],
      run_at: "document_start",
    },
  ],

  web_accessible_resources: [
    {
      resources: ["public/img/logo-*.png", "*.css"],
      matches: ["*://*/*"],
    },
    {
      /*
       * The permissions page is opened with window.open from the settings
       * overlay, which runs on perplexity.ai. An extension page that is not
       * web-accessible to that origin is refused by Chrome with
       * ERR_BLOCKED_BY_CLIENT and the message "This page has been blocked by
       * Chrome", so every optional permission was unreachable: granting
       * webNavigation is the only way to stop the theme flash, and the button
       * that asks for it opened a blocked tab.
       *
       * chrome.permissions.request needs a user gesture on an extension page
       * and content scripts cannot call it at all, so this page is the only
       * route.
       */
      resources: ["src/entrypoints/contexts/permissions-page/permissions.html"],
      matches: APP_CONFIG["perplexity-ai"].globalMatches,
    },
  ],
} as const satisfies ManifestV3Options;

export default manifest as ManifestV3Options;
