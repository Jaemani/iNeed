import React from "react";

/** Multi-line text input. Auto-min-height, same chrome as Input. */
export function Textarea({
  label,
  hint,
  error,
  rows = 4,
  disabled = false,
  id,
  value,
  onChange,
  placeholder,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const borderColor = error
    ? "var(--color-danger)"
    : focus
    ? "var(--color-border-focus)"
    : "var(--color-border-strong)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "var(--font-family-base)", ...style }}>
      {label && (
        <label htmlFor={fid} style={{ fontSize: "var(--label-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)" }}>
          {label}
        </label>
      )}
      <textarea
        id={fid}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          resize: "vertical", padding: "12px 14px",
          background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
          border: `1.5px solid ${borderColor}`, borderRadius: "var(--radius-md)",
          boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
          fontFamily: "inherit", fontSize: "var(--body-size)", fontWeight: "var(--font-weight-medium)",
          lineHeight: "var(--body-line)", color: "var(--color-text-primary)", outline: "none",
          transition: "border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
        }}
        {...rest}
      />
      {(error || hint) && (
        <span style={{ fontSize: "var(--caption-size)", color: error ? "var(--color-danger-text)" : "var(--color-text-tertiary)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
