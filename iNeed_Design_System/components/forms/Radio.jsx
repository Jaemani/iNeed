import React from "react";

/** Radio with label. Controlled via `checked` / `onChange`. */
export function Radio({
  label,
  checked = false,
  disabled = false,
  name,
  value,
  onChange,
  id,
  style = {},
  ...rest
}) {
  const fid = id || React.useId();
  return (
    <label
      htmlFor={fid}
      style={{
        display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "var(--font-family-base)", opacity: disabled ? 0.5 : 1, ...style,
      }}
    >
      <input
        id={fid} type="radio" name={name} value={value} checked={checked} disabled={disabled}
        onChange={(e) => onChange && onChange(value, e)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span
        aria-hidden="true"
        style={{
          width: 22, height: 22, flex: "none", borderRadius: "var(--radius-full)",
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "var(--color-surface)",
          border: `1.5px solid ${checked ? "var(--color-primary-bold)" : "var(--color-border-strong)"}`,
          transition: "border-color var(--duration-fast) var(--ease-standard)",
        }}
      >
        <span style={{
          width: 11, height: 11, borderRadius: "var(--radius-full)",
          background: "var(--color-primary-bold)",
          transform: checked ? "scale(1)" : "scale(0)",
          transition: "transform var(--duration-fast) var(--ease-out)",
        }} />
      </span>
      {label && (
        <span style={{ fontSize: "var(--body-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-primary)" }}>
          {label}
        </span>
      )}
    </label>
  );
}
