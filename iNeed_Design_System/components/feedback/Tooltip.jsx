import React from "react";

/** Tooltip — hover/focus label. Wraps a single trigger child. */
export function Tooltip({ label, placement = "top", children, style = {} }) {
  const [open, setOpen] = React.useState(false);
  const pos = {
    top: { bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    bottom: { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    left: { right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" },
    right: { left: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" },
  }[placement];

  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <span
        role="tooltip"
        style={{
          position: "absolute", zIndex: 50, ...pos,
          padding: "6px 10px", borderRadius: "var(--radius-sm)",
          background: "var(--color-neutral-900)", color: "#fff",
          fontFamily: "var(--font-family-base)", fontSize: "var(--caption-size)",
          fontWeight: "var(--font-weight-medium)", lineHeight: 1.3, whiteSpace: "nowrap",
          boxShadow: "var(--shadow-floating)",
          opacity: open ? 1 : 0, pointerEvents: "none",
          transition: "opacity var(--duration-fast) var(--ease-standard)",
          ...style,
        }}
      >
        {label}
      </span>
    </span>
  );
}
