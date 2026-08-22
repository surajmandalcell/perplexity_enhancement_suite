/**
 * The sidebar rows this plugin knows how to move and hide.
 *
 * Keyed on the href of the invisible anchor covering each row, which is the
 * only stable hook the sidebar offers: the visible label is a sibling and
 * every class name around it is generated.
 *
 * A row that Perplexity removes simply stops being found, and the rest keep
 * working.
 */
export type SidebarEntry = {
  key: string;
  href: string;
  label: string;
};

export const SIDEBAR_ENTRIES: SidebarEntry[] = [
  { key: "new", href: "/", label: "New" },
  { key: "computer", href: "/computer/tasks", label: "Computer" },
  { key: "artifacts", href: "/computer/artifacts", label: "Artifacts" },
  { key: "customize", href: "/computer/connectors", label: "Customize" },
  { key: "projects", href: "/projects", label: "Projects" },
];

export const DEFAULT_ORDER = SIDEBAR_ENTRIES.map((entry) => entry.key);
