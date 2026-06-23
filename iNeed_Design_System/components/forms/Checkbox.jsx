import React from "react";
import { Icon } from "../icon/Icon.jsx";

/** Checkbox with label. Controlled via `checked` / `onChange`. */
export function Checkbox({
  label,
  checked = false,
  disabled = false,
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
        id={fid} type="checkbox" checked={checked} disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked, e)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span
        aria-hidden="true"
        style={{
          width: 22, height: 22, flex: "none", borderRadius: 7,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: checked ? "var(--color-primary-bold)" : "var(--color-surface)",
          border: `1.5px solid ${checked ? "var(--color-primary-bold)" : "var(--color-border-strong)"}`,
          color: "#fff", transition: "background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
        }}
      >
        {checked && <Icon name="check" size={15} strokeWidth={3} />}
      </span>
      {label && (
        <span style={{ fontSize: "var(--body-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-primary)" }}>
          {label}
        </span>
      )}
    </label>
  );
}
