import boysenberryCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/boysenberry.css?inline";
import chatgptCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/chatgpt.css?inline";
import claudeCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/claude.css?inline";
import geminiCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/gemini.css?inline";
import grokCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/grok.css?inline";
import skinBaseCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/_skin-base.css?inline";

export type SkinId =
  | "none"
  | "chatgpt"
  | "claude"
  | "gemini"
  | "grok"
  | "boysenberry";

export type Skin = {
  id: SkinId;
  label: string;
  description: string;
  /** Two colours for the picker swatch: page tone, then accent. */
  swatch: [string, string];
  css: string;
};

/**
 * Whole-appearance presets, as opposed to themes, which only change the accent.
 *
 * Every palette below was read from the target app's own stylesheet rather
 * than eyeballed, so the skins land on the real values. The fonts are the
 * targets' own fallbacks, because none of the brand faces are redistributable
 * and fetching a webfont from a content script is not worth the request.
 */
export const SKINS: Skin[] = [
  {
    id: "none",
    label: "Perplexity",
    description: "Leave the page as it comes",
    swatch: ["#ffffff", "#20808d"],
    css: "",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    description: "Near-white, hairlines, a grey bubble for your turn",
    swatch: ["#fcfcfc", "#0d0d0d"],
    css: chatgptCss,
  },
  {
    id: "claude",
    label: "Claude",
    description: "Warm paper, terracotta accent, answers set in a serif",
    swatch: ["#fcfcfb", "#d97757"],
    css: claudeCss,
  },
  {
    id: "gemini",
    label: "Gemini",
    description: "Material surfaces, blue accent, elevation over borders",
    swatch: ["#fdfcfc", "#0b57d0"],
    css: geminiCss,
  },
  {
    id: "grok",
    label: "Grok",
    description: "Dense 15px type and a blurred lozenge composer",
    swatch: ["#fcfcfc", "#050505"],
    css: grokCss,
  },
  {
    id: "boysenberry",
    label: "Boysenberry",
    description: "Plum and pink, after t3.chat",
    swatch: ["#f2e1f4", "#e33f86"],
    css: boysenberryCss,
  },
];

export function getSkin(id: string): Skin | undefined {
  return SKINS.find((skin) => skin.id === id);
}

export function generateSkinCss(id: string): string {
  const skin = getSkin(id);

  if (skin == null || skin.id === "none") return "";

  // The base carries the structure every skin depends on; the skin file only
  // carries its palette and geometry.
  return `${skinBaseCss}\n${skin.css}`;
}
