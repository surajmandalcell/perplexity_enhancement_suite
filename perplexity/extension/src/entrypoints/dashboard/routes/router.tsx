import { Suspense } from "react";
import { lazily } from "react-lazily";
import {
  createMemoryRouter,
  Outlet,
  Navigate,
  type RouteObject,
} from "react-router-dom";

import LoadingOverlay from "@/components/LoadingOverlay";
import Page from "@/entrypoints/dashboard/components/Page";
import { AboutPage } from "@/entrypoints/dashboard/routes/dashboard/pages/AboutPage";
import ErrorPage from "@/entrypoints/dashboard/routes/dashboard/pages/ErrorPage";
import NotFoundPage from "@/entrypoints/dashboard/routes/dashboard/pages/NotFoundPage";
import { pluginPageRoutes } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/routes";
import { ThemesPageRoutes } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/routes";

const { Dashboard } = lazily(
  () => import("@/entrypoints/dashboard/routes/dashboard/Dashboard"),
);

const { IndexPage: SettingsPage } = lazily(
  () =>
    import("@/entrypoints/dashboard/routes/dashboard/pages/settings/IndexPage"),
);

const { Onboarding } = lazily(
  () => import("@/entrypoints/dashboard/routes/onboarding"),
);

/**
 * A memory router, not a hash router: the dashboard renders inside the
 * Perplexity page now, and it must never touch the host page's URL.
 */
export function createDashboardRouter(initialRoute = "/plugins") {
  return createMemoryRouter(dashboardRoutes, {
    initialEntries: [initialRoute],
  });
}

const dashboardRoutes = [
  {
    path: "/",
    children: [
      {
        element: (
          <Suspense fallback={<LoadingOverlay />}>
            <Dashboard />
          </Suspense>
        ),
        children: [
          {
            path: "plugins/*",
            element: <Page title="Plugins" page={Outlet} />,
            children: pluginPageRoutes,
          },
          {
            path: "themes",
            children: ThemesPageRoutes,
          },
          {
            path: "about",
            element: <Page title="About" page={AboutPage} />,
          },
          {
            path: "settings",
            element: <Page title="Settings" page={SettingsPage} />,
          },
          {
            // A loader here would leave the very first render waiting on a
            // redirect, which is the state React Router wants a
            // HydrateFallback for. Redirecting in the element instead means
            // there is no pending work to fall back from.
            path: "",
            element: <Navigate to="/plugins" replace />,
          },
        ],
      },
      {
        path: "onboarding",
        element: (
          <Suspense fallback={<LoadingOverlay />}>
            <Page title="Onboarding" page={Onboarding} />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: <Page title="Not Found" page={NotFoundPage} />,
      },
    ],
    errorElement: <ErrorPage />,
    // The index route redirects through a loader, so the first render happens
    // with work still pending. Naming what to show for that frame is what
    // React Router was asking for; declaring hydrationData instead would tell
    // it the redirect had already run.
    HydrateFallback: LoadingOverlay,
  },
] satisfies RouteObject[];
