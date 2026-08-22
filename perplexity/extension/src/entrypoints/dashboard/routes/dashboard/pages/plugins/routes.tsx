import type { RouteObject } from "react-router-dom";

import IndexPage from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/IndexPage";

export const pluginPageRoutes: RouteObject[] = [
  {
    path: "",
    element: <IndexPage />,
  },
];
