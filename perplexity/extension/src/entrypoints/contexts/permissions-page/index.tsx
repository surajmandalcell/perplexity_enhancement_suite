/**
 * `chrome.permissions.request` is not exposed to content scripts and needs a
 * user gesture, so the settings overlay hands the grant flow to this page.
 * It is a one-shot prompt host, not a settings page.
 */
import "@/assets/index.css";
import "@/assets/extension.css";

import { Suspense } from "react";
import ReactDOM from "react-dom/client";

import PermissionsPage from "@/entrypoints/contexts/permissions-page/PermissionsPage";

$("html").attr(
  "data-color-scheme",
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
);

ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
  <Suspense fallback={null}>
    <PermissionsPage />
  </Suspense>,
);
