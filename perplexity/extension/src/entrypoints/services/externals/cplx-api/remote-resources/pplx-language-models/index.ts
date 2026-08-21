import { queryOptions } from "@tanstack/react-query";

import { pplxLocalLanguageModels } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/defaults";
import { LanguageModelIcons } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/icons";
import { pplxLanguageModelsResourceConfig } from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/index.remote-resources";
import {
  type LanguageModel,
  type LanguageModelsList,
} from "@/entrypoints/services/externals/cplx-api/remote-resources/pplx-language-models/types";
import { getRemoteResource } from "@/entrypoints/services/externals/cplx-api/remote-resources/utils";

export class PplxLanguageModelsService {
  static get query() {
    return queryOptions({
      queryKey: ["cplxApi", "languageModels"] as const,
      queryFn: () => getRemoteResource(pplxLanguageModelsResourceConfig),
    });
  }

  static inlineQueryFn() {
    return getRemoteResource(pplxLanguageModelsResourceConfig);
  }

  static localModels: LanguageModelsList =
    pplxLocalLanguageModels as unknown as LanguageModelsList;

  static allModels: LanguageModelsList = PplxLanguageModelsService.localModels;

  static allModelsFlat: LanguageModel[] = Object.values(
    PplxLanguageModelsService.allModels,
  ).flat();

  static icons = LanguageModelIcons;
}
