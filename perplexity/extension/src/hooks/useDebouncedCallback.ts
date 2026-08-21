import debounce from "lodash/debounce";
import { useEffect, useMemo } from "react";

import { useEvent } from "@/hooks/useEvent";

/**
 * A debounced callback with a stable identity.
 *
 * Calling `debounce()` straight inside a component body looks right and does
 * nothing: every render builds a fresh debounced function with its own timer,
 * so each keystroke ends up firing. The debounced wrapper is built once here
 * and reads the latest callback through `useEvent`.
 *
 * Pending calls are flushed on unmount, so a settings panel closed mid-typing
 * still saves the last keystroke.
 */
export function useDebouncedCallback<A extends unknown[]>(
  callback: (...args: A) => void,
  wait = 300,
): (...args: A) => void {
  const latest = useEvent(callback);

  const debounced = useMemo(
    () => debounce((...args: A) => latest(...args), wait),
    // `latest` is stable by construction.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [wait],
  );

  useEffect(() => {
    return () => {
      debounced.flush();
    };
  }, [debounced]);

  return debounced;
}
