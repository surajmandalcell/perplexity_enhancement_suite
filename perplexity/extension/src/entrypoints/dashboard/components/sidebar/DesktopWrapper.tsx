export default function DesktopSidebarWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="x:flex x:h-full x:w-[196px] x:shrink-0 x:flex-col x:border-r x:border-border/50">
      {children}
    </div>
  );
}
