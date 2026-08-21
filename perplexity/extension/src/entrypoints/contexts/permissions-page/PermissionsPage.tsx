import { manifest } from "@/manifest";

import TablerCheck from "~icons/tabler/check";

const OPTIONAL_PERMISSIONS = manifest.optional_permissions;

const RATIONALES: Record<string, string> = {
  webNavigation:
    "Applies your theme and sidebar styles before the page paints, so nothing jumps around while Perplexity loads. It is never used to read your browsing history.",
};

/** Read once up front; `use` suspends until Chrome answers. */
const initialPermissions = chrome.permissions
  .getAll()
  .then((current) => current.permissions ?? []);

export default function PermissionsPage() {
  const [granted, setGranted] = useState<string[] | null>(null);

  const current = granted ?? use(initialPermissions);

  const refresh = async () => {
    const next = await chrome.permissions.getAll();
    setGranted(next.permissions ?? []);
  };

  return (
    <main className="x:mx-auto x:flex x:min-h-dvh x:w-full x:max-w-xl x:flex-col x:gap-6 x:p-8">
      <header className="x:flex x:flex-col x:gap-2">
        <h1 className="x:text-xl x:font-semibold">Optional permissions</h1>
        <p className="x:text-sm x:text-muted-foreground">
          Everything here is off until you turn it on, and you can turn it back
          off at any time.
        </p>
      </header>

      <div className="x:flex x:flex-col x:gap-3">
        {OPTIONAL_PERMISSIONS.map((permission) => {
          const isGranted = current.includes(permission);

          return (
            <section
              key={permission}
              className="x:flex x:flex-col x:gap-3 x:rounded-xl x:border x:border-border/60 x:bg-secondary/40 x:p-4"
            >
              <div className="x:flex x:items-center x:justify-between x:gap-3">
                <span className="x:font-mono x:text-sm x:font-medium">
                  {permission}
                </span>
                {isGranted && (
                  <span className="x:flex x:items-center x:gap-1 x:text-xs x:text-success">
                    <TablerCheck className="x:size-3.5" />
                    Granted
                  </span>
                )}
              </div>

              <p className="x:text-sm x:text-pretty x:text-muted-foreground">
                {RATIONALES[permission] ?? ""}
              </p>

              <button
                type="button"
                className="x:w-fit x:rounded-lg x:border x:border-border/60 x:px-3 x:py-1.5 x:text-sm x:transition-colors x:hover:bg-foreground-subtle x:disabled:opacity-50"
                onClick={async () => {
                  if (isGranted) {
                    await chrome.permissions.remove({
                      permissions: [permission],
                    });
                  } else {
                    await chrome.permissions.request({
                      permissions: [permission],
                    });
                  }

                  await refresh();
                }}
              >
                {isGranted ? "Revoke" : "Grant"}
              </button>
            </section>
          );
        })}
      </div>

      <button
        type="button"
        className="x:mt-auto x:w-fit x:text-sm x:text-muted-foreground x:underline x:hover:text-foreground"
        onClick={() => window.close()}
      >
        Close
      </button>
    </main>
  );
}
