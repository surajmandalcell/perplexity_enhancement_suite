import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";
import type { PluginCategoryKey } from "@/entrypoints/services/plugins/dashboard-meta/types";

import TablerAdjustments from "~icons/tabler/adjustments";
import TablerFileText from "~icons/tabler/file-text";
import TablerInfoCircle from "~icons/tabler/info-circle";
import TablerLayoutSidebar from "~icons/tabler/layout-sidebar";
import TablerMessage from "~icons/tabler/message";
import TablerPalette from "~icons/tabler/palette";
import TablerSettings from "~icons/tabler/settings";
import TablerSparkles from "~icons/tabler/sparkles";
import TablerStack2 from "~icons/tabler/stack-2";

export type NavItem = {
  icon?: React.ElementType;
  label: string;
  /** Path with search params, matched against location for the active state. */
  path: string;
  /** Plugin category this entry filters to, when it is one. */
  category?: PluginCategoryKey;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/**
 * Plugin categories double as navigation. There are 20+ plugins and scrolling
 * one long list to reach the thread section was the slowest thing in here.
 */
const CATEGORY_ICONS: Partial<Record<PluginCategoryKey, React.ElementType>> = {
  featured: TablerSparkles,
  thread: TablerMessage,
  queryBox: TablerAdjustments,
  sidebar: TablerLayoutSidebar,
  misc: TablerStack2,
};

/** Shorter than the dashboard labels, which are written as descriptions. */
const CATEGORY_NAV_LABELS: Partial<Record<PluginCategoryKey, string>> = {
  thread: "Thread",
  queryBox: "Query box",
  sidebar: "Sidebar",
  misc: "Miscellaneous",
};

export function getNavGroups(): NavGroup[] {
  const categories = Object.keys(
    PluginDashboardMetaConsts.categories,
  ) as PluginCategoryKey[];

  return [
    {
      label: "Plugins",
      items: [
        { icon: TablerStack2, label: "All plugins", path: "/plugins" },
        ...categories.map((category) => ({
          icon: CATEGORY_ICONS[category],
          label:
            CATEGORY_NAV_LABELS[category] ??
            PluginDashboardMetaConsts.categories[category]?.label ??
            category,
          path: `/plugins?categories=${category}`,
          category,
        })),
      ],
    },
    {
      label: "Extension",
      items: [
        { icon: TablerPalette, label: "Themes", path: "/themes" },
        { icon: TablerSettings, label: "Settings", path: "/settings" },
      ],
    },
    {
      label: "About",
      items: [
        {
          icon: TablerFileText,
          label: "Release notes",
          path: "/release-notes",
        },
        { icon: TablerInfoCircle, label: "About", path: "/about" },
      ],
    },
  ];
}
