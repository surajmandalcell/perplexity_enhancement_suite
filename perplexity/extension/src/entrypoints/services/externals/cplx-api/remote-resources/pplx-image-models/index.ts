import { queryOptions } from "@tanstack/react-query";

import { pplxLocalImageModels } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-image-models/defaults";
import { imageModelIcons } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-image-models/icons";
import { pplxImageModelsResourceConfig } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-image-models/index.remote-resources";
import type { ImageModel } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-image-models/types";
import { getRemoteResource } from "@/entrypoints/services/externals/cplx-api/remote-resources/utils";

export class PplxImageModelsService {
  static get query() {
    return queryOptions({
      queryKey: ["cplxApi", "imageModels"] as const,
      queryFn: () => getRemoteResource(pplxImageModelsResourceConfig),
    });
  }

  static inlineQueryFn() {
    return getRemoteResource(pplxImageModelsResourceConfig);
  }

  static localModels = pplxLocalImageModels;

  static allModels: ImageModel[] = [...PplxImageModelsService.localModels];

  static icons = imageModelIcons;
}
