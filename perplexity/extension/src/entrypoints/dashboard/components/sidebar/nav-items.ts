import TablerPalette from "~icons/tabler/palette";
import TablerSettings from "~icons/tabler/settings";
import TablerStack2 from "~icons/tabler/stack-2";

export type NavItem = {
  icon: React.ElementType;
  label: string;
  path: string;
};

/**
 * Three destinations, no groups, no counts.
 *
 * Plugin categories used to live here as nine rows under three headings. They
 * are a filter, not a place, so they sit with the list they filter now and the
 * sidebar went back to being navigation. Release notes folded into About,
 * which is where you look when you want to know what this is.
 */
export const NAV_ITEMS: NavItem[] = [
  { icon: TablerStack2, label: "Plugins", path: "/plugins" },
  { icon: TablerPalette, label: "Themes", path: "/themes" },
  { icon: TablerSettings, label: "Settings", path: "/settings" },
];
