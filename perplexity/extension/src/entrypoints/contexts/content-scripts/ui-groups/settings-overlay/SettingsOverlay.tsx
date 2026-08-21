import { QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";

import LoadingOverlay from "@/components/LoadingOverlay";
import { Portal } from "@/components/ui/portal";
import { persistentQueryClient } from "@/entrypoints/contexts/content-scripts/services/persistent-query-client";
import {
  settingsOverlayStore,
  useSettingsOverlayStore,
} from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/store";
import overlayCss from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/styles.css?inline";
import { createDashboardRouter } from "@/entrypoints/dashboard/routes/router";
import { executeDashboardLoaders } from "@/entrypoints/registries/context-loaders/dashboard-loaders";
import { useInsertCss } from "@/hooks/useInsertCss";

import TablerX from "~icons/tabler/x";

export default function SettingsOverlay() {
  const isOpen = useSettingsOverlayStore((store) => store.isOpen);
  const isExiting = useSettingsOverlayStore((store) => store.isExiting);
  const close = useSettingsOverlayStore((store) => store.close);

  useInsertCss({ css: overlayCss, id: "cplx-settings-overlay" });

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== Key.Escape) return;

      event.preventDefault();
      event.stopPropagation();
      close();
    };

    // Capture phase: Perplexity's own handlers must not swallow Escape first.
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [isOpen, close]);

  // Mounting is derived, never stored: the store owns the exit timer, so the
  // enter animation can come from CSS `@starting-style` instead of an effect.
  if (!isOpen && !isExiting) return null;

  return (
    <Portal>
      <div
        data-cplx-settings-overlay=""
        data-state={isOpen ? "open" : "closed"}
      >
        <button
          type="button"
          aria-label="Close settings"
          className="cplx-overlay-backdrop"
          onClick={close}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Perplexity Enhancement Suite settings"
          className="cplx-overlay-panel"
        >
          <button
            type="button"
            aria-label="Close settings"
            className="cplx-overlay-close"
            onClick={close}
          >
            <TablerX className="x:size-4" />
          </button>

          <Suspense fallback={<LoadingOverlay />}>
            <DashboardHost />
          </Suspense>
        </aside>
      </div>
    </Portal>
  );
}

function DashboardHost() {
  // Plugin settings UIs register through side-effecting loaders; suspend the
  // first open until they are in, then the cached promise resolves instantly.
  use(executeDashboardLoaders());

  const [router] = useState(() =>
    createDashboardRouter(
      settingsOverlayStore.getState().consumePendingRoute() ?? "/plugins",
    ),
  );

  return (
    <div className="x:min-h-0 x:flex-1 x:overflow-hidden">
      <QueryClientProvider client={persistentQueryClient.queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </div>
  );
}
