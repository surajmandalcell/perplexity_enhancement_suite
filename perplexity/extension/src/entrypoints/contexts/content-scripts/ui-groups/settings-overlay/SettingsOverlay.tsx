import { QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";

import LoadingOverlay from "@/components/LoadingOverlay";
import { Portal, PortalContainerProvider } from "@/components/ui/portal";
import { persistentQueryClient } from "@/entrypoints/contexts/content-scripts/services/persistent-query-client";
import {
  loadLastRoute,
  saveLastRoute,
} from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/last-route";
import {
  settingsOverlayStore,
  useSettingsOverlayStore,
} from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/store";
import overlayCss from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/styles.css?inline";
import {
  applyUiScale,
  refreshPageZoom,
  watchPageZoom,
} from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/ui-scale";
import { createDashboardRouter } from "@/entrypoints/dashboard/routes/router";
import useSettings from "@/entrypoints/hooks/useSettings";
import { executeDashboardLoaders } from "@/entrypoints/registries/context-loaders/dashboard-loaders";
import { settingsStorage as uiScaleStorage } from "@/entrypoints/services/features/ui-scale/settings";
import { useInsertCss } from "@/hooks/useInsertCss";

import TablerX from "~icons/tabler/x";

export default function SettingsOverlay() {
  // Ark portals need a live node, so this is state rather than a ref: the
  // first render has nothing to hand down, the second has the host.
  const [portalHost, setPortalHost] = useState<HTMLDivElement | null>(null);
  const [overlayRoot, setOverlayRoot] = useState<HTMLDivElement | null>(null);
  const { settings: uiScale } = useSettings(uiScaleStorage);
  const isOpen = useSettingsOverlayStore((store) => store.isOpen);
  const isExiting = useSettingsOverlayStore((store) => store.isExiting);
  const close = useSettingsOverlayStore((store) => store.close);

  useInsertCss({ css: overlayCss, id: "cplx-settings-overlay" });

  // The host's zoom and root font size both leak into the panel's sizing, so
  // re-measure whenever the panel opens and while it stays open.
  useEffect(() => {
    if (!overlayRoot || !isOpen) return;

    const scale = uiScale / 100;
    const sync = () => applyUiScale(overlayRoot, scale);

    sync();
    void refreshPageZoom().then(sync);

    const stopWatching = watchPageZoom(sync);
    window.addEventListener("resize", sync);

    return () => {
      stopWatching();
      window.removeEventListener("resize", sync);
    };
  }, [overlayRoot, isOpen, uiScale]);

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
        ref={setOverlayRoot}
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

          <PortalContainerProvider value={portalHost}>
            <Suspense fallback={<LoadingOverlay />}>
              <DashboardHost />
            </Suspense>
          </PortalContainerProvider>
        </aside>

        {/* Popovers, dialogs and selects raised by the panel mount here, so
            they stay inside the overlay's token scope and above its panel. */}
        <div ref={setPortalHost} className="cplx-overlay-portal" />
      </div>
    </Portal>
  );
}

function DashboardHost() {
  // Plugin settings UIs register through side-effecting loaders; suspend the
  // first open until they are in, then the cached promise resolves instantly.
  use(executeDashboardLoaders());
  // Reopening lands where the last visit left off. Suspending on the read is
  // free here because the loaders above already suspend the same boundary.
  const lastRoute = use(loadLastRoute());

  const [router] = useState(() =>
    createDashboardRouter(
      settingsOverlayStore.getState().consumePendingRoute() ?? lastRoute,
    ),
  );

  useEffect(
    () =>
      router.subscribe((state) => {
        saveLastRoute(state.location.pathname);
      }),
    [router],
  );

  return (
    <div className="x:min-h-0 x:flex-1 x:overflow-hidden">
      <QueryClientProvider client={persistentQueryClient.queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </div>
  );
}
