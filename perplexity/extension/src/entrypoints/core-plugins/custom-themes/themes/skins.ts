import dedent from "dedent";

import skinBaseCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/_skin-base.css?inline";

export type SkinId =
  | "none"
  | "chatgpt"
  | "claude"
  | "copilot"
  | "gemini"
  | "grok"
  | "mistral"
  | "deepseek"
  | "solarized"
  | "boysenberry";

export type SkinPalette = {
  /** --bg-base, the page ground. */
  ground: string;
  /** --bg-raised, cards and popovers. */
  raised: string;
  /** --surface-underlay, recessed areas including the sidebar. */
  underlay: string;
  /** --fg-primary. Secondary and tertiary are derived from it. */
  text: string;
  /** --accent-fg-primary. */
  accent: string;
  /**
   * The colour Perplexity's alpha surfaces and borders are mixed from. Its own
   * light theme uses #271a00, a warm near-black, which is why leftover
   * Perplexity chrome looks yellow on a cool skin unless this is set too.
   */
  ink: string;
  sans: string;
  mono: string;
  /** --thread-content-width. */
  column: string;
  /** Only set where the target app is meaningfully different from 16px. */
  baseFontSize?: string;
  composerRadius: string;
  /** Composer ground, where it differs from a raised surface. */
  composerBg?: string;
  composerShadow?: string;
  composerBackdrop?: string;
  userBubble: string;
  /** Shorthand, so an asymmetric corner can be expressed. */
  userRadius: string;
  userPadding: string;
  /** Percentage of the column, or a px cap. */
  userMaxWidth: string;
  userRing?: string;
  /** Chrome-only `corner-shape`, for the squircle ChatGPT actually draws. */
  userCornerShape?: string;
  /** Space between turns. */
  turnGap: string;

  /* ---- Structure. Shared by both schemes: layout does not change with the
     lights, so a dark override never repeats any of this. ---- */

  /** Sidebar measure. Perplexity ships 240px; most of these are narrower. */
  sidebarWidth?: string;
  /** Sidebar ground, where it differs from the underlay. */
  sidebarBg?: string;
  /** Rounding on a sidebar row. A pill reads very differently from a slab. */
  navRadius?: string;
  /** Answers set in a serif is the single most recognisable Claude trait. */
  answerFamily?: "sans" | "serif";
  /** Answer body size and leading, which set the whole reading rhythm. */
  answerSize?: string;
  answerLeading?: string;
  /** Padding inside the composer shell. */
  composerPadding?: string;
  /** Ring around the composer, drawn as a shadow so it stays out of layout. */
  composerRing?: string;
};

/**
 * A dark variant overrides only what the lights change. Every structural
 * field is inherited from the light palette, so a skin cannot drift into two
 * different layouts.
 */
export type SkinDarkPalette = Partial<SkinPalette>;

export type Skin = {
  id: SkinId;
  label: string;
  description: string;
  /** Page tone, then accent. */
  swatch: [string, string];
  /**
   * Applying a light palette on top of dark Perplexity leaves every surface
   * the skin does not name still dark, so the scheme moves with the skin.
   */
  scheme: "light" | "dark" | null;
  palette?: SkinPalette;
  /** Colour overrides for dark. Structure is inherited from `palette`. */
  darkPalette?: SkinDarkPalette;
  /** Structural traits that no token can express. */
  extraCss?: string;
};

/**
 * Whole-appearance presets.
 *
 * These override Perplexity's own design tokens rather than chasing its class
 * names. Perplexity themes itself through --bg-base, --fg-primary,
 * --accent-fg-primary and friends, all verified live, so repainting those
 * repaints every surface at once, including the ones no selector here names.
 * Element rules are reserved for structure that a token cannot carry.
 *
 * Every palette was read from the target app's own stylesheet.
 */
