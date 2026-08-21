import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";

import LoadingOverlay from "@/components/LoadingOverlay";
import DesktopSidebarWrapper from "@/entrypoints/dashboard/components/sidebar/DesktopWrapper";
import MobileSidebarWrapper from "@/entrypoints/dashboard/components/sidebar/MobileWrapper";
import Sidebar from "@/entrypoints/dashboard/components/sidebar/Sidebar";
import { useViewport } from "@/hooks/useViewport";

export function Dashboard() {
  const { isMobile } = useViewport();
  const location = useLocation();
  const SidebarWrapper = isMobile
    ? MobileSidebarWrapper
    : DesktopSidebarWrapper;

  return (
    <div className="x:flex x:h-full x:min-h-0 x:bg-background">
      <SidebarWrapper>
        <Sidebar />
      </SidebarWrapper>

      {/* The panel owns the scroll, not the page: min-h-0 lets this flex child
          shrink so overflow lands here instead of on the host document. */}
      <main className="x:min-h-0 x:flex-1 x:overflow-y-auto">
        {/* The close button floats at the panel's top right. Clearing it with
            a right gutter left an empty column down the whole page, so the
            clearance is at the top only and the sides stay even. */}
        <div className="x:mx-auto x:w-full x:max-w-[860px] x:px-5 x:pt-11 x:pb-6 x:max-md:pt-16">
          {/* Keyed on the route so the entrance replays per navigation. */}
          <div key={location.pathname} className="cplx-route">
            <Suspense fallback={<LoadingOverlay />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
