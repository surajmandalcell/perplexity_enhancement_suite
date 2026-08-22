import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { usePluginCardContext } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-card/PluginCardContext";
import { PluginTag } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/PluginTag";
import {
  getPluginManifest,
  getPluginPublicDependencies,
} from "@/entrypoints/services/plugins/utils";

import TablerInfoCircle from "~icons/tabler/info-circle";

/**
 * Everything the row had to truncate, in place.
 *
 * This replaces a chevron that pushed a route, which loaded a manifest, which
 * rendered a page, which rendered a dialog, all to show the same settings this
 * card already holds in context. The popover reads them straight off the
 * context, so the route, its loader and its wrapper are gone.
 *
 * The trigger renders on every card rather than only on ones with settings:
 * the full description is worth reading on all of them, and an affordance that
 * appears on some rows and not others is one you have to hunt for.
 */
export function PluginInfoPopover() {
  const {
    pluginId,
    pluginInfo: { name, description, tags },
    settingsUi,
  } = usePluginCardContext();

  const dependencies = getPluginPublicDependencies(pluginId);

  return (
    <Popover positioning={{ placement: "left-start", gutter: 8 }}>
      <PopoverTrigger
        aria-label={`About ${name}`}
        className={cn(
          "x:shrink-0 x:rounded-md x:p-1 x:text-[var(--dw-text-quaternary)]",
          "x:transition-[color,background-color] x:duration-150",
          "x:hover:bg-[rgb(0_0_0/0.05)] x:hover:text-[var(--dw-text-secondary)]",
          "x:data-[state=open]:bg-[rgb(0_0_0/0.05)] x:data-[state=open]:text-[var(--dw-text-secondary)]",
        )}
      >
        <TablerInfoCircle className="x:size-4" />
      </PopoverTrigger>

      <PopoverContent className="x:max-h-[min(70vh,26rem)] x:w-[19rem] x:overflow-y-auto x:p-0 x:shadow-[var(--dw-shadow-overlay)]">
        <div className="x:flex x:flex-col x:gap-2 x:p-3.5">
          <div className="x:flex x:flex-wrap x:items-center x:gap-x-2 x:gap-y-1">
            <h4 className="x:text-[13px] x:leading-tight x:font-semibold">
              {name}
            </h4>
            {tags.map((tag) => (
              <PluginTag key={tag} tag={tag} />
            ))}
          </div>

          <p className="x:text-[12px] x:leading-relaxed x:whitespace-pre-line x:text-muted-foreground">
            {description}
          </p>

          {dependencies.length > 0 && (
            <p className="x:text-[11.5px] x:leading-relaxed x:text-[var(--dw-text-quaternary)]">
              Needs{" "}
              {dependencies
                .map((id) => getPluginManifest(id).meta.name)
                .join(", ")}
            </p>
          )}
        </div>

        {settingsUi != null && (
          <div className="x:border-t x:border-border/60 x:p-3.5">
            {settingsUi}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
