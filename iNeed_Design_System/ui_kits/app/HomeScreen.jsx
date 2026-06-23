/* global React */
const { Calendar, PolicyScheduleCard, Avatar, Icon, Badge } = window.INeedDesignSystem_a33be3;

const EVENTS = [
  { date: "2026-06-23", title: "영아수당", tone: "primary" },
  { date: "2026-06-25", title: "첫만남 이용권", tone: "accent", time: "09:00" },
  { date: "2026-06-25", title: "산후조리비", tone: "success", time: "종일" },
  { date: "2026-06-28", title: "기저귀 바우처", tone: "warning" },
  { date: "2026-07-02", title: "영아수당", tone: "primary" },
];

const POLICIES = {
  "2026-06-25": [
    { title: "첫만남 이용권", category: "출산", status: "open", dday: 2, amount: "200만원", period: "6.25 – 7.24", tags: ["서울 강남구", "소득 3구간"] },
    { title: "산후조리비 지원", category: "의료", status: "open", dday: 2, amount: "100만원", period: "6.25 – 9.25", tags: ["서울시", "소득 무관"] },
  ],
  "2026-06-28": [
    { title: "기저귀·조제분유 바우처", category: "양육", status: "soon", dday: 5, amount: "월 10만원", period: "6.28 시작", tags: ["전국", "0~24개월"] },
  ],
  "2026-06-23": [
    { title: "영아수당", category: "양육", status: "closing", dday: 0, amount: "월 70만원", period: "오늘 마감", tags: ["전국", "0~11개월"] },
  ],
};

/** Home: child header + calendar + selected-day policy schedule. */
function HomeScreen() {
  const [view, setView] = React.useState("month");
  const [date, setDate] = React.useState("2026-06-25");
  const dayPolicies = POLICIES[date] || [];
  const d = new Date(date);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Child context header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar tone="accent" size="lg" icon={<Icon name="baby" size={26} />} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "var(--h3-size)", fontWeight: 700, color: "var(--color-text-primary)" }}>윤서 · 14개월</div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "var(--body-sm-size)", color: "var(--color-text-secondary)", fontWeight: 500, marginTop: 2 }}>
            <Icon name="map-pin" size={14} /> 서울 강남구 · 소득 3구간
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-xl)", padding: 16, boxShadow: "var(--shadow-subtle)" }}>
        <Calendar view={view} value={date} year={2026} month={5} events={EVENTS}
          onChangeView={setView} onSelectDate={setDate} onNavigate={() => {}} />
      </div>

      {/* Selected-day schedule */}
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: "var(--h2-size)", fontWeight: 700, color: "var(--color-text-primary)" }}>{d.getMonth() + 1}월 {d.getDate()}일</h2>
          <Badge tone="primary">{dayPolicies.length}건</Badge>
        </div>
        {dayPolicies.length === 0 ? (
          <div style={{ padding: 32, textAlign: "center", color: "var(--color-text-tertiary)", fontSize: "var(--body-sm-size)", background: "var(--color-surface-subtle)", borderRadius: "var(--radius-lg)" }}>
            이 날은 신청할 지원이 없어요
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {dayPolicies.map((p, i) => <PolicyScheduleCard key={i} {...p} onApply={() => {}} />)}
          </div>
        )}
      </div>
    </div>
  );
}

window.HomeScreen = HomeScreen;
