let executed: Promise<void> | undefined;

/**
 * Plugin settings UIs. These are only reachable from the settings overlay, so
 * they stay out of the content-script boot path and load the first time the
 * overlay opens. Repeat calls reuse the same promise.
 */
export function executeDashboardLoaders(): Promise<void> {
  executed ??= run();

  return executed;
}

async function run(): Promise<void> {
  const loaders = import.meta.glob(
    [
      "@/{plugins,entrypoints}/**/opt-loader.*",
      "@/{plugins,entrypoints}/**/*.opt-loader.*",
    ],
    {
      eager: false,
    },
  ) as Record<string, () => Promise<Record<string, unknown>>>;

  await Promise.all(
    Object.entries(loaders).map(async ([path, importModule]) => {
      try {
        const module = await importModule();
        await (module.default as () => void | Promise<void>)();
      } catch (error) {
        console.error(
          `[DASHBOARD-LOADER MODULE EXECUTION ERROR] ${path}:`,
          error,
        );
      }
    }),
  );
}
