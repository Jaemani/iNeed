import React from "react";

/**
 * Card foundation — the base surface for all content tiles. Intentionally
 * generic at seed stage: compose it into ArticleCard / PolicyCard / etc later.
 *
 * surface: default | subtle | interactive
 * padding: compact | default | spacious | none
 * border:  none | default | selected
 */
export function Card({
  surface = "default",
  padding = "default",
  border = "default",
  selected = false,
  onClick,
  as = "div",
  style = {},
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const interactive = surface === "interactive" || !!onClick;

  const bg = {
    default: "var(--color-surface)",
    subtle: "var(--color-surface-subtle)",
    interactive: hover ? "var(--color-surface-subtle)" : "var(--color-surface)",
  }[surface] || "var(--color-surface)";

  const pad = {
    none: 0,
    compact: "var(--card-pad-compact)",
    default: "var(--card-pad-default)",
    spacious: "var(--card-pad-spacious)",
  }[padding];

  const isSel = selected || border === "selected";
  const borderStyle = border === "none" && !isSel
    ? "1.5px solid transparent"
    : isSel
    ? "1.5px solid var(--color-primary-500)"
    : "1px solid var(--color-border)";

  const Tag = as;
  return (
    <Tag
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => interactive && setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        boxSizing: "border-box", background: bg, padding: pad,
        border: borderStyle, borderRadius: "var(--radius-lg)",
        boxShadow: isSel ? "0 0 0 3px var(--color-primary-100)" : "var(--shadow-subtle)",
        cursor: interactive ? "pointer" : "default",
        transform: active && interactive ? "scale(0.99)" : "scale(1)",
        transition: "transform var(--duration-fast) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard), background var(--duration-fast) var(--ease-standard)",
        fontFamily: "var(--font-family-base)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
