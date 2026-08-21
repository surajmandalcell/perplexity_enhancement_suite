import type { RemoteResource } from "@/entrypoints/services/externals/cplx-api/remote-resources/types";

/**
 * Resources are bundled, not fetched. The historical CDN needed credentials
 * this project does not have, so `fallback` is the single source of truth.
 * ponytail: to make selectors hot-fixable again, fetch one JSON here and keep
 * `fallback` as the offline path.
 */
export function getRemoteResource<T>(resourceConfig: RemoteResource<T>): T {
  return resourceConfig.fallback;
}
