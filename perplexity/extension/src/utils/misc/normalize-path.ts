import * as path from "path";

/**
 * Resolves a path against a directory and returns it with forward slashes.
 *
 * The separator swap is the whole point: Chrome's `--load-extension` and the
 * rest of the tooling want POSIX separators even on Windows.
 *
 * Do not reach for `path.posix.join(...parts)` here. Splitting an absolute
 * POSIX path yields a leading empty segment, and `join` discards it, so
 * `/Users/me/dist` came back as `Users/me/dist`. Chrome takes a relative path
 * like that without complaining and simply loads no extension.
 */
export function normalizePath(filePath: string, dirname?: string): string {
  return path
    .resolve(dirname ?? process.cwd(), filePath)
    .split(path.sep)
    .join(path.posix.sep);
}
