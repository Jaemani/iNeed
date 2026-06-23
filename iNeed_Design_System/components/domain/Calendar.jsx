import React from "react";
import { IconButton } from "../buttons/IconButton.jsx";
import { SegmentedControl } from "../forms/SegmentedControl.jsx";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const TONE_DOT = {
  primary: "var(--color-primary-500)",
  accent: "var(--color-accent-400)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  danger: "var(--color-danger)",
};

const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const todayISO = () => { const t = new Date(); return iso(t.getFullYear(), t.getMonth(), t.getDate()); };

/**
 * iNeed calendar — month / week / day views with policy-schedule event markers.
 * `events` is an array of { date:"YYYY-MM-DD", title, tone, time? }.
 * Selected date fills pink (brand accent); today gets a ring.
 */
export function Calendar({
  view = "month",
  year,
  month,
  value,
  events = [],
  onChangeView,
  onSelectDate,
  onNavigate,
  style = {},
}) {
  const now = new Date();
  const y = year ?? now.getFullYear();
  const m = month ?? now.getMonth();
  const today = todayISO();
  const sel = value;

  const byDate = React.useMemo(() => {
    const map = {};
    for (const e of events) (map[e.date] = map[e.date] || []).push(e);
    return map;
  }, [events]);

  const header = (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-3)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <IconButton name="chevron-left" variant="ghost" size="sm" aria-label="이전" onClick={() => onNavigate && onNavigate(-1)} />
        <span style={{ fontSize: "var(--h2-size)", fontWeight: "var(--font-weight-bold)", color: "var(--color-text-primary)", minWidth: 132, textAlign: "center" }}>
          {y}년 {m + 1}월
        </span>
        <IconButton name="chevron-right" variant="ghost" size="sm" aria-label="다음" onClick={() => onNavigate && onNavigate(1)} />
      </div>
      <div style={{ width: 168 }}>
        <SegmentedControl
          options={[{ value: "month", label: "월간" }, { value: "week", label: "주간" }, { value: "day", label: "일간" }]}
          value={view}
          onChange={(v) => onChangeView && onChangeView(v)}
        />
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "var(--font-family-base)", ...style }}>
      {header}
      {view === "month" && <MonthView y={y} m={m} sel={sel} today={today} byDate={byDate} onSelectDate={onSelectDate} />}
      {view === "week" && <WeekView y={y} m={m} sel={sel || today} today={today} byDate={byDate} onSelectDate={onSelectDate} />}
      {view === "day" && <DayView date={sel || today} byDate={byDate} />}
    </div>
  );
}

function DayCell({ dayNum, dateISO, sel, today, dow, events, onSelectDate, muted }) {
  const isSel = dateISO === sel;
  const isToday = dateISO === today;
  const sunday = dow === 0, saturday = dow === 6;
  const textColor = muted
    ? "var(--color-text-tertiary)"
    : sunday ? "var(--color-danger)" : saturday ? "var(--color-primary-600)" : "var(--color-text-primary)";
  return (
    <button
      type="button" onClick={() => onSelectDate && onSelectDate(dateISO)}
      style={{
        position: "relative", aspectRatio: "1 / 1", border: "none", background: "transparent",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start",
        gap: 3, padding: "6px 0 4px", cursor: "pointer", borderRadius: "var(--radius-md)",
        opacity: muted ? 0.55 : 1, fontFamily: "inherit",
      }}
    >
      <span style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: 28, height: 28, borderRadius: "var(--radius-full)",
        fontSize: "var(--body-sm-size)", fontWeight: isSel || isToday ? "var(--font-weight-bold)" : "var(--font-weight-medium)",
        background: isSel ? "var(--color-accent-300)" : "transparent",
        color: isSel ? "var(--color-accent-700)" : textColor,
        border: isToday && !isSel ? "1.5px solid var(--color-primary-400)" : "1.5px solid transparent",
        transition: "background var(--duration-fast) var(--ease-standard)",
      }}>
        {dayNum}
      </span>
      <span style={{ display: "flex", gap: 3, height: 6 }}>
        {(events || []).slice(0, 3).map((e, i) => (
          <span key={i} style={{ width: 5, height: 5, borderRadius: "var(--radius-full)", background: TONE_DOT[e.tone] || TONE_DOT.primary }} />
        ))}
      </span>
    </button>
  );
}

