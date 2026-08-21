import {
  createHashRouter as createHashRouterReactRouterDom,
  RouterProvider,
  type RouteObject,
} from "react-router-dom";
import { create, useStore } from "zustand";
import { mutative } from "zustand-mutative";

import { csUiMount } from "@/entrypoints/contexts/content-scripts/ui-groups/_root/CsUiRoot";

type HashRouterRoutesRegistry = {
  routes: Map<string, RouteObject>;
  add: ({ id, route }: { id: string; route: RouteObject }) => void;
  remove: ({ id }: { id: string }) => void;
};

const hashRouterRoutesRegistry = create<HashRouterRoutesRegistry>()(
  mutative((set) => ({
    routes: new Map(),
    add: ({ id, route }) =>
      set((draft) => {
        draft.routes.set(id, route);
      }),
    remove: ({ id }) =>
      set((draft) => {
        draft.routes.delete(id);
      }),
  })),
);

export function registerHashRouterRoute(params: {
  id: string;
  route: RouteObject;
}) {
  hashRouterRoutesRegistry.getState().add(params);
}

function HashRouter() {
  const routes = useStore(hashRouterRoutesRegistry, (state) => state.routes);

  // Rebuilt only when a plugin registers a route. Building it in the render
  // body made a new router on every store change, which threw away the
  // router's own state each time.
  const router = useMemo(
    () =>
      createHashRouterReactRouterDom([
        {
          path: "/",
          element: null,
          children: Array.from(routes.values()),
          errorElement: null,
          // These routes are mount points, not screens: they render nothing
          // of their own. Saying so explicitly is what React Router asks for
          // during the frame before it has initialised.
          HydrateFallback: () => null,
        },
        {
          path: "*",
          element: null,
          errorElement: null,
        },
      ]),
    [routes],
  );

  return <RouterProvider router={router} />;
}

export default function () {
  csUiMount({ id: "corePlugin:hashRouter", component: <HashRouter /> });
}
