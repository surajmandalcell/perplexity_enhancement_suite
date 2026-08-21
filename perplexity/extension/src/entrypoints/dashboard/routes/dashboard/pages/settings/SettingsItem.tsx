type SettingsItemProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
};

export default function SettingsItem({
  title,
  description,
  children,
}: SettingsItemProps) {
  return (
    <div className="x:flex x:flex-wrap x:items-center x:justify-between x:gap-x-6 x:gap-y-2 x:py-2.5">
      <div className="x:flex x:min-w-0 x:flex-col x:gap-0.5">
        <div className="x:text-[13px] x:font-medium">{title}</div>
        {description != null && (
          <div className="x:text-[12px] x:text-muted-foreground">
            {description}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
