/* global React */
const { IconButton, Icon } = window.INeedDesignSystem_a33be3;

const TABS = [
  { id: "calendar", icon: "calendar", label: "캘린더" },
  { id: "policy", icon: "wallet", label: "지원금" },
  { id: "reminders", icon: "bell", label: "리마인더" },
];

/** Phone frame + top app bar + bottom tab nav. Children render in the scroll area. */
function AppShell({ tab, onTab, onOpenSettings, title, children }) {
  return (
    <div style={{
      width: 390, height: 800, margin: "0 auto", position: "relative",
      background: "var(--color-bg)", borderRadius: 40, overflow: "hidden",
      boxShadow: "var(--shadow-modal)", border: "1px solid var(--color-border)",
      fontFamily: "var(--font-family-base)", display: "flex", flexDirection: "column",
    }}>
      {/* Top app bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "52px 20px 14px", background: "var(--color-surface)",
        borderBottom: "1px solid var(--color-border)", flex: "none",
      }}>
        {title ? (
          <h1 style={{ margin: 0, fontSize: "var(--h1-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)", letterSpacing: "var(--h1-spacing)" }}>{title}</h1>
        ) : (
          <img src={(window.__resources && window.__resources.ineedLogo) || "../../assets/logos/ineed-logo-en.png"} alt="iNeed" style={{ height: 26 }} />
        )}
        <div style={{ display: "flex", gap: 4 }}>
          <IconButton name="bell" variant="ghost" aria-label="알림" />
          <IconButton name="settings" variant="ghost" aria-label="설정" onClick={onOpenSettings} />
        </div>
      </div>

      {/* Scroll area */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px var(--screen-gutter, 20px) 96px" }}>
        {children}
      </div>

      {/* Bottom tab nav */}
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0,
        display: "flex", padding: "8px 12px 24px", gap: 4,
        background: "var(--color-surface)", borderTop: "1px solid var(--color-border)",
      }}>
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button key={t.id} type="button" onClick={() => onTab(t.id)}
              style={{
                flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                padding: "8px 0", border: "none", background: "transparent", cursor: "pointer",
                color: active ? "var(--color-primary-700)" : "var(--color-text-tertiary)",
              }}>
              <Icon name={t.icon} size={24} strokeWidth={active ? 2.4 : 2} />
              <span style={{ fontSize: 11, fontWeight: active ? 700 : 500 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

window.AppShell = AppShell;
