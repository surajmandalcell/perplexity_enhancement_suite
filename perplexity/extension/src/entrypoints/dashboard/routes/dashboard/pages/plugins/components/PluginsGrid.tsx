import PluginCard from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/components/plugin-card/PluginCard";
import type {
  PluginId,
  PublicPlugins,
} from "@/entrypoints/services/plugins/types";

type PluginGridProps = {
  pluginIds: PluginId[];
};

export function PluginsGrid({ pluginIds }: PluginGridProps) {
  return (
    <div className="x:flex x:flex-col x:gap-1.5">
      {pluginIds.map((pluginId) => (
        <PluginCard key={pluginId} pluginId={pluginId as keyof PublicPlugins} />
      ))}
    </div>
  );
}
