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
        <h2 className="x:text-[10px] x:font-semibold x:tracking-[0.06em] x:text-[var(--dw-text-quaternary)] x:uppercase">
          {title}
        </h2>
        {description && (
          <p className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
            {description}
          </p>
        )}
      </div>
      <div className="x:divide-y x:divide-[rgb(0_0_0/0.06)] x:overflow-hidden x:rounded-xl x:bg-card x:px-3 x:shadow-[var(--dw-shadow-card)]">
        {children}
      </div>
    </section>
  );
}
