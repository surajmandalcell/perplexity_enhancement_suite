import { usePluginFilters } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/usePluginFilters";
import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";
import type { PluginCategoryKey } from "@/entrypoints/services/plugins/dashboard-meta/types";

type CategoryChipsProps = {
  /** Plugin count per category, from the unfiltered set. */
  counts: Partial<Record<PluginCategoryKey, number>>;
  total: number;
};

/**
 * Category filtering sits with the list it filters, rather than as nine rows
 * in the sidebar. One row, one active chip, and an empty category never
 * renders a chip you can click into nothing.
 */
export default function CategoryChips({ counts, total }: CategoryChipsProps) {
  const { filters, setFilters } = usePluginFilters();

  const active = filters.categories[0];

  const select = (category?: PluginCategoryKey) => {
    setFilters({ ...filters, categories: category ? [category] : [] });
  };

  const categories = (
    Object.keys(PluginDashboardMetaConsts.categories) as PluginCategoryKey[]
  ).filter((category) => (counts[category] ?? 0) > 0);

  return (
    <div className="x:flex x:flex-wrap x:items-center x:gap-1">
      <Chip label="All" count={total} isActive={!active} onClick={() => select()} />
      {categories.map((category) => (
        <Chip
          key={category}
          label={
            PluginDashboardMetaConsts.categories[category]?.label ?? category
          }
          count={counts[category] ?? 0}
          isActive={active === category}
          onClick={() => select(category)}
        />
      ))}
    </div>
  );
}

function Chip({
  label,
  count,
  isActive,
  onClick,
}: {
  label: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      className={cn(
        "x:flex x:h-7 x:items-center x:gap-1.5 x:rounded-lg x:px-2.5 x:text-[12.5px]",
        "x:transition-[background-color,box-shadow,color] x:duration-150",
        isActive
          ? "x:bg-primary x:font-medium x:text-white x:shadow-[0_1px_2px_rgb(0_0_0/0.1)]"
          : "x:text-[var(--dw-text-secondary)] x:shadow-[0_0_0_1px_rgb(0_0_0/0.08)] x:hover:bg-[rgb(0_0_0/0.03)]",
      )}
      onClick={onClick}
    >
      {label}
      <span
        className={cn(
          "x:font-mono x:text-[10.5px] x:tabular-nums",
          isActive ? "x:text-white/70" : "x:text-[var(--dw-text-quaternary)]",
        )}
      >
        {count}
      </span>
    </button>
  );
}
