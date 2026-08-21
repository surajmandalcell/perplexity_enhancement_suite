import type {
  Middleware,
  MiddlewareNameBasedPriority,
} from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/_service/types";
import type { MiddlewareData } from "@/entrypoints/contexts/content-scripts/core-plugins/network-intercept/listeners.types";

export const csProxyServiceName = "networkInterceptService";

/** Sentinel returned by `skip()` / `stopPropagation()`; see executeMiddlewares. */
export const SKIP = "\u0000cplx:skip" as const;

export class NetworkInterceptMiddlewareManagerImpl {
  private static instance: NetworkInterceptMiddlewareManagerImpl =
    new NetworkInterceptMiddlewareManagerImpl();
  private middlewares: Middleware[] = [];

  overridesReady = false;

  private constructor() {}

  static getInstance(): NetworkInterceptMiddlewareManagerImpl {
    return NetworkInterceptMiddlewareManagerImpl.instance;
  }

  setOverridesReady(overridesReady: boolean): void {
    NetworkInterceptMiddlewareManagerImpl.instance.overridesReady =
      overridesReady;
  }

  addMiddleware(middleware: Middleware): void {
    if (this.middlewares.find((m) => m.id === middleware.id)) {
      throw new Error(`Middleware with id ${middleware.id} already exists`);
    }

    if (middleware.priority) {
      switch (middleware.priority.position) {
        case "first":
          this.middlewares.unshift(middleware);
          break;
        case "beforeId":
        case "afterId": {
          const index = this.middlewares.findIndex(
            (m) =>
              m.id === (middleware.priority as MiddlewareNameBasedPriority).id,
          );
          if (index !== -1) {
            this.middlewares.splice(
              middleware.priority.position === "beforeId" ? index : index + 1,
              0,
              middleware,
            );
          } else {
            this.middlewares.push(middleware);
          }
          break;
        }
        case "last":
        default:
          this.middlewares.push(middleware);
      }
    } else {
      this.middlewares.push(middleware);
    }
  }

  updateMiddleware(middleware: Middleware): void {
    this.removeMiddleware(middleware.id);
    this.addMiddleware(middleware);
  }

  removeMiddleware(middlewareId: string): void {
    this.middlewares = this.middlewares.filter(
      (middleware) => middleware.id !== middlewareId,
    );
  }

  getMiddlewares(): Middleware[] {
    return this.middlewares;
  }

  async executeMiddlewares<T extends MiddlewareData>({
    data,
  }: {
    data: T;
  }): Promise<T | null> {
    let currentData = { ...data };

    for (const middleware of this.middlewares) {
      // Held on an object because the flag is set from a closure the compiler
      // cannot follow. `stopPropagation` is declared to return `never`, so a
      // middleware may call it without returning it.
      const control = { stopped: false };

      try {
        const newData = await middleware.middlewareFn({
          data: currentData,
          stopPropagation: (newPayloadData) => {
            if (newPayloadData != null) {
              currentData = this.updatePayload(currentData, newPayloadData);
            }
            control.stopped = true;
            return SKIP as never;
          },
          skip: () => SKIP as never,
          removeMiddleware: () => this.removeMiddleware(middleware.id),
        });

        if (control.stopped) break;

        // `skip()` is the common path: it runs for every middleware that does
        // not care about this event. Returning a sentinel keeps it free --
        // throwing built a stack trace per middleware per SSE event.
        if (newData === SKIP) continue;

        currentData = this.updatePayload(currentData, newData);
      } catch (error: unknown) {
        console.error(
          `[NetworkInterceptMiddlewareManager] \`${middleware.id}\` failed`,
          error,
        );
      }
    }

    return currentData;
  }

  private updatePayload<T extends MiddlewareData>(
    currentData: T,
    newData: string,
  ): T {
    if (
      currentData.type === "networkIntercept:beaconEvent" &&
      currentData.event === "response"
    ) {
      return currentData;
    }

    return {
      ...currentData,
      payload: {
        ...currentData.payload,
        data: newData,
      },
    };
  }
}

export type NetworkInterceptMiddlewareManager =
  NetworkInterceptMiddlewareManagerImpl;
