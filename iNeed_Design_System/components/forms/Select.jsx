import React from "react";
import { Icon } from "../icon/Icon.jsx";

/**
 * Native select styled to match Input, with a chevron affordance.
 * `options` is an array of { value, label } or plain strings.
 */
export function Select({
  label,
  hint,
  error,
  options = [],
  size = "md",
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
  const height = size === "lg" ? 52 : 44;
  const borderColor = error
    ? "var(--color-danger)"
    : focus
    ? "var(--color-border-focus)"
    : "var(--color-border-strong)";
  const norm = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "var(--font-family-base)", ...style }}>
      {label && (
        <label htmlFor={fid} style={{ fontSize: "var(--label-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)" }}>
          {label}
        </label>
      )}
      <div
        style={{
          position: "relative", display: "flex", alignItems: "center",
          height, background: disabled ? "var(--color-surface-sunken)" : "var(--color-surface)",
          border: `1.5px solid ${borderColor}`, borderRadius: "var(--radius-md)",
          boxShadow: focus && !error ? "var(--shadow-focus)" : "none",
          transition: "border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
        }}
      >
        <select
          id={fid}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            appearance: "none", WebkitAppearance: "none", MozAppearance: "none",
            flex: 1, height: "100%", border: "none", outline: "none", background: "transparent",
            padding: "0 40px 0 14px", fontFamily: "inherit", fontSize: "var(--body-size)",
            fontWeight: "var(--font-weight-medium)",
            color: value ? "var(--color-text-primary)" : "var(--color-text-tertiary)", cursor: "pointer",
          }}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {norm.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <span style={{ position: "absolute", right: 12, pointerEvents: "none", color: "var(--color-text-secondary)", display: "flex" }}>
          <Icon name="chevron-down" size={20} />
        </span>
      </div>
      {(error || hint) && (
        <span style={{ fontSize: "var(--caption-size)", color: error ? "var(--color-danger-text)" : "var(--color-text-tertiary)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
