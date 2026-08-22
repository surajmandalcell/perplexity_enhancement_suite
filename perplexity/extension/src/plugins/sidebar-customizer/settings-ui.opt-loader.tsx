import { Switch } from "@/components/ui/switch";
import { registerSettingsUi } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-settings-uis/registry";
import { SIDEBAR_ENTRIES } from "@/plugins/sidebar-customizer/entries";
import { useSettings } from "@/plugins/sidebar-customizer/settings";

import TablerChevronDown from "~icons/tabler/chevron-down";
import TablerChevronUp from "~icons/tabler/chevron-up";
import TablerX from "~icons/tabler/x";

function SidebarCustomizerSettingsUi() {
  const { settings, update } = useSettings();

  // Stored order first, then anything Perplexity has added since.
  const ordered = [
    ...settings.order,
    ...SIDEBAR_ENTRIES.map((entry) => entry.key).filter(
      (key) => !settings.order.includes(key),
    ),
  ]
    .map((key) => SIDEBAR_ENTRIES.find((entry) => entry.key === key))
    .filter((entry) => entry != null);

  const move = (key: string, delta: number) => {
    void update({
      updateFn(prev) {
        const keys = ordered.map((entry) => entry.key);
        const from = keys.indexOf(key);
        const to = from + delta;

        if (from === -1 || to < 0 || to >= keys.length) return;

        keys.splice(to, 0, ...keys.splice(from, 1));
        prev.order = keys;
      },
    });
  };

  const toggle = (key: string, visible: boolean) => {
    void update({
      updateFn(prev) {
        prev.hidden = visible
          ? prev.hidden.filter((k) => k !== key)
          : [...prev.hidden, key];
      },
    });
  };

  return (
    <div className="x:flex x:flex-col x:gap-4">
      <Switch
        textLabel="Enable"
        checked={settings.enabled}
        onCheckedChange={({ checked }) => {
          void update({
            updateFn(prev) {
              prev.enabled = checked;
            },
          });
        }}
      />

      {settings.enabled && (
        <>
          <div className="x:flex x:flex-col x:gap-1.5">
            <span className="x:text-[12px] x:text-muted-foreground">
              Shown in the sidebar, top to bottom
            </span>

            {ordered.map((entry, index) => {
              const isVisible = !settings.hidden.includes(entry.key);

              return (
                <div
                  key={entry.key}
                  className="x:flex x:items-center x:gap-2 x:rounded-[10px] x:bg-background x:px-2.5 x:py-1.5 x:shadow-[0_0_0_1px_var(--dw-border-subtle)]"
                >
                  <Switch
                    size="sm"
                    aria-label={`Show ${entry.label}`}
                    checked={isVisible}
                    onCheckedChange={({ checked }) => toggle(entry.key, checked)}
                  />
                  <span
                    className={cn("x:flex-1 x:truncate x:text-[12.5px]", {
                      "x:text-muted-foreground": !isVisible,
                    })}
                  >
                    {entry.label}
                  </span>
                  <button
                    type="button"
                    aria-label={`Move ${entry.label} up`}
                    disabled={index === 0}
                    className="x:rounded-md x:p-1 x:text-muted-foreground x:hover:bg-[rgb(0_0_0/0.05)] x:disabled:opacity-30"
                    onClick={() => move(entry.key, -1)}
                  >
                    <TablerChevronUp className="x:size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${entry.label} down`}
                    disabled={index === ordered.length - 1}
                    className="x:rounded-md x:p-1 x:text-muted-foreground x:hover:bg-[rgb(0_0_0/0.05)] x:disabled:opacity-30"
                    onClick={() => move(entry.key, 1)}
                  >
                    <TablerChevronDown className="x:size-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="x:flex x:flex-col x:gap-1.5">
            <span className="x:text-[12px] x:text-muted-foreground">
              Favourites
            </span>

            {settings.favourites.length === 0 ? (
              <span className="x:text-[12px] x:text-[var(--dw-text-quaternary)]">
                Star a thread from the sidebar to pin it here.
              </span>
            ) : (
              settings.favourites.map((favourite) => (
                <div
                  key={favourite.href}
                  className="x:flex x:items-center x:gap-2 x:rounded-[10px] x:bg-background x:px-2.5 x:py-1.5 x:shadow-[0_0_0_1px_var(--dw-border-subtle)]"
                >
                  <span className="x:flex-1 x:truncate x:text-[12.5px]">
                    {favourite.title}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${favourite.title}`}
                    className="x:rounded-md x:p-1 x:text-muted-foreground x:hover:bg-[rgb(0_0_0/0.05)]"
                    onClick={() => {
                      void update({
                        updateFn(prev) {
                          prev.favourites = prev.favourites.filter(
                            (f) => f.href !== favourite.href,
                          );
                        },
                      });
                    }}
                  >
                    <TablerX className="x:size-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function Wrapper() {
  "use no memo";

  registerSettingsUi({
    pluginId: "sidebarCustomizer",
    ui: <SidebarCustomizerSettingsUi />,
  });
}