export const SKINS: Skin[] = [
  {
    id: "none",
    label: "Perplexity",
    description: "Leave the page as it comes",
    swatch: ["#fdfbfa", "#016a71"],
    scheme: null,
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    description: "Near-white, hairlines, a grey bubble for your turn",
    swatch: ["#fcfcfc", "#0d0d0d"],
    scheme: "light",
    palette: {
      ground: "#fcfcfc",
      raised: "#ffffff",
      underlay: "#f9f9f9",
      text: "#0d0d0d",
      accent: "#2964aa",
      ink: "#0d0d0d",
      sans: 'ui-sans-serif, -apple-system, system-ui, "Segoe UI", Helvetica, Arial, sans-serif',
      mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
      column: "768px",
      composerRadius: "28px",
      userBubble: "rgb(233 233 233 / 0.5)",
      userPadding: "10px 16px",
      userMaxWidth: "70%",
      turnGap: "16px",
      userCornerShape: "superellipse(0.98)",
      userRadius: "22px",
      sidebarWidth: "260px",
      navRadius: "8px",
      answerLeading: "1.75",
      composerPadding: "16px 20px",
    },
    darkPalette: {
      ground: "#212121",
      raised: "#303030",
      underlay: "#181818",
      text: "#ececec",
      accent: "#7ab7ff",
      ink: "#ffffff",
      userBubble: "rgb(255 255 255 / 0.08)",
    },
  },
  {
    id: "claude",
    label: "Claude",
    description: "Warm paper, terracotta accent, answers set in a serif",
    swatch: ["#fcfcfb", "#d97757"],
    scheme: "light",
    palette: {
      ground: "#fcfcfb",
      raised: "#ffffff",
      underlay: "#f9f9f7",
      text: "#0b0b0b",
      accent: "#d97757",
      ink: "#141413",
      sans: 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
      column: "768px",
      composerRadius: "20px",
      composerShadow:
        "0 0 0 1px rgb(20 20 19 / 0.06), 0 4px 24px rgb(20 20 19 / 0.04)",
      userBubble: "rgb(11 11 11 / 0.05)",
      userPadding: "12px 16px",
      userMaxWidth: "85%",
      turnGap: "24px",
      userRadius: "12px",
      sidebarWidth: "260px",
      answerFamily: "serif",
      answerLeading: "1.75",
      composerPadding: "16px 20px",
    },
    darkPalette: {
      ground: "#262624",
      raised: "#30302e",
      underlay: "#1f1e1c",
      text: "#ece8e0",
      accent: "#e0785a",
      ink: "#ffffff",
      userBubble: "rgb(255 255 255 / 0.06)",
      composerShadow: "0 4px 24px rgb(0 0 0 / 0.35)",
    },
    // The serif is the signature. anthropic-serif is not redistributable, so
    // this lands on Georgia, which is what Claude's own stack falls back to.
    extraCss: dedent`
      div[id*="markdown-content-"] .prose {
        font-family: Georgia, "Times New Roman", Times, serif;
        font-size: 1.02em;
        line-height: 1.72;
      }
    `,
  },
  {
    id: "copilot",
    label: "Copilot",
    description: "Warm stone and caramel, an inset slab, glowing elevation",
    swatch: ["#f8f4f1", "#ca7d36"],
    scheme: "light",
    palette: {
      ground: "#efeae7",
      raised: "#fffbf8",
      underlay: "#e2ddd9",
      text: "#272320",
      accent: "#ca7d36",
      ink: "#272320",
      sans: "ui-sans-serif, system-ui, sans-serif",
      mono: "CascadiaCode, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
      column: "768px",
      composerRadius: "32px",
      composerShadow:
        "0 16px 24px 0 rgb(0 0 0 / 0.08), 0 0 1px 0 rgb(0 0 0 / 0.08), 0 16px 48px 0 rgb(248 188 140 / 0.18)",
      composerBackdrop: "blur(40px) saturate(2)",
      userBubble: "#efeae7",
      userPadding: "16px 10px",
      userMaxWidth: "576px",
      turnGap: "12px",
      userRadius: "16px",
      sidebarWidth: "272px",
      navRadius: "12px",
      answerLeading: "1.7",
      composerPadding: "14px 20px",
    },
    darkPalette: {
      ground: "#221f1c",
      raised: "#2c2620",
      underlay: "#1a1714",
      text: "#f2ece4",
      accent: "#e0995e",
      ink: "#ffffff",
      userBubble: "#221f1c",
      composerShadow:
        "0 16px 24px 0 rgb(0 0 0 / 0.3), 0 16px 48px 0 rgb(202 125 54 / 0.15)",
    },
    // Copilot separates by inset slab rather than by dividers: the chat panel
    // is a rounded lighter surface floating inside the shell, with a gap.
    extraCss: dedent`
      .h-headerHeight ~ div,
      .max-w-threadContentWidth {
        background: #f8f4f1;
      }

      .h-headerHeight ~ div {
        border-radius: 10px;
        margin: 6px 6px 6px 0;
      }
    `,
  },
  {
    id: "gemini",
    label: "Gemini",
    description: "Material surfaces, blue accent, elevation over borders",
    swatch: ["#fdfcfc", "#0b57d0"],
    scheme: "light",
    palette: {
      ground: "#fdfcfc",
      raised: "#ffffff",
      underlay: "#f8fafd",
      text: "#1f1f1f",
      accent: "#0b57d0",
      ink: "#1f1f1f",
      sans: "Roboto, Helvetica, Arial, sans-serif",
      mono: '"Roboto Mono", ui-monospace, monospace',
      column: "760px",
      composerRadius: "32px",
      composerShadow: "0 2px 8px -2px rgb(0 0 0 / 0.16)",
      userBubble: "#f2f0f0",
      userPadding: "20px 28px",
      userMaxWidth: "508px",
      turnGap: "24px",
      userRadius: "40px",
      sidebarWidth: "280px",
      navRadius: "999px",
      composerPadding: "20px 28px",
    },
    darkPalette: {
      ground: "#0e1116",
      raised: "#1b1e26",
      underlay: "#0a0c11",
      text: "#e3e6eb",
      accent: "#a8c7fa",
      ink: "#ffffff",
      userBubble: "#282c36",
      composerShadow: "0 2px 10px -2px rgb(0 0 0 / 0.6)",
    },
  },
  {
    id: "grok",
    label: "Grok",
    description: "Dense 15px type and a blurred lozenge composer",
    swatch: ["#fcfcfc", "#050505"],
    scheme: "light",
    palette: {
      ground: "#fcfcfc",
      raised: "#f7f7f7",
      underlay: "#f2f2f2",
      text: "#050505",
      accent: "#050505",
      ink: "#0a0a0a",
      sans: 'Inter, Roboto, "Open Sans", Arial, ui-sans-serif, system-ui, sans-serif',
      mono: '"IBM Plex Mono", ui-monospace, monospace',
      column: "704px",
      baseFontSize: "15px",
      composerRadius: "160px",
      composerBackdrop: "blur(24px)",
      userBubble: "#f2f2f2",
      userPadding: "8px 16px",
      userMaxWidth: "90%",
      turnGap: "44px",
      userRing: "0 0 0 1px rgb(0 0 0 / 0.06)",
      userRadius: "24px 24px 8px 24px",
      sidebarWidth: "220px",
      navRadius: "10px",
      composerPadding: "10px 18px",
      composerRing: "inset 0 0 0 1px rgb(0 0 0 / 0.06)",
    },
    darkPalette: {
      ground: "#000000",
      raised: "#111111",
      underlay: "#080808",
      text: "#e7e7e7",
      accent: "#f2f2f2",
      ink: "#ffffff",
      userBubble: "#1a1a1a",
    },
  },
  {
    id: "mistral",
    label: "Mistral",
    description: "Cream ramp, one hot orange, a composer that floats",
    swatch: ["#fbfbf8", "#fa500f"],
    scheme: "light",
    palette: {
      ground: "#ffffff",
      raised: "#fbfbf8",
      underlay: "#f8f7f3",
      text: "#201f1c",
      accent: "#fa500f",
      ink: "#201f1c",
      sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      column: "768px",
      composerRadius: "12.5px",
      // The slate tint in the shadow is real, and it is what makes the
      // composer read as floating rather than merely raised.
      composerShadow:
        "0 1px 2px 0 rgb(15 23 42 / 0.05), 0 6px 16px -6px rgb(15 23 42 / 0.06), 0 24px 48px -16px rgb(15 23 42 / 0.08)",
      userBubble: "#f5f4ef",
      userPadding: "12px 16px",
      userMaxWidth: "80%",
      turnGap: "24px",
      userRadius: "12px",
      sidebarWidth: "224px",
      composerPadding: "10px 14px",
    },
    darkPalette: {
      ground: "#211d17",
      raised: "#2b2620",
      underlay: "#1a1712",
      text: "#f0ece4",
      ink: "#ffffff",
      userBubble: "#332d24",
      composerShadow:
        "0 2px 4px 0 rgb(0 0 0 / 0.4), 0 12px 32px -8px rgb(0 0 0 / 0.5)",
    },
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    description: "14px type in a wide column, hairlines, one blue",
    swatch: ["#ffffff", "#3964fe"],
    scheme: "light",
    palette: {
      ground: "#ffffff",
      raised: "#ffffff",
      underlay: "#f5f6f7",
      text: "#0f1115",
      accent: "#3964fe",
      ink: "#0f1115",
      sans: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
      column: "840px",
      baseFontSize: "14px",
      composerRadius: "12px",
      userBubble: "#f5f6f7",
      userPadding: "12px 16px",
      userMaxWidth: "80%",
      turnGap: "24px",
      userRadius: "16px",
      sidebarWidth: "260px",
      navRadius: "6px",
      answerSize: "14px",
      answerLeading: "1.6",
      composerPadding: "10px 14px",
      composerRing: "inset 0 0 0 1px rgb(15 17 21 / 0.1)",
    },
    darkPalette: {
      ground: "#101115",
      raised: "#191b20",
      underlay: "#0a0b0e",
      text: "#e8e9ec",
      accent: "#5b83ff",
      ink: "#ffffff",
      userBubble: "rgb(255 255 255 / 0.06)",
    },
  },
  {
    id: "solarized",
    label: "Solarized",
    description: "Cream ground, monospaced body, low contrast on purpose",
    swatch: ["#fdf6e3", "#268bd2"],
    scheme: "light",
    palette: {
      ground: "#fdf6e3",
      raised: "#fdf6e3",
      underlay: "#eee8d5",
      // base00. Deliberately soft: darkening it stops it being Solarized.
      text: "#657b83",
      accent: "#268bd2",
      ink: "#586e75",
      sans: '"JetBrains Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
      mono: '"JetBrains Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
      column: "720px",
      baseFontSize: "15px",
      composerRadius: "4px",
      userBubble: "transparent",
      userPadding: "4px 0",
      userMaxWidth: "100%",
      turnGap: "20px",
      userRadius: "0px",
      sidebarWidth: "220px",
      navRadius: "2px",
      answerSize: "15px",
      answerLeading: "1.7",
      composerPadding: "8px 12px",
      composerRing: "inset 0 0 0 1px rgb(88 110 117 / 0.15)",
    },
    darkPalette: {
      ground: "#002b36",
      raised: "#073642",
      underlay: "#00252e",
      text: "#839496",
      ink: "#93a1a1",
    },
    // Terminals do not draw bubbles. The user's turn is marked with a caret
    // and a darker ink instead, which is the idiom and costs no chrome.
    extraCss: dedent`
      [data-cplx-component="message-query"] > * {
        padding-inline-start: 1.25rem !important;
        position: relative;
        color: #586e75;
      }

      [data-cplx-component="message-query"] > *::before {
        content: "›";
        position: absolute;
        inset-inline-start: 0;
        color: #859900;
        font-weight: 700;
      }
    `,
  },
  {
    id: "boysenberry",
    label: "Boysenberry",
    description: "Plum and pink, after t3.chat",
    swatch: ["#f2e1f4", "#e33f86"],
    scheme: "light",
    palette: {
      ground: "#f2e1f4",
      raised: "#fdf7fd",
      underlay: "#ead0ef",
      text: "#501854",
      accent: "#e33f86",
      ink: "#501854",
      sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
      column: "768px",
      composerRadius: "20px",
      userBubble: "#faf3fb",
      userPadding: "12px 16px",
      userMaxWidth: "80%",
      turnGap: "48px",
      userRadius: "12px",
      userRing: "0 0 0 1px #efbdeb",
      sidebarWidth: "260px",
      navRadius: "10px",
      answerLeading: "1.7",
      composerPadding: "14px 18px",
      composerRing: "inset 0 0 0 1px #efbdeb",
    },
    darkPalette: {
      ground: "#1e0f22",
      raised: "#2b1630",
      underlay: "#160b1a",
      text: "#f3e0f5",
      accent: "#ff5c9d",
      ink: "#fbe8fb",
      userBubble: "#341c3a",
    },
    extraCss: dedent`
      .max-w-threadContentWidth.mx-auto { background: #fdf7fd; }
    `,
  },
];

