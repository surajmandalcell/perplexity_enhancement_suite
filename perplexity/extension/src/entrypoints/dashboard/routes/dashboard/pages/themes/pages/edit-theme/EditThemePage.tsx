import { Link, useLoaderData } from "react-router-dom";

import type { Theme } from "@/entrypoints/core-plugins/custom-themes/themes/theme.types";
import { EditThemeProvider } from "@/entrypoints/dashboard/routes/dashboard/pages/themes/pages/edit-theme/context";
import ThemeForm from "@/entrypoints/dashboard/routes/dashboard/pages/themes/pages/edit-theme/ThemeForm";
import { invariant } from "@/utils/misc/utils";

import TablerChevronLeft from "~icons/tabler/chevron-left";

export function EditThemePage() {
  const theme = useLoaderData<Theme | undefined>();

  invariant(theme != null, "[EditThemePage] Invalid context");

  return (
    <div className="x:flex x:max-w-3xl x:flex-col x:gap-4">
      <Link
        to="/themes"
        className="x:flex x:w-fit x:items-center x:gap-1 x:rounded-lg x:px-1.5 x:py-1 x:text-[12px] x:text-[var(--dw-text-tertiary)] x:transition-colors x:hover:bg-[rgb(0_0_0/0.04)] x:hover:text-foreground"
      >
        <TablerChevronLeft className="x:size-3.5" />
        Back to themes
      </Link>
      <div>
        <h1 className="x:mb-2 x:text-2xl x:font-bold">Editing Theme</h1>
      </div>
      <EditThemeProvider theme={theme}>
        <ThemeForm />
      </EditThemeProvider>
    </div>
  );
}
