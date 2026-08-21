import Credits from "@/components/Credits";
import ReleaseNotes from "@/entrypoints/dashboard/routes/dashboard/pages/ReleaseNotes";

export function AboutPage() {
  return (
    <div className="x:flex x:flex-col x:gap-5">
      <header className="x:flex x:flex-col x:gap-0.5">
        <h2 className="x:text-[15px] x:font-semibold x:tracking-[-0.01em]">
          About
        </h2>
        <p className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
          What this is, who made it, and what changed.
        </p>
      </header>

      <div className="x:rounded-xl x:bg-card x:p-4 x:shadow-[var(--dw-shadow-card)]">
        <Credits />
      </div>

      <ReleaseNotes />
    </div>
  );
}