function MonthView({ y, m, sel, today, byDate, onSelectDate }) {
  const first = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) {
    const d = prevDays - first + 1 + i;
    cells.push({ d, dateISO: iso(m === 0 ? y - 1 : y, (m + 11) % 12, d), muted: true, dow: i % 7 });
  }
  for (let d = 1; d <= daysInMonth; d++) cells.push({ d, dateISO: iso(y, m, d), muted: false, dow: (first + d - 1) % 7 });
  while (cells.length % 7 !== 0) {
    const d = cells.length - (first + daysInMonth) + 1;
    cells.push({ d, dateISO: iso(m === 11 ? y + 1 : y, (m + 1) % 12, d), muted: true, dow: cells.length % 7 });
  }

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 4 }}>
        {WEEKDAYS.map((w, i) => (
          <div key={w} style={{ textAlign: "center", fontSize: "var(--caption-size)", fontWeight: "var(--font-weight-bold)", padding: "6px 0", color: i === 0 ? "var(--color-danger)" : i === 6 ? "var(--color-primary-600)" : "var(--color-text-tertiary)" }}>
            {w}
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
        {cells.map((c, i) => (
          <DayCell key={i} dayNum={c.d} dateISO={c.dateISO} sel={sel} today={today} dow={c.dow} muted={c.muted} events={byDate[c.dateISO]} onSelectDate={onSelectDate} />
        ))}
      </div>
    </div>
  );
}

function WeekView({ y, m, sel, today, byDate, onSelectDate }) {
  const base = new Date(sel);
  const start = new Date(base); start.setDate(base.getDate() - base.getDay());
  const days = Array.from({ length: 7 }, (_, i) => { const dt = new Date(start); dt.setDate(start.getDate() + i); return dt; });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
      {days.map((dt, i) => {
        const di = iso(dt.getFullYear(), dt.getMonth(), dt.getDate());
        const evs = byDate[di] || [];
        const isSel = di === sel;
        return (
          <button key={i} type="button" onClick={() => onSelectDate && onSelectDate(di)}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "10px 4px",
              minHeight: 130, border: `1.5px solid ${isSel ? "var(--color-primary-300)" : "var(--color-border)"}`,
              borderRadius: "var(--radius-md)", background: isSel ? "var(--color-primary-50)" : "var(--color-surface)",
              cursor: "pointer", fontFamily: "inherit",
            }}>
            <span style={{ fontSize: "var(--caption-size)", fontWeight: 700, color: i === 0 ? "var(--color-danger)" : i === 6 ? "var(--color-primary-600)" : "var(--color-text-tertiary)" }}>{WEEKDAYS[i]}</span>
            <span style={{ fontSize: "var(--body-size)", fontWeight: 700, color: di === today ? "var(--color-primary-700)" : "var(--color-text-primary)" }}>{dt.getDate()}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}>
              {evs.slice(0, 3).map((e, j) => (
                <span key={j} style={{ fontSize: 9, fontWeight: 700, color: "#fff", background: TONE_DOT[e.tone] || TONE_DOT.primary, borderRadius: 4, padding: "2px 4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.title}</span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function DayView({ date, byDate }) {
  const evs = byDate[date] || [];
  const d = new Date(date);
  return (
    <div>
      <div style={{ fontSize: "var(--h3-size)", fontWeight: 700, color: "var(--color-text-primary)", marginBottom: "var(--space-3)" }}>
        {d.getMonth() + 1}월 {d.getDate()}일 {WEEKDAYS[d.getDay()]}요일
      </div>
      {evs.length === 0 ? (
        <div style={{ padding: "var(--space-8)", textAlign: "center", color: "var(--color-text-tertiary)", fontSize: "var(--body-sm-size)", background: "var(--color-surface-subtle)", borderRadius: "var(--radius-lg)" }}>
          예정된 일정이 없어요
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {evs.map((e, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", borderLeft: `4px solid ${TONE_DOT[e.tone] || TONE_DOT.primary}` }}>
              <span style={{ fontSize: "var(--caption-size)", fontWeight: 700, color: "var(--color-text-tertiary)", minWidth: 44 }}>{e.time || "종일"}</span>
              <span style={{ fontSize: "var(--body-size)", fontWeight: 500, color: "var(--color-text-primary)" }}>{e.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
