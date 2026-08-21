import {
  internalSearchStatesStatesFiberPathResourceConfig,
  internalSearchStatesValidateFiberPathResourceConfig,
} from "@/entrypoints/contexts/content-scripts/core-plugins/dom-observers/internal-search-states/remote-resources/index.remote-resources";
import { getVersionedRemoteResource } from "@/entrypoints/services/externals/cplx-api/versioned-remote-resources/utils";

export const [
  remoteInternalSearchStatesValidateFiberPathStr,
  remoteInternalSearchStatesStatesFiberPathStr,
] = await Promise.all([
  getVersionedRemoteResource(
    internalSearchStatesValidateFiberPathResourceConfig,
  ),
  getVersionedRemoteResource(internalSearchStatesStatesFiberPathResourceConfig),
]);
