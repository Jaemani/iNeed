import React from "react";
import { Icon } from "../icon/Icon.jsx";

const SIZES = {
  sm: { box: 36, icon: 18 },
  md: { box: 44, icon: 22 },
  lg: { box: 52, icon: 26 },
};

const VARIANTS = {
  ghost: { bg: "transparent", color: "var(--color-text-secondary)", hoverBg: "var(--color-surface-sunken)", border: "transparent" },
  soft: { bg: "var(--color-primary-soft)", color: "var(--color-primary-soft-text)", hoverBg: "var(--color-primary-soft-hover)", border: "transparent" },
  surface: { bg: "var(--color-surface)", color: "var(--color-text-secondary)", hoverBg: "var(--color-surface-sunken)", border: "var(--color-border)" },
};

/**
 * Square icon-only button. Used for the top-right settings affordance,
 * calendar nav arrows, and toolbar actions.
 */
export function IconButton({
  icon,
  name,
  variant = "ghost",
  size = "md",
  disabled = false,
  "aria-label": ariaLabel,
  onClick,
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.ghost;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: s.box, height: s.box, padding: 0,
        color: disabled ? "var(--color-text-tertiary)" : v.color,
        background: disabled ? "transparent" : hover ? v.hoverBg : v.bg,
        border: `1px solid ${v.border === "transparent" ? "transparent" : v.border}`,
        borderRadius: "var(--radius-md)", cursor: disabled ? "not-allowed" : "pointer",
        transition: "background var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)",
        transform: active && !disabled ? "scale(0.94)" : "scale(1)",
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
      {...rest}
    >
      {icon || (name ? <Icon name={name} size={s.icon} /> : null)}
    </button>
  );
}
