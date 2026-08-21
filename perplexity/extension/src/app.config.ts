import { z } from "zod";

import packageJson from "../package.json";

const env = typeof process === "undefined" ? import.meta.env : process.env;

const EnvVarsSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).optional(),
  DEV: z.string().or(z.boolean()).optional(),
});

const parsedEnv = EnvVarsSchema.parse(env);

const APP_CONFIG = {
  VERSION: packageJson.version,
  DISPLAY_VERSION: versionToString(packageJson.version),
  PRERELEASE: "prerelease" in packageJson ? packageJson.prerelease : undefined,
  IS_DEV: Boolean(parsedEnv.DEV) || parsedEnv.NODE_ENV === "development",
  "perplexity-ai": {
    globalMatches: ["https://www.perplexity.ai/*", "https://perplexity.ai/*"],
    globalExcludeMatches: [
      "https://*.stripe.perplexity.ai/*",
      "https://*.perplexity.ai/p/api/*",
      "https://*.perplexity.ai/rest/*",
      "https://*.perplexity.ai/api/*",
      "https://*.perplexity.ai/help-center/*",
      "https://*.perplexity.ai/comet*",
      "https://*.labs.perplexity.ai/*",
      "https://*.docs.perplexity.ai/*",
      "https://*.perplexity.ai/hub*",
      "https://*.perplexity.ai/changelog*",
    ],
  },
};

function versionToString(version: string): string {
  if ("prerelease" in packageJson && packageJson.prerelease) {
    return `${version}-prerelease.${packageJson.prerelease}`;
  }

  return version;
}

export { APP_CONFIG };
