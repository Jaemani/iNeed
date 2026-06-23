import React from "react";

const SIZES = {
  sm: { height: 36, padding: "0 14px", font: "var(--body-sm-size)", radius: "var(--radius-md)", gap: 6 },
  md: { height: 44, padding: "0 18px", font: "var(--label-size)", radius: "var(--radius-md)", gap: 8 },
  lg: { height: 52, padding: "0 24px", font: "var(--body-size)", radius: "var(--radius-lg)", gap: 8 },
};

/* One color family for buttons (sky blue). Emphasis comes from fill weight,
   not from changing hue: solid → tonal → outline → text. `danger` is the only
   semantic exception and is kept deliberately quiet (tonal, not a loud fill). */
const VARIANTS = {
  // solid brand sky, white text — the single emphasis color (main CTA)
  primary: {
    bg: "var(--color-primary-bold)", color: "#fff", border: "transparent",
    hoverBg: "var(--color-primary-bold-hover)", activeBg: "var(--color-primary-bold-hover)", shadow: true,
  },
  // alias kept for compatibility — same as primary (stays in family)
  bold: {
    bg: "var(--color-primary-bold)", color: "#fff", border: "transparent",
    hoverBg: "var(--color-primary-bold-hover)", activeBg: "var(--color-primary-bold-hover)", shadow: true,
  },
  // alias kept for compatibility — routed into the sky family (no pink on buttons)
  accent: {
    bg: "var(--color-primary-bold)", color: "#fff", border: "transparent",
    hoverBg: "var(--color-primary-bold-hover)", activeBg: "var(--color-primary-bold-hover)", shadow: true,
  },
  // tonal sky — soft fill, sky text (secondary emphasis, same family)
  secondary: {
    bg: "var(--color-primary-soft)", color: "var(--color-primary-soft-text)", border: "transparent",
    hoverBg: "var(--color-primary-soft-hover)", activeBg: "var(--color-primary-soft-hover)",
  },
  // outline — white surface, sky border + sky text
  outline: {
    bg: "var(--color-surface)", color: "var(--color-primary-700)", border: "var(--color-primary-300)",
    hoverBg: "var(--color-primary-50)", activeBg: "var(--color-primary-100)",
  },
  // text-only sky
  ghost: {
    bg: "transparent", color: "var(--color-primary-soft-text)", border: "transparent",
    hoverBg: "var(--color-primary-soft)", activeBg: "var(--color-primary-soft-hover)",
  },
  // destructive — quiet tonal red, only semantic exception to the sky family
  danger: {
    bg: "var(--color-danger-soft)", color: "var(--color-danger-text)", border: "transparent",
    hoverBg: "var(--color-danger-soft)", activeBg: "var(--color-danger-soft)",
  },
};

/**
 * iNeed primary button. Soft, rounded, calm.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  type = "button",
  onClick,
  children,
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const bg = disabled ? "var(--color-neutral-200)" : active ? v.activeBg : hover ? v.hoverBg : v.bg;
  const color = disabled ? "var(--color-text-tertiary)" : v.color;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: s.gap, height: s.height, padding: s.padding, width: fullWidth ? "100%" : "auto",
        fontFamily: "var(--font-family-base)", fontSize: s.font, fontWeight: "var(--font-weight-medium)",
        letterSpacing: 0, lineHeight: 1,
        color, background: bg,
        border: `1.5px solid ${v.border === "transparent" ? "transparent" : v.border}`,
        borderRadius: s.radius, cursor: disabled ? "not-allowed" : "pointer",
        transition: `background var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)`,
        transform: active && !disabled ? "scale(0.98)" : "scale(1)",
        boxShadow: v.shadow && !disabled ? "var(--shadow-subtle)" : "none",
        WebkitTapHighlightColor: "transparent", userSelect: "none",
        ...style,
      }}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
