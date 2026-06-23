import React from "react";

/**
 * Segmented control — a row of mutually-exclusive options with a sliding
 * active pill. Reusable for income bracket, age band, calendar view (월/주/일),
 * and any short single-choice setting.
 */
export function SegmentedControl({
  options = [],
  value,
  onChange,
  fullWidth = true,
  size = "md",
  style = {},
}) {
  const norm = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const idx = Math.max(0, norm.findIndex((o) => o.value === value));
  const h = size === "lg" ? 48 : 40;

  return (
    <div
      style={{
        position: "relative", display: "inline-flex", width: fullWidth ? "100%" : "auto",
        padding: 4, gap: 4, height: h, boxSizing: "border-box",
        background: "var(--color-surface-sunken)", borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-family-base)", ...style,
      }}
    >
      {/* sliding indicator */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", top: 4, bottom: 4,
          left: `calc(4px + ${idx} * ((100% - 8px) / ${norm.length}))`,
          width: `calc((100% - 8px) / ${norm.length})`,
          background: "var(--color-surface)", borderRadius: "var(--radius-sm)",
          boxShadow: "var(--shadow-subtle)",
          transition: "left var(--duration-base) var(--ease-out)",
        }}
      />
      {norm.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value} type="button" onClick={() => onChange && onChange(o.value)}
            style={{
              position: "relative", zIndex: 1, flex: fullWidth ? 1 : "none",
              padding: fullWidth ? 0 : "0 16px", border: "none", background: "transparent",
              fontFamily: "inherit", fontSize: "var(--label-size)",
              fontWeight: active ? "var(--font-weight-bold)" : "var(--font-weight-medium)",
              color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)",
              cursor: "pointer", transition: "color var(--duration-fast) var(--ease-standard)",
              WebkitTapHighlightColor: "transparent", whiteSpace: "nowrap",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
