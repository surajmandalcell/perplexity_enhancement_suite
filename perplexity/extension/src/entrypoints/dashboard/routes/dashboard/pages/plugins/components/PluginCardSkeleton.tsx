import { Skeleton } from "@/components/ui/skeleton";

export default function PluginCardSkeleton() {
  return (
    <div className="x:flex x:items-center x:gap-3 x:rounded-xl x:bg-card x:px-3 x:py-2.5 x:shadow-[var(--dw-shadow-card)] x:animate-in x:fade-in-50">
      <div className="x:flex x:flex-1 x:flex-col x:gap-1.5">
        <Skeleton className="x:h-3 x:w-2/5" />
        <Skeleton className="x:h-3 x:w-4/5" />
      </div>
      <Skeleton className="x:h-5 x:w-9 x:shrink-0 x:rounded-full" />
    </div>
  );
}
