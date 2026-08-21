import { Link } from "react-router-dom";

import { CreateThemeProvider } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/pages/create-theme/context";
import ThemeForm from "@/entrypoints/dashboard/routes/dashboard/pages/themes/pages/create-theme/ThemeForm";

import TablerChevronLeft from "~icons/tabler/chevron-left";

export function CreateThemePage() {
  return (
    <div className="x:flex x:max-w-3xl x:flex-col x:gap-4">
      <Link
        to="/themes"
        className="x:flex x:w-fit x:items-center x:gap-1 x:rounded-lg x:px-1.5 x:py-1 x:text-[12px] x:text-[var(--dw-text-tertiary)] x:transition-colors x:hover:bg-[rgb(0_0_0/0.04)] x:hover:text-foreground"
      >
        <TablerChevronLeft className="x:size-3.5" />
        Back to themes
      </Link>
      <header className="x:flex x:flex-col x:gap-0.5">
        <h2 className="x:text-[15px] x:font-semibold x:tracking-[-0.01em]">
          New theme
        </h2>
        <p className="x:text-[12px] x:text-[var(--dw-text-tertiary)]">
          Pick an accent and fonts, hide what you do not use, and add CSS if you
          want more.
        </p>
      </header>
      <CreateThemeProvider>
        <ThemeForm />
      </CreateThemeProvider>
    </div>
  );
}
