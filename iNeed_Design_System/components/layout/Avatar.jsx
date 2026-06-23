import React from "react";

const SIZES = { sm: 32, md: 40, lg: 56, xl: 72 };

/**
 * Avatar — image, initials, or icon fallback. Soft pastel default background.
 */
export function Avatar({
  src,
  name = "",
  size = "md",
  tone = "primary",
  icon = null,
  style = {},
  ...rest
}) {
  const px = SIZES[size] || (typeof size === "number" ? size : 40);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const tones = {
    primary: { bg: "var(--color-primary-soft)", fg: "var(--color-primary-700)" },
    accent: { bg: "var(--color-accent-soft)", fg: "var(--color-accent-700)" },
    neutral: { bg: "var(--color-surface-sunken)", fg: "var(--color-text-secondary)" },
  };
  const t = tones[tone] || tones.primary;

  return (
    <div
      style={{
        width: px, height: px, flex: "none", borderRadius: "var(--radius-full)",
        background: t.bg, color: t.fg, overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-family-base)", fontWeight: "var(--font-weight-bold)",
        fontSize: px * 0.38, lineHeight: 1, userSelect: "none",
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : icon ? (
        icon
      ) : (
        initials || "?"
      )}
    </div>
  );
}
