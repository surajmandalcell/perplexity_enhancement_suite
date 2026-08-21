import { NavLink, useLocation } from "react-router-dom";

import Logo from "@/components/icons/Logo";
import { NAV_ITEMS } from "@/entrypoints/dashboard/components/sidebar/nav-items";
import Version from "@/entrypoints/dashboard/components/sidebar/Version";

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="x:flex x:h-full x:min-h-0 x:flex-col x:bg-[var(--dw-bg-elevated)]">
      <div className="x:flex x:items-center x:gap-2.5 x:px-3 x:py-3.5">
        <Logo className="x:size-[22px] x:shrink-0" />
        <span className="x:truncate x:text-[13px] x:font-semibold x:tracking-[-0.01em]">
          Enhancement Suite
        </span>
      </div>

      <nav className="x:flex x:min-h-0 x:flex-1 x:flex-col x:gap-0.5 x:overflow-y-auto x:px-2">
        {NAV_ITEMS.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;

          return (
            <NavLink
              key={path}
              to={path}
              data-active={isActive}
              className={cn(
                "x:flex x:items-center x:gap-2.5 x:rounded-lg x:px-2 x:py-1.5 x:text-[13px]",
                "x:transition-colors x:duration-150",
                isActive
                  ? "x:bg-[rgb(59_130_246/0.1)] x:font-medium x:text-primary"
                  : "x:text-[var(--dw-text-secondary)] x:hover:bg-[rgb(0_0_0/0.04)]",
              )}
            >
              <Icon
                className={cn(
                  "x:size-4 x:shrink-0",
                  isActive
                    ? "x:text-primary"
                    : "x:text-[var(--dw-text-quaternary)]",
                )}
              />
              <span className="x:truncate">{label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Version and About are reference, not navigation. They sit out of the
          way rather than taking a row each in the list. */}
      <div className="x:flex x:shrink-0 x:items-center x:gap-1.5 x:px-3 x:py-3 x:text-[11px] x:text-[var(--dw-text-quaternary)]">
        <Version />
        <span aria-hidden>·</span>
        <NavLink
          to="/about"
          data-active={location.pathname === "/about"}
          className="x:rounded x:transition-colors x:hover:text-foreground x:data-[active=true]:text-primary"
        >
          About
        </NavLink>
      </div>
    </div>
  );
}