export function getSkin(id: string): Skin | undefined {
  return SKINS.find((skin) => skin.id === id);
}

/**
 * Perplexity derives its softer surfaces by mixing one ink at a fixed alpha,
 * so the skins do the same rather than shipping a dozen hand-picked greys.
 */
function alpha(color: string, value: number) {
  return `rgb(from ${color} r g b / ${value})`;
}

function generatePaletteCss(p: SkinPalette): string {
  return dedent`
    --bg-base: ${p.ground};
    --bg-raised: ${p.raised};
    --surface-base: ${p.ground};
    --surface-raised: ${p.raised};
    --surface-underlay: ${p.underlay};
    --bg-soft: ${alpha(p.ink, 0.07)};
    --bg-subtle: ${alpha(p.ink, 0.035)};

    --fg-primary: ${p.text};
    --fg-secondary: ${alpha(p.text, 0.65)};
    --fg-tertiary: ${alpha(p.text, 0.5)};
    --fg-inverse: ${p.ground};

    --accent-fg-primary: ${p.accent};
    --primary: ${p.accent};
    --ring: ${p.accent};

    --border-soft: ${alpha(p.ink, 0.07)};
    --border-medium: ${alpha(p.ink, 0.14)};
    --border-focus: ${alpha(p.ink, 0.2)};
    --border-heavy: ${p.text};

    --thread-content-width: ${p.column};

    --pplx-sans: ${p.sans};
    --pplx-mono: ${p.mono};

    --skin-composer-radius: ${p.composerRadius};
    --skin-composer-bg: ${p.composerBg ?? p.raised};
    --skin-composer-shadow: ${p.composerShadow ?? "none"};
    --skin-composer-blur: ${p.composerBackdrop ?? "none"};
    --skin-user-bubble: ${p.userBubble};
    --skin-user-radius: ${p.userRadius};
    --skin-user-padding: ${p.userPadding};
    --skin-user-max-width: ${p.userMaxWidth};
    --skin-user-ring: ${p.userRing ?? "none"};
    --skin-user-corner-shape: ${p.userCornerShape ?? "round"};
    --skin-turn-gap: ${p.turnGap};
    --skin-sidebar-width: ${p.sidebarWidth ?? "240px"};
    --skin-sidebar-bg: ${p.sidebarBg ?? p.underlay};
    --skin-nav-radius: ${p.navRadius ?? "8px"};
    --skin-answer-family: ${p.answerFamily === "serif" ? "var(--skin-serif)" : "var(--pplx-sans)"};
    --skin-answer-size: ${p.answerSize ?? "16px"};
    --skin-answer-leading: ${p.answerLeading ?? "1.65"};
    --skin-composer-padding: ${p.composerPadding ?? "12px 16px"};
    --skin-composer-ring: ${p.composerRing ?? "none"};
    --skin-serif: ui-serif, Georgia, Cambria, "Times New Roman", serif;

    background: ${p.ground};
    color: ${p.text};
    ${p.baseFontSize ? `font-size: ${p.baseFontSize};` : ""}
  `;
}

export function generateSkinCss(id: string): string {
  const skin = getSkin(id);

  if (skin?.palette == null) return "";

  const scope = `body[data-cplx-skin="${skin.id}"]`;

  // The extension owns html[data-color-scheme], and Perplexity reads it too,
  // so keying the dark block off it keeps the skin in step with the page
  // instead of pinning the page to whichever scheme the skin was drawn in.
  const darkScope = `html[data-color-scheme="dark"] ${scope}`;

  const dark = skin.darkPalette
    ? { ...skin.palette, ...skin.darkPalette }
    : null;

  return [
    skinBaseCss,
    `${scope} {\n${generatePaletteCss(skin.palette)}\n}`,
    dark ? `${darkScope} {\n${generatePaletteCss(dark)}\n}` : "",
    skin.extraCss ? `${scope} {\n${skin.extraCss}\n}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
