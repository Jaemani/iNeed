import React from "react";
import { Card } from "../layout/Card.jsx";
import { Icon } from "../icon/Icon.jsx";
import { Avatar } from "../layout/Avatar.jsx";

/**
 * ReminderCard — recurring childcare reminder (e.g. 쪽쪽이 교체, 칫솔 교체,
 * 영양제). Shows next-due timing with an urgency tone and a quick "완료" action.
 */
export function ReminderCard({
  title,
  icon = "clock",
  interval,
  due,
  urgency = "normal",
  done = false,
  onDone,
  onClick,
  style = {},
}) {
  const tones = {
    overdue: { bg: "var(--color-danger-soft)", fg: "var(--color-danger-text)" },
    soon: { bg: "var(--color-warning-soft)", fg: "var(--color-warning-text)" },
    normal: { bg: "var(--color-primary-soft)", fg: "var(--color-primary-soft-text)" },
  };
  const t = tones[urgency] || tones.normal;

  return (
    <Card surface={onClick ? "interactive" : "default"} onClick={onClick} padding="default" style={{ display: "flex", alignItems: "center", gap: 14, opacity: done ? 0.6 : 1, ...style }}>
      <Avatar tone={urgency === "overdue" ? "accent" : "primary"} size="lg" icon={<Icon name={icon} size={24} />} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "var(--h3-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)", textDecoration: done ? "line-through" : "none" }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
          {due && (
            <span style={{ fontSize: "var(--caption-size)", fontWeight: 700, color: t.fg, background: t.bg, padding: "3px 8px", borderRadius: "var(--radius-full)" }}>
              {due}
            </span>
          )}
          {interval && (
            <span style={{ fontSize: "var(--body-sm-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-tertiary)" }}>
              {interval}마다
            </span>
          )}
        </div>
      </div>
      {onDone && (
        <button
          type="button" aria-label={done ? "완료됨" : "완료 표시"}
          onClick={(e) => { e.stopPropagation(); onDone(!done); }}
          style={{
            width: 40, height: 40, flex: "none", borderRadius: "var(--radius-full)",
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
            border: `1.5px solid ${done ? "var(--color-success)" : "var(--color-border-strong)"}`,
            background: done ? "var(--color-success)" : "var(--color-surface)",
            color: done ? "#fff" : "var(--color-text-tertiary)",
            transition: "all var(--duration-fast) var(--ease-standard)",
          }}
        >
          <Icon name="check" size={20} strokeWidth={3} />
        </button>
      )}
    </Card>
  );
}
