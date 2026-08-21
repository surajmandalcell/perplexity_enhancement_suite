import semver from "semver";

import { APP_CONFIG } from "@/app.config";

/**
 * Changelogs ship inside the extension. Each version is its own lazy chunk, so
 * only the entries actually opened get downloaded.
 */
const changelogModules = import.meta.glob("../../../../../changelogs/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

const changelogsByVersion = new Map(
  Object.entries(changelogModules).map(([path, load]) => [
    path.slice(path.lastIndexOf("/") + 1, -".md".length),
    load,
  ]),
);

export async function fetchChangelog({
  version,
}: { version?: string } = {}): Promise<string> {
  const load = changelogsByVersion.get(version ?? APP_CONFIG.VERSION);

  if (load == null) return "";

  return load();
}

/**
 * Newest first. `import.meta.glob` hands back paths in lexicographic order,
 * which is neither semver order nor the order anyone wants to read releases in.
 */
export function fetchChangelogListing(): Promise<Record<string, string>> {
  const versions = [...changelogsByVersion.keys()].sort((a, b) =>
    semver.rcompare(semver.coerce(a) ?? "0.0.0", semver.coerce(b) ?? "0.0.0"),
  );

  return Promise.resolve(
    Object.fromEntries(versions.map((version) => [version, version])),
  );
}
