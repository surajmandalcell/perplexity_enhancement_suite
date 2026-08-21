import Logo from "@/components/icons/Logo";
import { Portal } from "@/components/ui/portal";
import {
  openSettingsOverlay,
  useSettingsOverlayStore,
} from "@/entrypoints/contexts/content-scripts/ui-groups/settings-overlay/store";

/** Clear of the window edge when Perplexity shows nothing up there. */
const EDGE_GAP = 12;
/** Distance kept from whatever Perplexity does show. */
const CONTROL_GAP = 8;
const SIZE = 32;

/**
 * The panel's only in-page entry point used to be a row on Perplexity's
 * settings page, which is a modal now, so the row never rendered and the
 * panel was reachable only from the toolbar icon or Alt+Comma.
 *
 * This button belongs to the extension rather than to a node borrowed from
 * Perplexity: their header controls mount and unmount across navigations, and
 * a launcher that lives inside that row disappears with it. It only *reads*
 * their position, to sit beside them instead of on top of them.
 */
function measureRightOffset(): number {
  const controls = Array.from(
    document.querySelectorAll<HTMLElement>("button, a[role='button']"),
  ).filter((el) => {
    const r = el.getBoundingClientRect();
    return (
      r.width > 8 &&
      r.height > 8 &&
      r.top < 72 &&
      r.right > window.innerWidth - 260 &&
      el.closest("[data-cplx-settings-launcher]") == null
    );
  });

  if (controls.length === 0) return EDGE_GAP;

  const leftmost = Math.min(
    ...controls.map((el) => el.getBoundingClientRect().left),
  );

  return Math.max(EDGE_GAP, window.innerWidth - leftmost + CONTROL_GAP);
}

export default function SettingsLauncher() {
  const [right, setRight] = useState(EDGE_GAP);
  const isOpen = useSettingsOverlayStore((store) => store.isOpen);

  useEffect(() => {
    const sync = () => setRight(measureRightOffset());

    sync();

    let queued = false;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        sync();
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  // While the panel is open it would sit behind it and do nothing.
  if (isOpen) return null;

  return (
    <Portal>
      <div
        data-cplx-settings-launcher=""
        style={{
          position: "fixed",
          top: EDGE_GAP,
          right,
          zIndex: 2147482000,
        }}
      >
        <button
          type="button"
          aria-label="Enhancement Suite settings"
          title="Enhancement Suite settings (Alt+,)"
          onClick={() => openSettingsOverlay()}
          style={{ width: SIZE, height: SIZE }}
          className="x:flex x:cursor-pointer x:items-center x:justify-center x:rounded-md x:text-foreground x:opacity-60 x:transition x:hover:bg-foreground-subtle x:hover:opacity-100"
        >
          <Logo className="x:size-4" primary="currentColor" />
        </button>
      </div>
    </Portal>
  );
}
