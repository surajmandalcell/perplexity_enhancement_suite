import { Portal as ArkPortal } from "@ark-ui/react/portal";
import type React from "react";

/**
 * Where portalled content lands when a caller does not name a container.
 *
 * The settings overlay is a scoped surface: its tokens, its reset and its
 * z-index all hang off `[data-cplx-settings-overlay]`. Portalling to the
 * content script root instead put popovers, dialogs and selects outside that
 * subtree, where they inherited no tokens and sat under the panel. Anything
 * rendered from inside the panel provides its own host through this context.
 */
const PortalContainerContext = createContext<HTMLElement | null>(null);

export const PortalContainerProvider = PortalContainerContext.Provider;

type PortalProps = {
  children: React.ReactNode;
  container?: HTMLElement | null;
};

export function Portal({ children, container }: PortalProps) {
  const scopedContainer = useContext(PortalContainerContext);

  if (container !== undefined && !document.contains(container)) return null;

  const target =
    container ?? scopedContainer ?? $("#complexity-root")[0] ?? $("#app")[0]!;

  return <ArkPortal container={{ current: target }}>{children}</ArkPortal>;
}
