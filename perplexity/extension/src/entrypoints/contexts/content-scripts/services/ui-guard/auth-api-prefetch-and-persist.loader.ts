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
       * Neither of these may take the extension down with it.
       *
       * This used to await both, so one failed request rejected the loader,
       * which rejected `store:pluginGuards`, which every other loader depends
       * on: no themes, no instant CSS, no plugins. And the org call is an
       * enterprise endpoint, so a personal account is exactly the case where
       * it does not come back.
       *
       * The prefetch is an optimisation, not a gate. Both queries have live
       * observers in store.loader.ts that write to the store the moment they
       * do succeed, so a failure here costs a first paint of the defaults and
       * nothing else.
       */
      const [authDetail, authError] = await tryCatch(() =>
        persistentQueryClient.queryClient.ensureQueryData(
          pplxApiQueries.auth.detail(),
        ),
      );

      const [orgDetail, orgError] = await tryCatch(() =>
        persistentQueryClient.queryClient.ensureQueryData(
          pplxApiQueries.auth.orgStatus.detail(),
        ),
      );

      if (authError != null || orgError != null) {
        console.warn(
          "[cplx] auth prefetch degraded, carrying on with defaults",
          { authError, orgError },
        );
      }

      return {
        // An empty session reads as signed out, which is the safe assumption.
        authDetail: authDetail ?? ({} as PplxAuthSessionApiResponse),
        // A personal account genuinely is not in an organisation.
        orgDetail: orgDetail ?? { is_in_organization: false },
      };
    },
  });
}
