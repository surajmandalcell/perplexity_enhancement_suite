import Credits from "@/components/Credits";

export function AboutPage() {
  return (
    <div className="x:flex x:flex-col x:gap-4">
      <header className="x:flex x:flex-col x:gap-0.5">
        <h2 className="x:text-[15px] x:font-semibold x:tracking-tight">About</h2>
        <p className="x:text-[12px] x:text-muted-foreground">
          Who made this, and what it is built on.
        </p>
      </header>

      <div className="x:rounded-xl x:bg-card x:p-4 x:shadow-[var(--dw-shadow-card)]">
        <Credits />
      </div>
    </div>
  );
}
