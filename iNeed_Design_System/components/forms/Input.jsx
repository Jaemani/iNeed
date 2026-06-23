import React from "react";

const SIZES = {
  md: { height: 44, font: "var(--body-size)", pad: 14 },
  lg: { height: 52, font: "var(--body-size)", pad: 16 },
};

/**
 * Text input with optional label, helper/error text, and leading icon.
 */
export function Input({
  label,
  hint,
  error,
  leftIcon = null,
  size = "md",
  disabled = false,
  id,
  value,
  onChange,
  placeholder,
  type = "text",
  style = {},
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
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
      <div
        style={{
          display: "flex", alignItems: "center", gap: 8,
          height: s.height, padding: `0 ${s.pad}px`,
          background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
          border: `1.5px solid ${borderColor}`,
          borderRadius: "var(--radius-md)",
          boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
          transition: "border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
        }}
      >
        {leftIcon && <span style={{ color: "var(--color-text-tertiary)", display: "flex" }}>{leftIcon}</span>}
        <input
          id={fid}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1, border: "none", outline: "none", background: "transparent",
            fontFamily: "inherit", fontSize: s.font, fontWeight: "var(--font-weight-medium)",
            color: "var(--color-text-primary)", minWidth: 0, padding: 0,
          }}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <span style={{ fontSize: "var(--caption-size)", color: error ? "var(--color-danger-text)" : "var(--color-text-tertiary)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
