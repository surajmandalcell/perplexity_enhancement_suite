import { subscribeWithSelector } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";
import { mutative } from "zustand-mutative";

/** Keep in step with --cplx-overlay-duration in styles.css. */
export const OVERLAY_EXIT_DURATION_MS = 260;

type SettingsOverlayStore = {
  isOpen: boolean;
  /** True while the panel is sliding out; it must stay mounted until it lands. */
  isExiting: boolean;
  /** Route the panel jumps to on the next open. Consumed once, then cleared. */
  pendingRoute: string | null;
  open: (route?: string) => void;
  close: () => void;
  toggle: (route?: string) => void;
  consumePendingRoute: () => string | null;
};

let exitTimeout: ReturnType<typeof setTimeout> | undefined;

export const settingsOverlayStore =
  createWithEqualityFn<SettingsOverlayStore>()(
    subscribeWithSelector(
      mutative(
        (set, get): SettingsOverlayStore => ({
          isOpen: false,
          isExiting: false,
          pendingRoute: null,

          open: (route) => {
            clearTimeout(exitTimeout);

            set((draft) => {
              draft.isOpen = true;
              draft.isExiting = false;
              if (route != null) draft.pendingRoute = route;
            });
          },

          // The exit timer lives here rather than in an effect: the component
          // then derives everything it renders and owns no animation state.
          close: () => {
            if (!get().isOpen) return;

            set((draft) => {
              draft.isOpen = false;
              draft.isExiting = true;
            });

            clearTimeout(exitTimeout);
            exitTimeout = setTimeout(() => {
              set((draft) => {
                draft.isExiting = false;
              });
            }, OVERLAY_EXIT_DURATION_MS);
          },

          toggle: (route) => {
            if (get().isOpen) {
              get().close();
              return;
            }

            get().open(route);
          },

          consumePendingRoute: () => {
            const route = get().pendingRoute;

            if (route != null) {
              set((draft) => {
                draft.pendingRoute = null;
              });
            }

            return route;
          },
        }),
      ),
    ),
  );

export const useSettingsOverlayStore = settingsOverlayStore;

export function openSettingsOverlay(route?: string) {
  settingsOverlayStore.getState().open(route);
}

export function closeSettingsOverlay() {
  settingsOverlayStore.getState().close();
}
