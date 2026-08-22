import { H1 } from "@/components/ui/typography";
import useSettings from "@/entrypoints/hooks/useSettings";
import {
  EXTENSION_ICON_ACTIONS_LABEL as OPTIONS_LABEL,
  settingsStorage,
} from "@/entrypoints/services/features/extension-icon-action/settings";

import TablerLayoutSidebarRight from "~icons/tabler/layout-sidebar-right";
import TablerSearch from "~icons/tabler/search";

export default function ExtensionIconAction() {
  return (
    <div className="x:mx-auto x:flex x:flex-col x:items-center x:gap-5 x:px-2 x:md:px-4">
      <H1 className="x:text-center x:text-balance">Extension icon</H1>

      <p className="x:text-center x:text-sm x:text-muted-foreground">
        What should clicking the toolbar icon do?
      </p>

      <ExtensionIconActionSelect />
    </div>
  );
}

function ExtensionIconActionSelect() {
  const { settings: extensionIconAction, update } =
    useSettings(settingsStorage);

  const choose = (option: typeof extensionIconAction) => {
    void update({
      updateFn() {
        return option;
      },
    });
  };

  return (
    <div className="x:flex x:w-full x:max-w-2xl x:flex-col x:gap-3 x:md:flex-row">
      <Choice
        icon={TablerLayoutSidebarRight}
        title="Settings panel"
        description={OPTIONS_LABEL.dashboard}
        isSelected={extensionIconAction === "dashboard"}
        onSelect={() => choose("dashboard")}
      />
      <Choice
        icon={TablerSearch}
        title="Perplexity"
        description={OPTIONS_LABEL.perplexity}
        isSelected={extensionIconAction === "perplexity"}
        onSelect={() => choose("perplexity")}
      />
    </div>
  );
}

/**
 * The old onboarding illustrated each option with a 400x300 screenshot pulled
 * from an image host. They went stale the moment the interface moved, and a
 * screen that decides what one button does never needed a photograph of it.
 */
function Choice({
  icon: Icon,
  title,
  description,
  isSelected,
  onSelect,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={cn(
        "x:flex x:flex-1 x:flex-col x:items-start x:gap-2 x:rounded-lg x:p-4 x:text-left",
        "x:transition-[background-color,box-shadow] x:duration-150",
        isSelected
          ? "x:bg-primary/6 x:shadow-[0_0_0_1.5px_var(--primary)]"
          : "x:bg-card x:shadow-[var(--dw-shadow-card,0_0_0_1px_rgb(0_0_0/0.08))] x:hover:bg-secondary",
      )}
      onClick={onSelect}
    >
      <Icon
        className={cn(
          "x:size-5",
          isSelected ? "x:text-primary" : "x:text-muted-foreground",
        )}
      />
      <div className="x:text-sm x:font-medium">{title}</div>
      <div className="x:text-[12px] x:leading-snug x:text-muted-foreground">
        {description}
      </div>
    </button>
  );
}
