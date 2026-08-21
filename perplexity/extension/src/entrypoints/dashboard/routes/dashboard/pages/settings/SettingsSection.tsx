type SettingsSectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

export default function SettingsSection({
  title,
  description,
  children,
}: SettingsSectionProps) {
  return (
    <section className="x:flex x:flex-col x:gap-2">
      <div className="x:flex x:flex-col x:gap-0.5">
        <h2 className="x:text-[11px] x:font-semibold x:tracking-wide x:text-muted-foreground x:uppercase">
          {title}
        </h2>
        {description && (
          <p className="x:text-[12px] x:text-muted-foreground/80">
            {description}
          </p>
        )}
      </div>
      <div className="x:divide-y x:divide-border/50 x:overflow-hidden x:rounded-xl x:border x:border-border/50 x:bg-secondary/40 x:px-3">
        {children}
      </div>
    </section>
  );
}
