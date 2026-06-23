import React from "react";
import { Icon } from "../icon/Icon.jsx";

const TONES = {
  neutral: { icon: null, color: "var(--color-text-primary)", accent: "var(--color-primary-400)" },
  success: { icon: "check", color: "var(--color-success-text)", accent: "var(--color-success)" },
  warning: { icon: "alert-triangle", color: "var(--color-warning-text)", accent: "var(--color-warning)" },
  danger: { icon: "info", color: "var(--color-danger-text)", accent: "var(--color-danger)" },
  info: { icon: "bell", color: "var(--color-primary-700)", accent: "var(--color-primary-500)" },
};

/**
 * Toast — a transient message card. Render inside a fixed container; this is
 * the visual unit (does not manage its own timer/queue).
 */
export function Toast({ tone = "neutral", title, message, onClose, action, style = {} }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <div
      role="status"
      style={{
        display: "flex", alignItems: "flex-start", gap: 12,
        width: "100%", maxWidth: 360, padding: "14px 16px",
        background: "var(--color-surface)", borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-floating)", border: "1px solid var(--color-border)",
        borderLeft: `4px solid ${t.accent}`, fontFamily: "var(--font-family-base)",
        ...style,
      }}
    >
      {t.icon && (
        <span style={{ color: t.accent, display: "flex", marginTop: 1 }}>
          <Icon name={t.icon} size={20} />
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontSize: "var(--label-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)" }}>{title}</div>}
        {message && <div style={{ fontSize: "var(--body-sm-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-secondary)", marginTop: title ? 2 : 0, lineHeight: 1.5 }}>{message}</div>}
        {action && <div style={{ marginTop: 8 }}>{action}</div>}
      </div>
      {onClose && (
        <button
          type="button" aria-label="닫기" onClick={onClose}
          style={{ border: "none", background: "transparent", color: "var(--color-text-tertiary)", cursor: "pointer", padding: 2, display: "flex" }}
        >
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  );
}
