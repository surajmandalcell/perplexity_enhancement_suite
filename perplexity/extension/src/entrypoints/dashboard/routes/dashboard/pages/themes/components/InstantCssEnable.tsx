import Tooltip from "@/components/Tooltip";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { InlineCode, Ul } from "@/components/ui/typography";
import { openPermissionsPage } from "@/entrypoints/services/extension-api-wrappers/permissions/open-permissions-page";
import { useExtensionPermissions } from "@/entrypoints/services/extension-api-wrappers/permissions/useExtensionPermissions";

export default function InstantCssEnable() {
  const { data: grandtedPermissions } = useExtensionPermissions();

  if (grandtedPermissions?.permissions == null) return null;

  const hasPermissions =
    grandtedPermissions.permissions.includes("scripting") &&
    grandtedPermissions.permissions.includes("webNavigation");

  if (hasPermissions) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="xs">
          Stop the theme flash
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Stop the theme flash</DialogTitle>
        </DialogHeader>
        <div className="x:space-y-4">
          <div>
            <span className="x:font-semibold x:text-primary">
              What does this do?
            </span>
            <Ul>
              <li>
                Your custom styles will be applied before the page loads, which
                will avoid a brief flash and result in a smoother experience
              </li>
            </Ul>
          </div>

          <div>
            <span>
              You&apos;ll be asked to give the extension special{" "}
              <Tooltip
                content={
                  <div className="x:p-2">
                    Instead of applying themes after the page loads (which can
                    cause a brief flash), the extension applies your theme
                    before the page appears. This creates a smooth, seamless
                    experience without any flickering. It{" "}
                    <span className="x:font-semibold x:underline">ONLY</span>{" "}
                    uses this permissions to apply your themes - it never tracks
                    where you browse or collects any personal information.
                    Contact the developer if you have any further questions.
                  </div>
                }
              >
                <InlineCode className="x:bg-background x:underline x:decoration-dashed">
                  navigation
                </InlineCode>
              </Tooltip>{" "}
              permissions.
            </span>
            <Ul>
              <li>
                While the permission request dialog mentions access to browsing
                history, we{" "}
                <span className="x:font-semibold x:text-primary x:underline">
                  NEVER
                </span>{" "}
                look at or save any of your browsing data
              </li>
              <li>
                These permissions are only used to apply your themes smoothly
              </li>
              <li>
                You can always revoke this permission at any time on the
                Settings page
              </li>
            </Ul>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => openPermissionsPage()}>
            Grant Permission
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
