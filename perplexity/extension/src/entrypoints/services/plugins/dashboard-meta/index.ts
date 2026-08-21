import {
  PLUGIN_CATEGORIES,
  PLUGIN_TAGS,
} from "@/entrypoints/services/plugins/dashboard-meta/consts";
import type {
  PluginCategory,
  PluginTag,
} from "@/entrypoints/services/plugins/dashboard-meta/types";

export default class PluginDashboardMetaConsts {
  static get tags(): PluginTag {
    return PLUGIN_TAGS;
  }

  static get categories(): PluginCategory {
    return PLUGIN_CATEGORIES;
  }
}
