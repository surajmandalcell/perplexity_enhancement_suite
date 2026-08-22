import { Fragment } from "react";

import { APP_CONFIG } from "@/app.config";
import Logo from "@/components/icons/Logo";

import TablerBrandGithub from "~icons/tabler/brand-github";

export const PROJECT = {
  name: "Perplexity Enhancement Suite",
  author: "Suraj Mandal",
  authorUrl: "https://github.com/surajmandalcell",
  repoOwner: "surajmandalcell",
  repoName: "perplexity_enhancement_suite",
  repoUrl: "https://github.com/surajmandalcell/perplexity_enhancement_suite",
  issuesUrl:
    "https://github.com/surajmandalcell/perplexity_enhancement_suite/issues",
  upstreamName: "Complexity",
  upstreamAuthor: "pnd280",
  upstreamUrl: "https://github.com/pnd280/complexity",
} as const;

/** Icon sets the app skins draw from. Both are permissive; both want naming. */
const ICON_LICENCES = [
  {
    name: "Phosphor Icons",
    licence: "MIT",
    url: "https://github.com/phosphor-icons/core",
  },
  {
    name: "Material Symbols",
    licence: "Apache-2.0",
    url: "https://github.com/google/material-design-icons",
  },
] as const;

export default function Credits() {
  return (
    <div className="x:flex x:flex-col x:gap-4">
      <div className="x:flex x:items-center x:gap-3">
        <Logo className="x:size-7 x:text-foreground" />
        <div className="x:flex x:flex-col">
          <span className="x:text-sm x:font-medium">{PROJECT.name}</span>
          <span className="x:font-mono x:text-xs x:text-muted-foreground">
            v{APP_CONFIG.DISPLAY_VERSION}
          </span>
        </div>
      </div>

      <p className="x:text-sm x:text-muted-foreground">
        Built and maintained by{" "}
        <a
          href={PROJECT.authorUrl}
          target="_blank"
          rel="noreferrer"
          className="x:font-medium x:text-foreground x:underline x:underline-offset-2"
        >
          {PROJECT.author}
        </a>
        .
      </p>

      <a
        href={PROJECT.repoUrl}
        target="_blank"
        rel="noreferrer"
        className="x:flex x:w-fit x:items-center x:gap-2 x:rounded-lg x:border x:border-border/60 x:px-3 x:py-1.5 x:text-sm x:transition-colors x:hover:bg-foreground-subtle"
      >
        <TablerBrandGithub className="x:size-4" />
        Source and issues
      </a>

      <p className="x:border-t x:border-border/50 x:pt-4 x:text-xs x:leading-relaxed x:text-muted-foreground">
        Forked from{" "}
        <a
          href={PROJECT.upstreamUrl}
          target="_blank"
          rel="noreferrer"
          className="x:underline x:underline-offset-2 x:hover:text-foreground"
        >
          {PROJECT.upstreamName}
        </a>
        , originally written by {PROJECT.upstreamAuthor} and its contributors,
        who did the hard part. Source code stays under the MPL-2.0. Neither
        project is affiliated with Perplexity AI.
      </p>

      <p className="x:text-xs x:leading-relaxed x:text-muted-foreground">
        The ChatGPT and Claude skins redraw the page icons using{" "}
        {ICON_LICENCES.map((icon, index) => (
          <Fragment key={icon.name}>
            {index > 0 && " and "}
            <a
              href={icon.url}
              target="_blank"
              rel="noreferrer"
              className="x:underline x:underline-offset-2 x:hover:text-foreground"
            >
              {icon.name}
            </a>{" "}
            ({icon.licence})
          </Fragment>
        ))}
        .
      </p>
    </div>
  );
}
