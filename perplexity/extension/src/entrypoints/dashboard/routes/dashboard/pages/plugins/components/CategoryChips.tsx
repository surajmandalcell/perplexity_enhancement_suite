import { usePluginFilters } from "@/entrypoints/dashboard/routes/dashboard/pages/plugins/hooks/usePluginFilters";
import PluginDashboardMetaConsts from "@/entrypoints/services/plugins/dashboard-meta";
import type { PluginCategoryKey } from "@/entrypoints/services/plugins/dashboard-meta/types";

type CategoryChipsProps = {
  /** Plugin count per category, from the unfiltered set. */
  counts: Partial<Record<PluginCategoryKey, number>>;
};

/**
 * Category filtering sits with the list it filters, rather than as nine rows
 * in the sidebar. One row, one active chip, and an empty category never
 * renders a chip you can click into nothing.
 *
 * The counts decide which chips exist and are not printed: the list below is
 * the answer, so a number on the chip repeats it in a place nobody reads.
 *
 * Chips are pills with a flat fill and no ring. A hairline on all nine drew
 * nine boxes across the top of the page, which is more structure than a filter
 * row earns.
 */
export default function CategoryChips({ counts }: CategoryChipsProps) {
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
      <Chip label="All" isActive={!active} onClick={() => select()} />
      {categories.map((category) => (
        <Chip
          key={category}
          label={
            PluginDashboardMetaConsts.categories[category]?.label ?? category
          }
          isActive={active === category}
          onClick={() => select(category)}
        />
      ))}
    </div>
  );
}

function Chip({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      className={cn(
        "x:flex x:h-7 x:items-center x:rounded-full x:px-3 x:text-[12.5px]",
        "x:transition-[background-color,color] x:duration-150",
        // Near-black rather than the accent: blue already means "this plugin
        // is on" two rows below, and one colour cannot carry both meanings.
        isActive
          ? "x:bg-[rgb(0_0_0/0.88)] x:font-medium x:text-white"
          : "x:bg-[rgb(0_0_0/0.04)] x:text-[var(--dw-text-secondary)] x:hover:bg-[rgb(0_0_0/0.075)]",
      )}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
