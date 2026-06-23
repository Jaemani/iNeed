import React from "react";
import { Card } from "../layout/Card.jsx";
import { Badge } from "../feedback/Badge.jsx";
import { Button } from "../buttons/Button.jsx";
import { Icon } from "../icon/Icon.jsx";

const STATUS = {
  open: { tone: "success", label: "신청 가능" },
  soon: { tone: "warning", label: "곧 시작" },
  closing: { tone: "warning", label: "마감 임박" },
  closed: { tone: "neutral", label: "신청 마감" },
  applied: { tone: "primary", label: "신청 완료" },
};

/**
 * PolicyScheduleCard — a personalized subsidy/grant application item. Built by
 * composing Card + Badge + Button. Shows category, D-day, period, eligibility
 * tags, amount, and a primary action.
 */
export function PolicyScheduleCard({
  title,
  category,
  amount,
  status = "open",
  dday,
  period,
  tags = [],
  onApply,
  onClick,
  style = {},
}) {
  const st = STATUS[status] || STATUS.open;
  const closed = status === "closed";
  const applied = status === "applied";

  return (
    <Card surface={onClick ? "interactive" : "default"} onClick={onClick} padding="default" style={{ display: "flex", flexDirection: "column", gap: 12, ...style }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {category && <Badge tone="accent" variant="soft">{category}</Badge>}
            <Badge tone={st.tone} dot={status === "open"}>{st.label}</Badge>
          </div>
          <h3 style={{ margin: 0, fontSize: "var(--h3-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)", letterSpacing: "var(--h3-spacing)" }}>
            {title}
          </h3>
        </div>
        {dday != null && !applied && (
          <div style={{ flex: "none", textAlign: "center", padding: "6px 12px", borderRadius: "var(--radius-md)", background: closed ? "var(--color-surface-sunken)" : "var(--color-accent-soft)" }}>
            <div style={{ fontSize: "var(--h3-size)", fontWeight: "var(--font-weight-bold)", color: closed ? "var(--color-text-tertiary)" : "var(--color-accent-700)", lineHeight: 1 }}>
              {typeof dday === "number" ? `D-${dday}` : dday}
            </div>
          </div>
        )}
      </div>

      {(period || tags.length > 0) && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {period && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "var(--body-sm-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-secondary)" }}>
              <Icon name="calendar" size={15} /> {period}
            </div>
          )}
          {tags.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "var(--body-sm-size)", fontWeight: "var(--font-weight-medium)", color: "var(--color-text-secondary)" }}>
              <Icon name="map-pin" size={15} /> {tags.join(" · ")}
            </div>
          )}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 2 }}>
        {amount ? (
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: "var(--caption-size)", color: "var(--color-text-tertiary)", fontWeight: 700 }}>지원금</span>
            <span style={{ fontSize: "var(--h3-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-primary-700)" }}>{amount}</span>
          </div>
        ) : <span />}
        {onApply && (
          <Button
            variant={applied ? "secondary" : closed ? "secondary" : "primary"}
            size="sm"
            disabled={closed || applied}
            onClick={(e) => { e.stopPropagation(); onApply(e); }}
            rightIcon={!closed && !applied ? <Icon name="arrow-right" size={16} /> : applied ? <Icon name="check" size={16} /> : null}
          >
            {applied ? "신청함" : closed ? "마감됨" : "신청하기"}
          </Button>
        )}
      </div>
    </Card>
  );
}
