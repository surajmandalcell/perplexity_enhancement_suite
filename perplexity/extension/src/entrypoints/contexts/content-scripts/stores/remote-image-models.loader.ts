import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { PplxImageModelsService } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-image-models";
import type { ImageModel } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-image-models/types";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "cache:imageModels": ImageModel[];
  }
}

export default function () {
  AsyncLoaderRegistry.register({
    id: "cache:imageModels",
    dependencies: ["cache:pluginsEnableStates"],
    loader: async ({ "cache:pluginsEnableStates": pluginsEnableStates }) => {
      const localModels =
        PplxImageModelsService.localModels as unknown as ImageModel[];

      if (!pluginsEnableStates["imageGenModelSelector"]) return localModels;

      const data = PplxImageModelsService.inlineQueryFn();

      PplxImageModelsService.allModels = data;

      return data;
    },
  });
}
