import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { persistentQueryClient } from "@/entrypoints/contexts/content-scripts/services/persistent-query-client";
import type {
  PplxAuthSessionApiResponse,
  PplxOrgSettingsApiResponse,
} from "@/entrypoints/services/externals/pplx-api/pplx-api.types";
import { pplxApiQueries } from "@/entrypoints/services/externals/pplx-api/query-keys";
import { isSubArray } from "@/utils/misc/utils";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "store:pluginGuards:authApiPrefetch": {
      authDetail: PplxAuthSessionApiResponse;
      orgDetail: PplxOrgSettingsApiResponse;
    };
  }
}

export default async function () {
  AsyncLoaderRegistry.register({
    id: "store:pluginGuards:authApiPrefetch",
    dependencies: [],
    loader: async () => {
      persistentQueryClient.queryClient.getQueryCache().subscribe((event) => {
        if (
          isSubArray(
            pplxApiQueries.auth.detail().queryKey as unknown as unknown[],
            event.query.queryKey,
          )
        ) {
          if (
            event.type !== "observerResultsUpdated" ||
            event.query.state.status !== "success" ||
            event.query.state.fetchStatus !== "idle"
          ) {
            void persistentQueryClient.persist();
          }
        }
      });

      /*
       * Neither of these may take the extension down with it, and neither may
       * hold it up.
       *
       * This used to await both. One failed request rejected the loader, which
       * rejected `store:pluginGuards`, which every other loader depends on: no
       * themes, no instant CSS, no plugins. And the org call is an enterprise
       * endpoint, so a personal account is exactly the case where it does not
       * come back.
       *
       * Wrapping them stopped the rejection but not the wait: the chain still
       * sat behind two requests failing, which on a slow or blocked network is
       * seconds of the settings panel showing nothing but a spinner.
       *
       * So nothing is awaited. Whatever the query cache already holds is used,
       * defaults fill the rest, and the fetches run in the background. Both
       * queries have live observers in store.loader.ts that write to the store
       * the moment they land, so the only cost of not waiting is that the
       * first frame shows the defaults.
       */
      const cache = persistentQueryClient.queryClient;

      void cache
        .prefetchQuery(pplxApiQueries.auth.detail())
        .catch(() => undefined);
      void cache
        .prefetchQuery(pplxApiQueries.auth.orgStatus.detail())
        .catch(() => undefined);

      return {
        // An empty session reads as signed out, which is the safe assumption
        // until the real one arrives.
        authDetail:
          cache.getQueryData(pplxApiQueries.auth.detail().queryKey) ??
          ({} as PplxAuthSessionApiResponse),
        // A personal account genuinely is not in an organisation.
        orgDetail:
          cache.getQueryData(pplxApiQueries.auth.orgStatus.detail().queryKey) ??
          { is_in_organization: false },
      };
    },
  });
}
