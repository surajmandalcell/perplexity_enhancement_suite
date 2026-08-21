import { queryOptions } from "@tanstack/react-query";

import { getPermissions } from "@/entrypoints/services/extension-api-wrappers/permissions/utils";

export const extensionPermissionsQueries = {
  all: () => ["extensionPermissions"] as const,

  permissions: {
    all: () => [...extensionPermissionsQueries.all(), "permissions"] as const,
    detail: () =>
      queryOptions({
        queryKey: [...extensionPermissionsQueries.permissions.all()] as const,
        queryFn: () => getPermissions(),
        // Grants happen in a separate popup window, so the answer is stale the
        // moment focus comes back to this tab.
        staleTime: 0,
        refetchOnWindowFocus: true,
      }),
  },
};
