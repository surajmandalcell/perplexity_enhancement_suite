import type { VersionedRemoteResource } from "@/entrypoints/services/externals/cplx-api/versioned-remote-resources/types";

/** @see {@link import("../remote-resources/utils").getRemoteResource} */
export function getVersionedRemoteResource<T>(
  resourceConfig: VersionedRemoteResource<T>,
): T {
  return resourceConfig.fallback;
}
