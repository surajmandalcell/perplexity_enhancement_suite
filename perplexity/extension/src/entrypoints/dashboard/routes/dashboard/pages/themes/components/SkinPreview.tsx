import {
  getSkin,
  type Skin,
  type SkinPalette,
} from "@/entrypoints/core-plugins/custom-themes/themes/skins";

/**
 * A drawn preview, not a screenshot.
 *
 * Every value comes from the skin's own palette, so the picture cannot drift
 * from what applying the skin actually does, and it carries no conversation:
 * the sample text is fixed and the shapes are empty. That rules out leaking a
 * thread into a settings page by construction rather than by remembering to
 * crop one.
 */

/** Preview pixels per real pixel. A 240px rail lands at 62px here. */
const SCALE = 0.26;

/** Scales every px length in a value, so a four-corner radius survives. */
function scaleLengths(value: string | undefined, fallback: string): string {
  return (value ?? fallback).replace(
    /(-?[\d.]+)px/g,
    (_, n: string) => `${(parseFloat(n) * SCALE).toFixed(2)}px`,
  );
}

function scalar(value: string | undefined, fallback: number): number {
  const parsed = parseFloat(value ?? "");
  return (Number.isFinite(parsed) ? parsed : fallback) * SCALE;
}

const FALLBACK: SkinPalette = {
  ground: "#fdfbfa",
  raised: "#ffffff",
  underlay: "#f6f4f2",
  text: "#1c1c1c",
  accent: "#016a71",
  ink: "#271a00",
  sans: "system-ui, sans-serif",
  mono: "ui-monospace, monospace",
  column: "768px",
  composerRadius: "16px",
  userBubble: "rgb(0 0 0 / 0.05)",
  userRadius: "12px",
  userPadding: "10px 16px",
  userMaxWidth: "80%",
  turnGap: "24px",
};

export function resolvePalette(
  skin: Skin | undefined,
  scheme: "light" | "dark",
): SkinPalette {
  if (skin?.palette == null) return FALLBACK;

  return scheme === "dark" && skin.darkPalette
    ? { ...skin.palette, ...skin.darkPalette }
    : skin.palette;
}

type SkinPreviewProps = {
  skinId: string;
  scheme: "light" | "dark";
  className?: string;
};

export default function SkinPreview({
  skinId,
  scheme,
  className,
}: SkinPreviewProps) {
  const skin = getSkin(skinId);
  const p = resolvePalette(skin, scheme);

  const serif = p.answerFamily === "serif";
  const answerFamily = serif
    ? 'ui-serif, Georgia, Cambria, "Times New Roman", serif'
    : p.sans;

  const line = (width: string) => (
    <div
      style={{
        width,
        height: 2,
        borderRadius: 1,
        background: p.text,
        opacity: 0.26,
      }}
    />
  );

  const navRow = (width: string, active = false) => (
    <div
      style={{
        width,
        height: 5,
        borderRadius: scaleLengths(p.navRadius, "8px"),
        background: active ? p.accent : p.text,
        opacity: active ? 0.85 : 0.16,
      }}
    />
  );

  return (
    <div
      aria-hidden
      className={className}
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: p.ground,
        fontFamily: p.sans,
        overflow: "hidden",
      }}
    >
      {/* Rail */}
      <div
        style={{
          width: scalar(p.sidebarWidth, 240),
          flexShrink: 0,
          background: p.sidebarBg ?? p.underlay,
          padding: "7px 5px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <div
          style={{
            width: 14,
            height: 5,
            borderRadius: 2,
            background: p.accent,
            marginBottom: 3,
          }}
        />
        {navRow("100%", true)}
        {navRow("82%")}
        {navRow("68%")}
        {navRow("74%")}
      </div>

      {/* Thread */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "8px 9px 7px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: scalar(p.turnGap, 24),
          }}
        >
          {/* The user's turn: a bubble, right aligned, at the skin's shape. */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div
              style={{
                maxWidth: p.userMaxWidth,
                background: p.userBubble,
                borderRadius: scaleLengths(p.userRadius, "12px"),
                padding: scaleLengths(p.userPadding, "10px 16px"),
                boxShadow: p.userRing ?? "none",
                color: p.text,
                fontSize: 5.5,
                lineHeight: 1.3,
                whiteSpace: "nowrap",
              }}
            >
              How does this look?
            </div>
          </div>

          {/* The answer: flat, full measure, in the skin's reading face. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              fontFamily: answerFamily,
            }}
          >
            <div
              style={{
                fontSize: 5.5,
                lineHeight: 1.35,
                color: p.text,
                opacity: 0.88,
              }}
            >
              Like this, in its own type.
            </div>
            {line("92%")}
            {line("78%")}
            {line("54%")}
          </div>
        </div>

        {/* Composer */}
        <div
          style={{
            background: p.composerBg ?? p.raised,
            borderRadius: scaleLengths(p.composerRadius, "16px"),
            boxShadow:
              [p.composerRing, p.composerShadow].filter(Boolean).join(", ") ||
              "none",
            padding: "6px 7px",
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginTop: 6,
          }}
        >
          {line("46%")}
          <div
            style={{
              marginLeft: "auto",
              width: 7,
              height: 7,
              borderRadius: 999,
              background: p.accent,
              opacity: 0.9,
            }}
          />
        </div>
      </div>
    </div>
  );
}
