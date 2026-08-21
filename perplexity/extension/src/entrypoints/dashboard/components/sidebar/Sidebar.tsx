import { NavLink, useLocation } from "react-router-dom";

import { PROJECT } from "@/components/Credits";
import Logo from "@/components/icons/Logo";
import {
  getNavGroups,
  type NavItem,
} from "@/entrypoints/dashboard/components/sidebar/nav-items";
import Version from "@/entrypoints/dashboard/components/sidebar/Version";
import { useFilteredPluginCategories } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilteredPluginCategories";
import { useFilteredPlugins } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/useFilteredPlugins";

import TablerBrandGithub from "~icons/tabler/brand-github";

function NavRow({
  item,
  count,
  isActive,
}: {
  item: NavItem;
  count?: number;
  isActive: boolean;
}) {
  const { icon: Icon, label, path } = item;

  return (
    <NavLink
      to={path}
      data-active={isActive}
      className={cn(
        "x:flex x:items-center x:gap-2 x:rounded-lg x:px-2 x:py-[5px] x:text-[13px]",
        "x:transition-colors x:duration-150",
        isActive
          ? // Darwin marks the current item with a tinted fill and a coloured
            // label, not a rail or a heavy background.
            "x:bg-[rgb(59_130_246/0.1)] x:font-medium x:text-primary"
          : "x:text-[var(--dw-text-secondary)] x:hover:bg-[rgb(0_0_0/0.04)]",
      )}
    >
      {Icon != null && (
        <Icon
          className={cn(
            "x:size-4 x:shrink-0",
            isActive ? "x:text-primary" : "x:text-[var(--dw-text-quaternary)]",
          )}
        />
      )}
      <span className="x:truncate">{label}</span>
      {count != null && (
        <span
          className={cn(
            "x:ml-auto x:shrink-0 x:font-mono x:text-[11px] x:tabular-nums",
            isActive
              ? "x:text-primary/70"
              : "x:text-[var(--dw-text-quaternary)]",
          )}
        >
          {count}
        </span>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const location = useLocation();

  const groups = getNavGroups();

  // Counts come from the unfiltered set on purpose: the sidebar reports what
  // exists, not what survived the current search.
  const allPluginIds = useFilteredPlugins({
    searchTerm: "",
    selectedTags: [],
    excludeTags: [],
    categories: [],
  });
  const pluginsByCategory = useFilteredPluginCategories({
    filteredPluginIds: allPluginIds,
  });

  const activeCategory = new URLSearchParams(location.search).get("categories");

  const isItemActive = (item: NavItem) => {
    const [pathname] = item.path.split("?");

    if (location.pathname !== pathname) return false;
    if (pathname !== "/plugins") return true;

    // "All plugins" and every category entry share one pathname.
    return (item.category ?? null) === activeCategory;
  };

  return (
    <div className="x:flex x:h-full x:min-h-0 x:flex-col x:bg-[var(--dw-bg-elevated)]">
      <div className="x:flex x:items-center x:gap-2.5 x:px-3 x:py-3">
        <Logo className="x:size-[22px] x:shrink-0" />
        <div className="x:flex x:min-w-0 x:flex-col x:leading-tight">
          <span className="x:truncate x:text-[13px] x:font-semibold x:tracking-[-0.01em]">
            Enhancement Suite
          </span>
          <Version />
        </div>
      </div>

      <nav className="x:flex x:min-h-0 x:flex-1 x:flex-col x:gap-4 x:overflow-y-auto x:px-2 x:pb-3">
        {groups.map((group) => (
          <div key={group.label} className="x:flex x:flex-col x:gap-0.5">
            <div className="x:px-2 x:pb-1 x:text-[10px] x:font-semibold x:tracking-[0.06em] x:text-[var(--dw-text-quaternary)] x:uppercase">
              {group.label}
            </div>
            {group.items.map((item) => {
              const count = item.category
                ? (pluginsByCategory[item.category]?.length ?? 0)
                : item.path === "/plugins"
                  ? allPluginIds.length
                  : undefined;

              // A category with nothing in it is a dead end, not a destination.
              if (item.category && count === 0) return null;

              return (
                <NavRow
                  key={item.path}
                  item={item}
                  isActive={isItemActive(item)}
                  count={count}
                />
              );
            })}
          </div>
        ))}
      </nav>

      <div className="x:shrink-0 x:p-2">
        <a
          href={PROJECT.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="x:flex x:w-full x:items-center x:gap-2 x:rounded-lg x:px-2 x:py-1.5 x:text-[11px] x:text-[var(--dw-text-tertiary)] x:transition-colors x:hover:bg-[rgb(0_0_0/0.04)] x:hover:text-foreground"
        >
          <TablerBrandGithub className="x:size-3.5 x:shrink-0" />
          <span className="x:truncate">{PROJECT.repoOwner}</span>
        </a>
      </div>
    </div>
  );
}
