import { cva } from "class-variance-authority";

import Tooltip from "@/components/Tooltip";
import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";
import type { PluginTagKeys } from "@/entrypoints/services/plugins/dashboard-meta/types";

type PluginTagProps = {
  tag: PluginTagKeys;
};

/**
 * Every variant names both halves of the pair. The old `deprecated` asked for
 * `text-orange-500-foreground`, which is not a token, so the class compiled to
 * nothing and the label kept the inherited near-black on a mid orange fill.
 *
 * The plain variant is a tint of the foreground rather than `bg-secondary`:
 * secondary and card resolve to the same value in the panel, so an uncoloured
 * tag was drawing itself in exactly its parent's colour.
 */
const tagVariants = cva(
  "x:inline-flex x:shrink-0 x:cursor-default x:items-center x:rounded-sm x:px-1.5 x:py-px x:text-[10.5px] x:leading-[1.5] x:font-medium x:tracking-normal",
  {
    variants: {
      variant: {
        default: "x:bg-foreground/8 x:text-muted-foreground",
        new: "x:bg-primary x:text-primary-foreground",
        updated: "x:bg-success x:text-success-foreground",
        experimental: "x:bg-caution x:text-caution-foreground",
        // Retired, not dangerous: a grey label reads as "do not build on this"
        // without competing with the plugin's own name beside it.
        deprecated: "x:bg-muted-foreground x:text-background",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type VariantType = Exclude<
  NonNullable<Parameters<typeof tagVariants>[0]>["variant"],
  null | undefined
>;

const COLOURED = new Set<string>([
  "new",
  "updated",
  "experimental",
  "deprecated",
]);

const isColoredVariant = (
  tag: PluginTagKeys,
): tag is VariantType & PluginTagKeys => COLOURED.has(tag);

export function PluginTag({ tag }: PluginTagProps) {
  const meta = PluginDashboardMetaConsts.tags[tag];

  if (meta == null) return null;

  return (
    <Tooltip content={meta.description}>
      <span
        className={tagVariants({
          variant: isColoredVariant(tag) ? tag : "default",
        })}
      >
        {meta.label}
      </span>
    </Tooltip>
  );
}
