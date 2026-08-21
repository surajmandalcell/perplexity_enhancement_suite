import { openSettingsOverlay } from "@/entrypoints/services/features/open-settings";

export default function () {
  void chrome.contextMenus.removeAll();

  void chrome.contextMenus.create({
    id: "openSettings",
    title: "Settings",
    contexts: ["action"],
  });

  chrome.contextMenus.onClicked.addListener((info) => {
    if (info.menuItemId === "openSettings") {
      void openSettingsOverlay();
    }
  });
}
