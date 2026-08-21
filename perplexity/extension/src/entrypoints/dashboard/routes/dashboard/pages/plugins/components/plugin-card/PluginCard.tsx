import Tooltip from "@/components/Tooltip";
import { Switch } from "@/components/ui/switch";
import { Ul } from "@/components/ui/typography";
import RequirePermissionsDialogWrapper from "@/entrypoints/components/RequirePermissionsDialogWrapper";
import {
  PluginCardProvider,
  usePluginCardContext,
} from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-card/PluginCardContext";
import { PluginLockDownOverlay } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-card/PluginLockDownOverlay";
import PluginCardSkeleton from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/PluginCardSkeleton";
import { PluginTag } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/PluginTag";
import usePluginSettings from "@/entrypoints/services/plugins/settings/usePluginSettings";
import type { PublicPlugins } from "@/entrypoints/services/plugins/types";
import {
  getPluginManifest,
  getPluginPublicDependencies,
  getPluginSettingsStorage,
} from "@/entrypoints/services/plugins/utils";

import TablerAlertTriangle from "~icons/tabler/alert-triangle";
import TablerChevronRight from "~icons/tabler/chevron-right";

type PluginCardProps = {
  pluginId: keyof PublicPlugins;
};

/**
 * One row per plugin. There are 20+ of these and the only thing most visits
 * need is the switch, so the row stays at a fixed two lines and everything
 * else moves onto them: tags inline with the name, options behind a chevron.
 */
function PluginCardContent() {
  const {
    pluginId,
    pluginInfo: { name, description, tags, requiredPermissions },
    state: {
      isLoading,
      isEnabled,
      isLockedDown,
      lockdownText,
      lockdownSubText,
      areAllDependentPluginsEnabled,
      hasAllRequiredPermissions,
    },
    actions: { navigateToPluginDetails, togglePlugin },
    settingsUi,
  } = usePluginCardContext();

  const { settings } = usePluginSettings(getPluginSettingsStorage(pluginId));

  if (isLoading) return <PluginCardSkeleton />;

  const hasSettingsUi = settingsUi != null;
  const hasDependencyWarning =
    settings.enabled && !areAllDependentPluginsEnabled;

  return (
    <div className="x:relative">
      <article
        data-enabled={isEnabled}
        className={cn(
          "x:group x:flex x:items-center x:gap-3 x:rounded-xl x:px-3 x:py-2.5",
          "x:transition-[background-color,box-shadow] x:duration-150",
          isEnabled
            ? "x:bg-[rgb(59_130_246/0.06)] x:shadow-[0_0_0_1px_rgb(59_130_246/0.28)]"
            : "x:bg-card x:shadow-[var(--dw-shadow-card)] x:hover:bg-[color-mix(in_oklab,var(--dw-bg-elevated)_96%,black)]",
        )}
      >
        <div className="x:flex x:min-w-0 x:flex-1 x:flex-col x:gap-0.5">
          <div className="x:flex x:min-w-0 x:items-center x:gap-2">
            <h3 className="x:truncate x:text-[13px] x:leading-tight x:font-medium">
              {name}
            </h3>
            {tags.map((tag) => (
              <PluginTag key={tag} tag={tag} />
            ))}
            {hasDependencyWarning && (
              <Tooltip
                content={
                  <div className="x:m-2">
                    <div>Enable the following plugins:</div>
                    <Ul>
                      {getPluginPublicDependencies(pluginId).map((id) => (
                        <li key={id}>{getPluginManifest(id).meta.name}</li>
                      ))}
                    </Ul>
                  </div>
                }
              >
                <TablerAlertTriangle className="x:size-3.5 x:shrink-0 x:text-caution" />
              </Tooltip>
            )}
          </div>
          {/* Two lines maximum keeps every row the same height, so the list
              scans as a list instead of a ragged stack. */}
          <p className="x:line-clamp-2 x:text-[12px] x:leading-snug x:text-muted-foreground">
            {description}
          </p>
        </div>

        {hasSettingsUi && (
          <RequirePermissionsDialogWrapper
            asChild
            requiredPermissions={requiredPermissions}
          >
            <button
              type="button"
              aria-label={`${name} options`}
              className="x:shrink-0 x:rounded-md x:p-1 x:text-muted-foreground x:opacity-0 x:transition x:group-hover:opacity-100 x:hover:bg-foreground-subtle x:hover:text-foreground x:focus-visible:opacity-100"
              onClick={() => {
                if (!hasAllRequiredPermissions) return;
                navigateToPluginDetails();
              }}
            >
              <TablerChevronRight className="x:size-4" />
            </button>
          </RequirePermissionsDialogWrapper>
        )}

        {!isLockedDown && (
          <RequirePermissionsDialogWrapper
            requiredPermissions={requiredPermissions}
            onGranted={() => {
              togglePlugin({ checked: true });
            }}
          >
            <Switch
              size="sm"
              aria-label={`Enable ${name}`}
              className="x:shrink-0"
              checked={hasAllRequiredPermissions ? settings.enabled : false}
              onCheckedChange={({ checked }) => {
                if (!hasAllRequiredPermissions) return;

                togglePlugin({ checked });
              }}
            />
          </RequirePermissionsDialogWrapper>
        )}
      </article>

      {isLockedDown && (
        <PluginLockDownOverlay text={lockdownText} subText={lockdownSubText} />
      )}
    </div>
  );
}

export default function PluginCard({ pluginId }: PluginCardProps) {
  return (
    <PluginCardProvider pluginId={pluginId}>
      <PluginCardContent />
    </PluginCardProvider>
  );
}
