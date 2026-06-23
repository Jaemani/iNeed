import React from "react";
import { Icon } from "../icon/Icon.jsx";

/**
 * Chip — selectable filter token or input tag. Use for policy category
 * filters (전체 / 출산 / 양육 / 의료), and removable selections.
 */
export function Chip({
  children,
  selected = false,
  leftIcon = null,
  onRemove,
  onClick,
  disabled = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const clickable = !!onClick || onRemove !== undefined;
  return (
    <span
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        height: 36, padding: onRemove ? "0 8px 0 14px" : "0 14px",
        borderRadius: "var(--radius-full)", fontFamily: "var(--font-family-base)",
        fontSize: "var(--label-size)", fontWeight: "var(--font-weight-bold)", lineHeight: 1,
        cursor: disabled ? "not-allowed" : clickable ? "pointer" : "default",
        opacity: disabled ? 0.5 : 1, whiteSpace: "nowrap",
        background: selected ? "var(--color-primary-soft)" : hover && clickable ? "var(--color-surface-sunken)" : "var(--color-surface)",
        color: selected ? "var(--color-primary-soft-text)" : "var(--color-text-secondary)",
        border: `1.5px solid ${selected ? "var(--color-primary-300)" : "var(--color-border)"}`,
        transition: "background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
        ...style,
      }}
      {...rest}
    >
      {leftIcon}
      {children}
      {onRemove && (
        <button
          type="button" aria-label="제거"
          onClick={(e) => { e.stopPropagation(); onRemove(e); }}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            width: 20, height: 20, padding: 0, border: "none", borderRadius: "var(--radius-full)",
            background: "transparent", color: "inherit", cursor: "pointer", opacity: 0.7,
          }}
        >
          <Icon name="x" size={14} strokeWidth={2.5} />
        </button>
      )}
    </span>
  );
}
