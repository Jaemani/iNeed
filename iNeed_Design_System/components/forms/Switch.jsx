import React from "react";

const SIZES = {
  md: { w: 48, h: 28, knob: 22 },
  sm: { w: 40, h: 24, knob: 18 },
};

/** On/off switch. Controlled via `checked` / `onChange`. */
export function Switch({
  checked = false,
  disabled = false,
  size = "md",
  onChange,
  label,
  id,
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const fid = id || React.useId();
  const pad = (s.h - s.knob) / 2;
  const toggle = () => !disabled && onChange && onChange(!checked);

  const control = (
    <button
      type="button" role="switch" aria-checked={checked} aria-labelledby={label ? fid : undefined}
      disabled={disabled} onClick={toggle}
      style={{
        position: "relative", width: s.w, height: s.h, flex: "none", padding: 0,
        borderRadius: "var(--radius-full)", border: "none", cursor: disabled ? "not-allowed" : "pointer",
        background: checked ? "var(--color-primary-bold)" : "var(--color-neutral-300)",
        opacity: disabled ? 0.5 : 1,
        transition: "background var(--duration-base) var(--ease-standard)",
        WebkitTapHighlightColor: "transparent",
      }}
      {...rest}
    >
      <span style={{
        position: "absolute", top: pad, left: checked ? s.w - s.knob - pad : pad,
        width: s.knob, height: s.knob, borderRadius: "var(--radius-full)", background: "#fff",
        boxShadow: "var(--shadow-subtle)",
        transition: "left var(--duration-base) var(--ease-out)",
      }} />
    </button>
  );

  if (!label) return control;
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: "var(--font-family-base)", cursor: disabled ? "not-allowed" : "pointer", ...style }}>
      {control}
      <span id={fid} style={{ fontSize: "var(--body-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-primary)" }}>{label}</span>
    </label>
  );
}
