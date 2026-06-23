import React from "react";

const TONES = {
  primary: { soft: ["var(--color-primary-soft)", "var(--color-primary-soft-text)"], solid: ["var(--color-primary-bold)", "#fff"] },
  accent:  { soft: ["var(--color-accent-soft)", "var(--color-accent-text)"], solid: ["var(--color-accent-500)", "#fff"] },
  success: { soft: ["var(--color-success-soft)", "var(--color-success-text)"], solid: ["var(--color-success)", "#fff"] },
  warning: { soft: ["var(--color-warning-soft)", "var(--color-warning-text)"], solid: ["var(--color-warning)", "#fff"] },
  danger:  { soft: ["var(--color-danger-soft)", "var(--color-danger-text)"], solid: ["var(--color-danger)", "#fff"] },
  neutral: { soft: ["var(--color-surface-sunken)", "var(--color-text-secondary)"], solid: ["var(--color-neutral-700)", "#fff"] },
};

/** Compact status label. e.g. D-7, 신청 가능, 마감 임박. */
export function Badge({ children, tone = "primary", variant = "soft", dot = false, style = {}, ...rest }) {
  const t = TONES[tone] || TONES.primary;
  const [bg, fg] = t[variant] || t.soft;
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        height: 24, padding: "0 10px", borderRadius: "var(--radius-full)",
        background: bg, color: fg, fontFamily: "var(--font-family-base)",
        fontSize: "var(--caption-size)", fontWeight: "var(--font-weight-bold)",
        letterSpacing: "0.01em", lineHeight: 1, whiteSpace: "nowrap", ...style,
      }}
      {...rest}
    >
      {dot && <span style={{ width: 6, height: 6, borderRadius: "var(--radius-full)", background: "currentColor" }} />}
      {children}
    </span>
  );
}
