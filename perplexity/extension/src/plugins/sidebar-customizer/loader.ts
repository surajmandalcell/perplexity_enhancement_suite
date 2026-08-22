import { spaRouteChangeCompleteSubscribe } from "@/entrypoints/contexts/content-scripts/core-plugins/spa-router/utils";
import { AsyncLoaderRegistry } from "@/entrypoints/contexts/content-scripts/services/async-loaders";
import { SIDEBAR_ENTRIES } from "@/plugins/sidebar-customizer/entries";
import {
  settingsStorage,
  type Favourite,
  type Settings,
} from "@/plugins/sidebar-customizer/settings";

declare module "@/entrypoints/contexts/content-scripts/services/async-loaders" {
  interface AsyncLoadersRegistry {
    "plugin:sidebarCustomizer": void;
  }
}

const SIDEBAR = ".group\\/sidebar";
const FAVOURITES_ID = "cplx-sidebar-favourites";

/**
 * Finds the element that actually moves.
 *
 * Each sidebar row is wrapped several levels deep inside one flex container,
 * so the row itself cannot carry `order`: the direct child of that container
 * is what the flex algorithm sees. CSS cannot express "the child of X holding
 * Y" without nesting :has(), which is invalid, so the walk happens here.
 */
function findOrderableAncestor(href: string): HTMLElement | null {
  /*
   * `:has(.truncate)` is not decoration. The Perplexity logo is also an
   * `a[href="/"]`, so without it the New row resolves to the logo and moving
   * "New" moves the wordmark instead. The label wrapper carries `.truncate`;
   * the logo has no label at all.
   */
  const row = document.querySelector<HTMLElement>(
    `${SIDEBAR} div:has(> a[href="${href}"]):has(.truncate)`,
  );

  if (row == null) return null;

  let node: HTMLElement | null = row;

  while (node.parentElement != null) {
    const parent: HTMLElement = node.parentElement;

    if (getComputedStyle(parent).display === "flex") return node;
    if (parent.matches(SIDEBAR)) return node;

    node = parent;
  }

  return row;
}

function applyLayout(settings: Settings) {
  const order = [
    ...settings.order,
    ...SIDEBAR_ENTRIES.map((entry) => entry.key).filter(
      (key) => !settings.order.includes(key),
    ),
  ];

  for (const entry of SIDEBAR_ENTRIES) {
    const target = findOrderableAncestor(entry.href);

    if (target == null) continue;

    const index = order.indexOf(entry.key);

    target.style.order = index === -1 ? "" : String(index);
    target.style.display = settings.hidden.includes(entry.key) ? "none" : "";
  }
}

function renderFavourites(favourites: Favourite[]) {
  document.getElementById(FAVOURITES_ID)?.remove();

  if (favourites.length === 0) return;

  // Sit above the first thread link, which is where the session list starts.
  const firstThread = document.querySelector<HTMLElement>(
    `${SIDEBAR} a[href^="/search/"]`,
  );
  const anchor = firstThread?.closest("div")?.parentElement;

  if (anchor == null) return;

  const section = document.createElement("div");
  section.id = FAVOURITES_ID;
  section.style.cssText = "padding: 0 8px 8px; display: flex; flex-direction: column; gap: 1px;";

  const heading = document.createElement("div");
  heading.textContent = "Favourites";
  heading.style.cssText =
    "padding: 6px 8px 4px; font-size: 12px; color: var(--fg-tertiary);";
  section.append(heading);

  for (const favourite of favourites) {
    const link = document.createElement("a");
    link.href = favourite.href;
    link.textContent = favourite.title;
    link.title = favourite.title;
    link.style.cssText =
      "display: block; padding: 6px 8px; border-radius: 8px; font-size: 14px;" +
      "color: var(--fg-primary); text-decoration: none; overflow: hidden;" +
      "text-overflow: ellipsis; white-space: nowrap;";
    section.append(link);
  }

  anchor.prepend(section);
}


const STAR_ATTR = "data-cplx-fav-star";

/**
 * A star on each thread row, which is the only place pinning one makes sense.
 *
 * Perplexity's rows carry no slot for this, so the button is appended and
 * positioned over the row's right edge. It is marked with an attribute so a
 * re-render cannot stack a second one.
 */
function renderStars(favourites: Favourite[]) {
  const pinned = new Set(favourites.map((favourite) => favourite.href));

  for (const link of document.querySelectorAll<HTMLAnchorElement>(
    `${SIDEBAR} a[href^="/search/"]`,
  )) {
    const row = link.closest<HTMLElement>("div");

    if (row == null) continue;

    const href = link.getAttribute("href");

    if (href == null) continue;
    const existing = row.querySelector<HTMLElement>(`[${STAR_ATTR}]`);
    const isPinned = pinned.has(href);

    if (existing != null) {
      existing.textContent = isPinned ? "★" : "☆";
      existing.style.opacity = isPinned ? "1" : "";
      continue;
    }

    if (getComputedStyle(row).position === "static") row.style.position = "relative";

    const star = document.createElement("button");
    star.setAttribute(STAR_ATTR, "");
    star.type = "button";
    star.textContent = isPinned ? "★" : "☆";
    star.title = "Pin to Favourites";
    star.style.cssText =
      "position: absolute; right: 4px; top: 50%; transform: translateY(-50%);" +
      "border: 0; background: none; cursor: pointer; font-size: 13px; padding: 2px 4px;" +
      `color: var(--fg-tertiary); opacity: ${isPinned ? "1" : "0"}; transition: opacity 120ms;`;

    row.addEventListener("pointerenter", () => {
      star.style.opacity = "1";
    });
    row.addEventListener("pointerleave", () => {
      if (star.textContent === "☆") star.style.opacity = "0";
    });

    star.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      void (async () => {
        const prev = await settingsStorage.getValue();
        const already = prev.favourites.some(
          (favourite) => favourite.href === href,
        );

        await settingsStorage.setValue({
          ...prev,
          favourites: already
            ? prev.favourites.filter((favourite) => favourite.href !== href)
            : [
                ...prev.favourites,
                { href, title: link.textContent.trim().slice(0, 80) },
              ],
        });
      })();
    });

    row.append(star);
  }
}

export default function () {
  AsyncLoaderRegistry.register({
    id: "plugin:sidebarCustomizer",
    dependencies: ["cache:pluginsEnableStates"],
    loader: ({ "cache:pluginsEnableStates": pluginsEnableStates }) => {
      if (!pluginsEnableStates["sidebarCustomizer"]) return;

      const apply = async () => {
        const settings = await settingsStorage.getValue();

        if (!settings.enabled) return;

        applyLayout(settings);
        renderFavourites(settings.favourites);
        renderStars(settings.favourites);
      };

      void apply();

      // The sidebar re-renders on navigation, which drops the inline order and
      // the injected section, so both are re-applied afterwards.
      spaRouteChangeCompleteSubscribe(() => {
        void apply();
      });

      settingsStorage.storageItem.watch(() => {
        void apply();
      });
    },
  });
}
