import ChangelogRenderer from "@/components/changelog/ChangelogRenderer";
import { Skeleton } from "@/components/ui/skeleton";
import { useVersionPagination } from "@/entrypoints/dashboard/routes/dashboard/pages/release-notes/hooks/useVersionPagination";

/**
 * A list of disclosures, newest open.
 *
 * This used to be a two-column timeline that rendered every loaded version in
 * full, which meant scrolling past releases from two years ago to reach the
 * one you cared about. Native `<details>` keeps the keyboard and screen-reader
 * behaviour for free, and Chrome animates `::details-content` so the open and
 * close read as motion rather than a jump.
 */
export default function ReleaseNotes() {
  const { loadedVersions, hasMore, loadNextVersions, changelogQueries } =
    useVersionPagination();

  return (
    <section className="x:flex x:flex-col x:gap-2">
      <h3 className="x:text-[10px] x:font-semibold x:tracking-[0.06em] x:text-[var(--dw-text-quaternary)] x:uppercase">
        Release notes
      </h3>

      <div className="x:flex x:flex-col x:gap-1">
        {loadedVersions.map((version, index) => {
          const query = changelogQueries[index];

          return (
            <details
              key={version}
              open={index === 0}
              className="cplx-disclosure x:group x:rounded-xl x:bg-card x:shadow-[var(--dw-shadow-card)]"
            >
              <summary className="x:flex x:cursor-pointer x:list-none x:items-center x:gap-2 x:rounded-xl x:px-3 x:py-2 x:transition-colors x:hover:bg-[rgb(0_0_0/0.02)]">
                <span className="x:font-mono x:text-[12px] x:tabular-nums">
                  {version}
                </span>
                <span className="x:ml-auto x:text-[11px] x:text-[var(--dw-text-quaternary)] x:transition-transform x:duration-200 x:group-open:rotate-90">
                  ›
                </span>
              </summary>

              <div className="x:px-3 x:pb-3">
                {query?.isLoading && (
                  <div className="x:flex x:flex-col x:gap-1.5 x:pt-1">
                    <Skeleton className="x:h-3 x:w-24" />
                    <Skeleton className="x:h-3 x:w-full" />
                    <Skeleton className="x:h-3 x:w-4/5" />
                  </div>
                )}
                {query?.data && (
                  // prose sizes against rem, which is the host page's rather
                  // than the panel's, so it is pinned to the panel scale.
                  <ChangelogRenderer
                    changelog={query.data}
                    className="x:prose-sm x:[&_*]:text-[12.5px] x:[&_*]:leading-relaxed x:[&_code]:text-[11.5px] x:[&_h2]:mt-3 x:[&_h2]:text-[12px] x:[&_h2]:font-semibold x:[&_h3]:text-[12px]"
                  />
                )}
              </div>
            </details>
          );
        })}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => void loadNextVersions()}
          className="x:w-fit x:rounded-lg x:px-2 x:py-1 x:text-[12px] x:text-[var(--dw-text-tertiary)] x:transition-colors x:hover:bg-[rgb(0_0_0/0.04)] x:hover:text-foreground"
        >
          Show older versions
        </button>
      )}
    </section>
  );
}
