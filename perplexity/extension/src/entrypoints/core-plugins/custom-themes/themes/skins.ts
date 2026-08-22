import dedent from "dedent";

import appChromeCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/_app-chrome.css?inline";
import skinBaseCss from "@/entrypoints/core-plugins/custom-themes/themes/assets/skins/_skin-base.css?inline";
import {
  SKIN_ICON_SETS,
  type SkinIconSet,
} from "@/entrypoints/core-plugins/custom-themes/themes/skin-icons";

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
  /** Reading face for the answer body, when the skin sets one. */
  serif?: string;
  /**
   * Fill for a primary button, where the app's action colour is not its text
   * accent. ChatGPT links in blue but fills its send button in near-black.
   */
  accentFill?: string;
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
  /** How the page moves. Neither app uses Perplexity's own timings. */
  motionDuration?: string;
  motionEase?: string;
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

export type SkinLabels = {
  /**
   * Sidebar rows, keyed by the href of the invisible anchor that covers each
   * one. The visible label is a sibling, so the href is the only stable way in.
   */
  sidebar?: Record<string, string>;
  /**
   * The composer's placeholder. Perplexity rotates three of them; the target
   * apps show one, so the rotation goes with the rest.
   */
  placeholder?: string;
};

export type Skin = {
  id: SkinId;
  label: string;
  description: string;
  /**
   * "colour" repaints and stops there. "app" also moves, hides and reshapes
   * Perplexity's own chrome so the page reads as the other product rather
   * than as Perplexity wearing its palette.
   */
  kind: "colour" | "app";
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
  /**
   * Replacement glyphs for Perplexity's own icons. Only app skins set one:
   * a palette has no business changing what the buttons look like.
   */
  iconSet?: SkinIconSet;
  /** What the target app calls things. */
  labels?: SkinLabels;
  /**
   * Structural traits no token can express. App skins only, for the same
   * reason geometry is: three colour skins used to reposition the query and
   * prepend a glyph to it, which is a layout change wearing a palette's name.
   */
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
    kind: "colour",
    label: "Perplexity",
    description: "Leave the page as it comes",
    swatch: ["#fdfbfa", "#016a71"],
    scheme: null,
  },
  {
    id: "chatgpt",
    kind: "app",
    label: "ChatGPT",
    description: "Near-white, hairlines, a grey bubble for your turn",
    swatch: ["#fcfcfc", "#0d0d0d"],
    scheme: "light",
    iconSet: "phosphor",
    labels: {
      sidebar: {
        "/": "New chat",
        "/computer/tasks": "Tasks",
        "/computer/artifacts": "Canvas",
        "/computer/connectors": "Customize",
        "/projects": "Projects",
      },
      placeholder: "Ask anything",
    },
    palette: {
      // Read off chatgpt.com's own custom properties in both schemes, not
      // sampled from a screenshot.
      ground: "#fcfcfc",
      raised: "#ffffff",
      // The sidebar shares the page ground; a 1px hairline is the only thing
      // separating them. Tinting it reads as an older ChatGPT build.
      underlay: "#fcfcfc",
      text: "#0d0d0d",
      accent: "#2964aa",
      // Links are blue, the send button is near-black. One accent could not
      // say both.
      accentFill: "#0d0d0d",
      ink: "#000000",
      sans: 'ui-sans-serif, -apple-system, system-ui, "Segoe UI", Helvetica, Arial, sans-serif',
      mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
      column: "768px",
      composerRadius: "28px",
      composerBg: "#ffffff",
      // ChatGPT's own composer carries an 80px halo at 2.4% alpha. On an
      // 8-bit display over a near-white ground that renders as visible rings
      // rather than as a glow, so this keeps the near shadow and drops the
      // halo. Faithful is not worth a banded gradient.
      composerShadow: "0 2px 6px rgb(0 0 0 / 0.05)",
      composerRing: "0 0 0 1px rgb(0 0 0 / 0.04)",
      composerPadding: "14px 18px",
      userBubble: "#e9e9e980",
      userPadding: "10px 16px",
      userMaxWidth: "70%",
      userRadius: "22px",
      // Chrome-only. ChatGPT's bubble is a squircle, and at 22px the
      // difference from a plain arc is visible.
      userCornerShape: "superellipse(0.98)",
      // ChatGPT sets no turn margins at all: the rhythm comes from 48px of
      // wrapper padding plus an action row that reserves 40-46px whether or
      // not the buttons are showing. 48px is what that adds up to on screen.
      turnGap: "48px",
      sidebarWidth: "260px",
      navRadius: "10px",
      answerSize: "16px",
      answerLeading: "1.625",
      motionDuration: "100ms",
      motionEase: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
    darkPalette: {
      ground: "#000000",
      raised: "#2f2f2f",
      underlay: "#000000",
      text: "#ffffff",
      accent: "#7ab7ff",
      accentFill: "#ffffff",
      ink: "#ffffff",
      composerBg: "#212121",
      composerShadow: "none",
      // Dark composer carries an inset hairline and no outer glow at all.
      composerRing: "inset 0 0 0 1px rgb(255 255 255 / 0.2)",
      userBubble: "#323232d9",
    },
  },
  {
    id: "claude",
    kind: "app",
    label: "Claude",
    description: "Warm paper, terracotta accent, answers set in a serif",
    swatch: ["#faf9f5", "#d97757"],
    scheme: "light",
    iconSet: "material",
    labels: {
      sidebar: {
        "/": "New chat",
        "/computer/tasks": "Tasks",
        "/computer/artifacts": "Artifacts",
        "/computer/connectors": "Connectors",
        "/projects": "Projects",
      },
      placeholder: "How can I help you today?",
    },
    palette: {
      // #faf9f5 is a legacy marketing token the chat shell no longer reads.
      // The shell is #fcfcfb, and the warmth lives in the mid ramp.
      ground: "#fcfcfb",
      raised: "#ffffff",
      underlay: "#fbfbf9",
      text: "#0b0b0b",
      accent: "#d97757",
      ink: "#141413",
      sans: 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      serif: 'ui-serif, Georgia, "Times New Roman", Times, serif',
      mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
      // Measured on a live thread: the answer column is 736px and the
      // composer is the wider of the two at 768px.
      column: "736px",
      composerRadius: "20px",
      composerShadow:
        "0 0 0 1px rgb(20 20 19 / 0.06), 0 4px 24px rgb(20 20 19 / 0.04)",
      composerPadding: "16px 20px",
      userBubble: "rgb(20 20 19 / 0.05)",
      userPadding: "12px 16px",
      userMaxWidth: "85%",
      userRadius: "12px",
      turnGap: "24px",
      sidebarWidth: "260px",
      answerFamily: "serif",
      answerLeading: "1.75",
      motionDuration: "220ms",
      motionEase: "cubic-bezier(0.32, 0.72, 0, 1)",
    },
    darkPalette: {
      // Measured on claude.ai in dark: the page is #151515 and every raised
      // surface, composer included, is #20201f.
      ground: "#151515",
      raised: "#20201f",
      underlay: "#111111",
      text: "#f0efec",
      accent: "#d97757",
      ink: "#ffffff",
      composerBg: "#20201f",
      composerShadow: "0 4px 24px rgb(0 0 0 / 0.35)",
      userBubble: "rgb(255 255 255 / 0.05)",
    },
  },
  {
    id: "copilot",
    kind: "colour",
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
    kind: "colour",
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
    kind: "colour",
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
    kind: "colour",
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
    kind: "colour",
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
    kind: "colour",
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
    kind: "colour",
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

/**
 * Colour, and nothing else.
 *
 * This is everything a "colour" skin is allowed to emit. It repaints; it must
 * not move anything. Geometry used to live in here too, which is why picking
 * Solarized quietly narrowed the answer column and reshaped the composer: a
 * palette was rewriting --thread-content-width.
 */
function generateColourCss(p: SkinPalette): string {
  return dedent`
    /* Grounds and surfaces. */
    --bg-base: ${p.ground};
    --surface-base: ${p.ground};
    --bg-raised: ${p.raised};
    --surface-raised: ${p.raised};
    --surface-underlay: ${p.underlay};
    --bg-soft: ${alpha(p.ink, 0.07)};
    --bg-subtle: ${alpha(p.ink, 0.035)};
    --bg-inverse: ${p.text};
    --surface-inverse: ${p.text};
    --bg-backdrop: ${alpha(p.ink, 0.45)};

    /* Text. */
    --fg-primary: ${p.text};
    --fg-secondary: ${alpha(p.text, 0.65)};
    --fg-tertiary: ${alpha(p.text, 0.5)};
    --fg-disabled: ${alpha(p.text, 0.3)};
    --fg-inverse: ${p.ground};

    /*
     * Every accent token, not just the foreground one. Perplexity fills its
     * primary buttons from --accent-bg-strong and tints selections from
     * --accent-bg-selection; leaving those alone left the submit button in
     * Perplexity's teal no matter what the skin said.
     */
    --accent-fg-primary: ${p.accent};
    --accent-fg-secondary: ${alpha(p.accent, 0.65)};
    --accent-bg-strong: ${p.accentFill ?? p.accent};
    --accent-bg-soft: ${alpha(p.accent, 0.09)};
    --accent-bg-subtle: ${alpha(p.accent, 0.055)};
    --accent-bg-selection: ${alpha(p.accent, 0.24)};
    --accent-border-focus: ${p.accent};
    --accent-border-strong: ${p.accent};
    --accent-border-subtle: ${alpha(p.accent, 0.055)};

    /* Borders. --border is the one most of the page actually reads. */
    --border: ${alpha(p.ink, 0.1)};
    --border-soft: ${alpha(p.ink, 0.07)};
    --border-medium: ${alpha(p.ink, 0.14)};
    --border-focus: ${alpha(p.ink, 0.2)};
    --border-heavy: ${p.text};
    --border-inverse: ${p.ground};

    background: ${p.ground};
    color: ${p.text};
  `;
}

/**
 * Measure, type and shape. App skins only.
 *
 * Everything here moves something on the page, so a colour skin never sees it.
 * --pplx-answer is the hook the answer body reads; --pplx-serif alone does
 * nothing for a reader who has the sans answer font selected.
 */
function generateGeometryCss(p: SkinPalette): string {
  return dedent`
    --thread-content-width: ${p.column};

    --pplx-sans: ${p.sans};
    --pplx-mono: ${p.mono};
    --pplx-serif: ${p.serif ?? p.sans};
    --pplx-answer: ${p.answerFamily === "serif" ? (p.serif ?? "ui-serif, Georgia, serif") : p.sans};

    /* Consumed by _skin-base.css and _app-chrome.css. */
    --skin-composer-radius: ${p.composerRadius};
    --skin-composer-bg: ${p.composerBg ?? p.raised};
    --skin-composer-shadow: ${p.composerShadow ?? "none"};
    --skin-composer-blur: ${p.composerBackdrop ?? "none"};
    --skin-composer-padding: ${p.composerPadding ?? "12px 16px"};
    --skin-composer-ring: ${p.composerRing ?? "none"};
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
    --skin-answer-size: ${p.answerSize ?? "16px"};
    --skin-answer-leading: ${p.answerLeading ?? "1.65"};
    --skin-motion-duration: ${p.motionDuration ?? "150ms"};
    --skin-motion-ease: ${p.motionEase ?? "ease"};
    ${p.baseFontSize ? `font-size: ${p.baseFontSize};` : ""}
  `;
}

/**
 * Renames Perplexity's chrome to the target app's wording.
 *
 * Copying a layout means copying what it calls things: a sidebar reading
 * Computer / Artifacts / Customize is Perplexity's regardless of its colours.
 * Functional labels are left alone; this only renames navigation.
 *
 * The text is a real text node, so it cannot be edited from CSS. Collapsing it
 * to `font-size: 0` and drawing the replacement in `::after` is the whole
 * trick. The composer placeholder needs the other half of it: its three
 * rotating lines are absolutely positioned, so zeroing the font collapses the
 * container to nothing and the replacement never paints. There the children
 * are hidden and the container keeps its own type.
 */
function generateLabelCss(scope: string, labels: SkinLabels): string {
  const rules: string[] = [];

  for (const [href, text] of Object.entries(labels.sidebar ?? {})) {
    // `:has(.truncate)` disambiguates: the Perplexity logo is also an
    // `a[href="/"]`, and only the labelled row has a label wrapper.
    const row = `${scope} .group\\/sidebar div:has(> a[href="${href}"]):has(.truncate) .truncate`;

    rules.push(dedent`
      ${row} {
        font-size: 0 !important;
      }

      ${row}::after {
        content: "${text.replace(/"/g, '\\"')}";
        font-size: 14px;
      }
    `);
  }

  if (labels.placeholder) {
    const box = `${scope} [data-ask-input-container="true"] .pointer-events-none.select-none`;

    rules.push(dedent`
      ${box} > * {
        display: none !important;
      }

      ${box}::after {
        content: "${labels.placeholder.replace(/"/g, '\\"')}";
        font-size: 16px;
        line-height: 1.5;
      }
    `);
  }

  return rules.join("\n");
}

/**
 * Swaps Perplexity's icons for the target app's.
 *
 * Perplexity draws every icon from an inline SVG sprite of 649 Tabler symbols,
 * referenced as `<use href="#pplx-icon-NAME">`. Verified on a live thread, and
 * it is the only stable hook the page offers: the buttons around these icons
 * carry no aria-label, no data-testid and nothing but generated utility
 * classes.
 *
 * The symbol is hidden and the replacement is masked over the same box. A mask
 * rather than a background image because the glyph then paints in
 * `currentColor`, so it keeps following the theme, the hover state and the
 * disabled state exactly as the original did. `mask-size: contain` means the
 * one rule covers every size Perplexity renders the icon at, 13px to 20px.
 */
function generateIconCss(scope: string, set: SkinIconSet): string {
  const icons = SKIN_ICON_SETS[set];

  return Object.entries(icons)
    .map(([name, uri]) => {
      // `*|href`, not `href`. 79 of the 80 `<use>` elements on a thread carry
      // the attribute in the XLink namespace, so a plain `[href=...]` matches
      // exactly one icon on the page and looks, from the code, like it works.
      const target = `${scope} svg:has(> use[*|href="#pplx-icon-${name}"])`;

      return dedent`
        ${target} > use {
          display: none;
        }

        ${target} {
          background-color: currentColor;
          mask: url("${uri}") center / contain no-repeat;
        }
      `;
    })
    .join("\n");
}

/**
 * @param scopeless
 * Emit the skin against plain `body` rather than
 * `body[data-cplx-skin="<id>"]`.
 *
 * The attribute exists so a skin cannot leak into a page the reader has
 * switched away from, and it is set by an async loader. That is precisely why
 * the page flashed: the stylesheet could be in the document before first paint
 * and still do nothing, because the selector it needs does not match until a
 * storage read has resolved.
 *
 * The pre-paint copy therefore carries no attribute. It is only injected when
 * that theme is the active one, so there is nothing for it to leak into.
 */
export function generateSkinCss(
  id: string,
  { scopeless = false }: { scopeless?: boolean } = {},
): string {
  const skin = getSkin(id);

  if (skin?.palette == null) return "";

  const scope = scopeless ? "body" : `body[data-cplx-skin="${skin.id}"]`;

  // The extension owns html[data-color-scheme], and Perplexity reads it too,
  // so keying the dark block off it keeps the skin in step with the page
  // instead of pinning the page to whichever scheme the skin was drawn in.
  const darkScope = `html[data-color-scheme="dark"] ${scope}`;

  const dark = skin.darkPalette
    ? { ...skin.palette, ...skin.darkPalette }
    : null;

  const isApp = skin.kind === "app";

  return [
    // The base only ever drives geometry, so a colour skin must not load it.
    isApp ? skinBaseCss : "",
    `${scope} {\n${generateColourCss(skin.palette)}\n}`,
    dark ? `${darkScope} {\n${generateColourCss(dark)}\n}` : "",
    isApp ? `${scope} {\n${generateGeometryCss(skin.palette)}\n}` : "",
    // Only an app skin moves and removes things. A colour skin that hid the
    // Answer/Links tabs would be taking away a feature to change a palette.
    isApp ? `${scope} {\n${appChromeCss}\n}` : "",
    skin.iconSet ? generateIconCss(scope, skin.iconSet) : "",
    skin.labels ? generateLabelCss(scope, skin.labels) : "",
    isApp && skin.extraCss ? `${scope} {\n${skin.extraCss}\n}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
