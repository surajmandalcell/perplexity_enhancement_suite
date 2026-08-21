import { Slot } from "@radix-ui/react-slot";

import { openPermissionsPage } from "@/entrypoints/services/extension-api-wrappers/permissions/open-permissions-page";

/**
 * Chrome will only take a permission decision on an extension page, so this
 * hands off to one rather than rendering a dialog it cannot act on.
 */
export default function ManagePermissionsDialogWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Slot onClick={() => openPermissionsPage()}>{children}</Slot>;
}
