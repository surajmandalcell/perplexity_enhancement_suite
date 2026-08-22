import { storage } from "@wxt-dev/storage";

export const DEFAULT_ROUTE = "/plugins";

const lastRouteStorage = storage.defineItem<string>("local:misc:lastRoute", {
  fallback: DEFAULT_ROUTE,
});

/**
 * The panel reopens far more often than the route changes, so the read happens
 * once per page and every reopen reads the resolved promise. Keeping the cache
 * here rather than in the store means the value cannot be half-written: a
 * navigation replaces the promise and the write goes out in the same tick.
 */
let cached: Promise<string> | undefined;

export function loadLastRoute() {
  cached ??= lastRouteStorage.getValue();
  return cached;
}

export function saveLastRoute(route: string) {
  cached = Promise.resolve(route);
  void lastRouteStorage.setValue(route);
}
