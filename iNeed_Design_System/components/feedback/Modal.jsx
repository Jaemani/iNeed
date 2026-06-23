import React from "react";
import { IconButton } from "../buttons/IconButton.jsx";

/**
 * Modal dialog with backdrop. Mobile-friendly: centers on desktop, can render
 * as a bottom sheet. Controlled via `open` / `onClose`.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer = null,
  sheet = false,
  width = 420,
  showClose = true,
}) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        display: "flex", alignItems: sheet ? "flex-end" : "center", justifyContent: "center",
        padding: sheet ? 0 : "var(--space-5)",
        background: "rgba(26, 42, 47, 0.45)",
        backdropFilter: "blur(2px)", WebkitBackdropFilter: "blur(2px)",
        fontFamily: "var(--font-family-base)",
      }}
    >
      <div
        role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
        style={{
          width: sheet ? "100%" : "100%", maxWidth: sheet ? "none" : width,
          background: "var(--color-surface)",
          borderRadius: sheet ? "var(--radius-xl) var(--radius-xl) 0 0" : "var(--radius-xl)",
          boxShadow: "var(--shadow-modal)", overflow: "hidden",
          maxHeight: "90vh", display: "flex", flexDirection: "column",
        }}
      >
        {(title || showClose) && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "var(--space-5) var(--space-5) var(--space-3)" }}>
            <h2 style={{ margin: 0, fontSize: "var(--h2-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)", letterSpacing: "var(--h2-spacing)" }}>
              {title}
            </h2>
            {showClose && <IconButton name="x" variant="ghost" aria-label="닫기" onClick={onClose} />}
          </div>
        )}
        <div style={{ padding: "0 var(--space-5) var(--space-5)", overflowY: "auto", fontSize: "var(--body-size)", fontWeight: "var(--font-weight-medium)", lineHeight: "var(--body-line)", color: "var(--color-text-secondary)" }}>
          {children}
        </div>
        {footer && (
          <div style={{ display: "flex", gap: "var(--space-2)", padding: "var(--space-4) var(--space-5)", borderTop: "1px solid var(--color-border)" }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
