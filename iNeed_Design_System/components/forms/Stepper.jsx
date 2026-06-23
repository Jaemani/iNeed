import React from "react";
import { Icon } from "../icon/Icon.jsx";

/**
 * Number stepper with − / + controls. For settings like number of children,
 * reminder interval (days), age in months, etc. Supports a unit suffix.
 */
export function Stepper({
  value = 0,
  min = 0,
  max = 99,
  step = 1,
  unit = "",
  disabled = false,
  onChange,
  size = "md",
  style = {},
}) {
  const h = size === "lg" ? 52 : 44;
  const btn = h - 8;
  const set = (next) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (clamped !== value) onChange && onChange(clamped);
  };
  const StepBtn = ({ icon, onClick, off }) => {
    const [hover, setHover] = React.useState(false);
    return (
      <button
        type="button" disabled={off} onClick={onClick}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        aria-label={icon === "minus" ? "감소" : "증가"}
        style={{
          width: btn, height: btn, flex: "none", display: "flex", alignItems: "center", justifyContent: "center",
          borderRadius: "var(--radius-sm)", border: "none",
          background: off ? "transparent" : hover ? "var(--color-primary-soft)" : "var(--color-surface)",
          color: off ? "var(--color-text-tertiary)" : "var(--color-primary-soft-text)",
          cursor: off ? "not-allowed" : "pointer",
          transition: "background var(--duration-fast) var(--ease-standard)",
        }}
      >
        <Icon name={icon} size={20} strokeWidth={2.5} />
      </button>
    );
  };

  return (
    <div
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "space-between",
        height: h, padding: 4, gap: 4, minWidth: 132, boxSizing: "border-box",
        background: "var(--color-surface)", border: "1.5px solid var(--color-border-strong)",
        borderRadius: "var(--radius-md)", fontFamily: "var(--font-family-base)",
        opacity: disabled ? 0.5 : 1, ...style,
      }}
    >
      <StepBtn icon="minus" off={disabled || value <= min} onClick={() => set(value - step)} />
      <span style={{ fontSize: "var(--h3-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)", minWidth: 28, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>
        {value}{unit && <span style={{ fontSize: "var(--caption-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-secondary)", marginLeft: 2 }}>{unit}</span>}
      </span>
      <StepBtn icon="plus" off={disabled || value >= max} onClick={() => set(value + step)} />
    </div>
  );
}
