import { queryOptions } from "@tanstack/react-query";

import {
  fetchChangelog,
  fetchChangelogListing,
} from "@/entrypoints/services/externals/cplx-api/changelogs";

export const cplxApiQueries = {
  all: () => ["cplxApi"] as const,

  changelog: {
    all: () => [...cplxApiQueries.all(), "changelog"] as const,
    detail: (params: { version?: string } = {}) =>
      queryOptions({
        queryKey: [...cplxApiQueries.changelog.all(), params] as const,
        queryFn: () => fetchChangelog(params),
      }),
    listing: {
      all: () => [...cplxApiQueries.changelog.all(), "listing"] as const,
      detail: () =>
        queryOptions({
          queryKey: [...cplxApiQueries.changelog.listing.all()] as const,
          queryFn: () => fetchChangelogListing(),
        }),
    },
  },
};
