import { useQuery } from "@tanstack/react-query";

import { APP_CONFIG } from "@/app.config";
import Logo from "@/components/icons/Logo";
import { Portal } from "@/components/ui/portal";
import { settingsStorage } from "@/entrypoints/contexts/content-scripts/ui-groups/routes/Home/update-announcer/settings";
import { openSettingsOverlay } from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/store";
import useSettings from "@/entrypoints/hooks/useSettings";
import { cplxApiQueries } from "@/entrypoints/services/externals/cplx-api/query-keys";

import TablerX from "~icons/tabler/x";

export function PostUpdateBadge() {
  const { settings: isDismissed, update } = useSettings(settingsStorage);

  const [open, setOpen] = useState(!isDismissed);

  const { data } = useQuery({
    ...cplxApiQueries.changelog.detail({
      version: APP_CONFIG.VERSION,
    }),
    enabled: !isDismissed,
    retry: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    staleTime: ms("30s"),
  });

  if (!open || data == null || data.length === 0) return null;

  const dismiss = () => {
    void update({
      updateFn() {
        return true;
      },
    });
    setOpen(false);
  };

  return (
    <Portal>
      <div
        className="x:group x:fixed x:top-14 x:right-4"
        onClick={() => {
          openSettingsOverlay("/release-notes");
          dismiss();
        }}
      >
        <div className="x:flex x:w-fit x:cursor-pointer x:items-center x:gap-0 x:rounded-full x:border x:border-foreground-subtle x:bg-primary/10 x:p-1 x:px-3 x:text-primary x:shadow-lg x:transition-all x:group-hover:gap-2">
          <div className="x:flex x:items-center x:gap-1">
            <Logo className="x:size-4.5 x:text-foreground" />
            <span>Release Notes</span>
          </div>
          <div
            className="x:max-w-0 x:overflow-hidden x:rounded-full x:opacity-0 x:transition-all x:group-hover:max-w-6 x:group-hover:p-1 x:group-hover:opacity-100 x:hover:bg-muted"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
          >
            <TablerX className="x:size-4 x:text-muted-foreground" />
          </div>
        </div>
      </div>
    </Portal>
  );
}
