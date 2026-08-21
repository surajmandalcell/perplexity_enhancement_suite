import { type ComponentProps } from "react";
import { NavLink, useMatch } from "react-router-dom";

import { PROJECT } from "@/components/Credits";
import Logo from "@/components/icons/Logo";
import { type NavItem } from "@/entrypoints/dashboard/components/sidebar/nav-items";
import { useOptionsPageSidebarStore } from "@/entrypoints/dashboard/components/sidebar/store";
import Version from "@/entrypoints/dashboard/components/sidebar/Version";

import TablerBrandGithub from "~icons/tabler/brand-github";
import TablerChevronDown from "~icons/tabler/chevron-down";
import TablerChevronRight from "~icons/tabler/chevron-right";

const NavItemComponent = ({
  item,
  navItemProps,
}: {
  item: NavItem;
  navItemProps?: ComponentProps<"a">;
}) => {
  const { icon: Icon, label, path, children, expanded: defaultExpanded } = item;
  const [expanded, setExpanded] = useState(defaultExpanded || false);
  const hasChildren = children && children.length > 0;

  const isActiveEnd = useMatch({
    path: path,
    end: true,
  });

  // One source of truth. NavLink's `isActive` render prop and this `useMatch`
  // disagreed, which left the active rail on whichever item rendered first.
  const isActive = isActiveEnd != null;

  return (
    <div className="x:flex x:flex-col">
      <div className="x:flex x:w-full">
        <NavLink
          to={path}
          {...navItemProps}
          data-active-end={isActive}
          className={cn(
            "x:group x:relative x:mb-0.5 x:flex x:flex-1 x:items-center x:gap-2.5 x:rounded-lg x:px-2.5 x:py-1.5 x:text-[13px] x:font-medium",
            "x:transition-colors x:duration-150",
            // The rail is always laid out and scales in, so it slides rather
            // than pops, and there is no height class for tailwind-merge to
            // resolve between states.
            "x:before:absolute x:before:top-1/2 x:before:left-0 x:before:h-4 x:before:w-[3px] x:before:-translate-y-1/2 x:before:scale-y-0 x:before:rounded-full x:before:bg-primary x:before:transition-[scale] x:before:duration-200 x:before:content-['']",
            isActive
              ? "x:bg-foreground-subtle x:text-foreground x:before:scale-y-100"
              : "x:text-muted-foreground x:hover:bg-foreground-subtle/60 x:hover:text-foreground",
            navItemProps?.className,
          )}
        >
          {Icon != null && <Icon className="x:size-4 x:shrink-0" />}
          <span className="x:truncate">{label}</span>
          {hasChildren && (
            <button
              type="button"
              aria-label={expanded ? `Collapse ${label}` : `Expand ${label}`}
              className="x:ml-auto x:text-muted-foreground x:hover:text-foreground"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setExpanded(!expanded);
              }}
            >
              {expanded ? (
                <TablerChevronDown className="x:size-4" />
              ) : (
                <TablerChevronRight className="x:size-4" />
              )}
            </button>
          )}
        </NavLink>
      </div>
      {hasChildren && expanded && (
        <div className="x:mb-1 x:ml-5 x:border-l x:border-border/50 x:pl-1">
          {children.map((child) => (
            <NavItemComponent
              key={child.path}
              item={child}
              navItemProps={{
                className:
                  "x:font-normal x:py-1 x:before:hidden x:data-[active-end=true]:text-foreground",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default function Sidebar() {
  const navItems = useOptionsPageSidebarStore((store) => store.navItems);

  return (
    <div className="x:flex x:h-full x:min-h-0 x:flex-col">
      <div className="x:flex x:items-center x:gap-2.5 x:px-3 x:py-3">
        <Logo className="x:size-6 x:shrink-0 x:text-foreground" />
        <div className="x:flex x:min-w-0 x:flex-col x:leading-tight">
          <span className="x:truncate x:text-sm x:font-semibold">
            Enhancement Suite
          </span>
          <Version />
        </div>
      </div>

      <nav className="x:min-h-0 x:flex-1 x:overflow-y-auto x:px-2 x:pb-2">
        {navItems.map((item) => (
          <NavItemComponent key={item.path} item={item} />
        ))}
      </nav>

      <div className="x:shrink-0 x:border-t x:border-border/50 x:p-3">
        <a
          href={PROJECT.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="x:flex x:w-full x:items-center x:gap-2.5 x:rounded-lg x:px-2 x:py-1.5 x:text-xs x:text-muted-foreground x:transition-colors x:hover:bg-foreground-subtle x:hover:text-foreground"
        >
          <TablerBrandGithub className="x:size-4 x:shrink-0" />
          <div className="x:flex x:min-w-0 x:flex-col x:leading-tight">
            <span className="x:truncate x:font-medium">{PROJECT.repoName}</span>
            <span className="x:truncate x:opacity-70">{PROJECT.repoOwner}</span>
          </div>
        </a>
      </div>
    </div>
  );
}
