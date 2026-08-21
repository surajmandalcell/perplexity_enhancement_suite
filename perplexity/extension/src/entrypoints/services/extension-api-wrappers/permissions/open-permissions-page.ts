const PERMISSIONS_PAGE_PATH =
  "src/entrypoints/contexts/permissions-page/permissions.html";

/**
 * `chrome.permissions.request` needs a user gesture on an extension page, and
 * content scripts have no access to the API at all. A small popup window is
 * the only route from the in-page settings overlay.
 */
export function openPermissionsPage() {
  window.open(
    chrome.runtime.getURL(PERMISSIONS_PAGE_PATH),
    "cplx-permissions",
    "popup,width=520,height=560",
  );
}
