/* global React */
const { Stepper, SegmentedControl, Select, Switch, Divider, Avatar, Icon, IconButton, Button } = window.INeedDesignSystem_a33be3;

function Row({ label, hint, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "14px 0" }}>
      <div>
        <div style={{ fontSize: "var(--body-size)", fontWeight: 700, color: "var(--color-text-primary)" }}>{label}</div>
        {hint && <div style={{ fontSize: "var(--caption-size)", color: "var(--color-text-tertiary)", marginTop: 2 }}>{hint}</div>}
      </div>
      <div style={{ flex: "none" }}>{children}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <div style={{ fontSize: "var(--caption-size)", fontWeight: 700, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{title}</div>
      <div style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-lg)", padding: "2px 16px", boxShadow: "var(--shadow-subtle)" }}>
        {children}
      </div>
    </div>
  );
}

/** Settings: child info, eligibility criteria (income/region/age), notifications. */
function SettingsScreen() {
  const [children, setChildren] = React.useState(1);
  const [income, setIncome] = React.useState("3");
  const [region, setRegion] = React.useState("gangnam");
  const [months, setMonths] = React.useState(14);
  const [notifyApply, setNotifyApply] = React.useState(true);
  const [notifyRemind, setNotifyRemind] = React.useState(true);
  const [notifyDeadline, setNotifyDeadline] = React.useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Child profile */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Avatar tone="accent" size="xl" icon={<Icon name="baby" size={32} />} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "var(--h2-size)", fontWeight: 700, color: "var(--color-text-primary)" }}>윤서</div>
          <div style={{ fontSize: "var(--body-sm-size)", color: "var(--color-text-secondary)", fontWeight: 500 }}>2025년 4월생 · {months}개월</div>
        </div>
        <IconButton name="settings" variant="soft" aria-label="프로필 편집" />
      </div>

      <Section title="맞춤 조건">
        <Row label="자녀 수" hint="신청 가능 지원이 달라져요">
          <Stepper value={children} min={1} max={6} unit="명" onChange={setChildren} />
        </Row>
        <Divider />
        <Row label="아이 나이" hint="개월 수 기준">
          <Stepper value={months} min={0} max={120} unit="개월" onChange={setMonths} />
        </Row>
      </Section>

      <Section title="소득 구간">
        <div style={{ padding: "14px 0" }}>
          <SegmentedControl
            options={[{ value: "1", label: "1구간" }, { value: "2", label: "2구간" }, { value: "3", label: "3구간" }, { value: "4", label: "4구간" }]}
            value={income} onChange={setIncome} />
          <div style={{ fontSize: "var(--caption-size)", color: "var(--color-text-tertiary)", marginTop: 8 }}>건강보험료 납부액 기준 · 중위소득 100~120%</div>
        </div>
      </Section>

      <Section title="거주 지역">
        <div style={{ padding: "14px 0" }}>
          <Select value={region} onChange={(e) => setRegion(e.target.value)}
            options={[{ value: "gangnam", label: "서울특별시 강남구" }, { value: "songpa", label: "서울특별시 송파구" }, { value: "bundang", label: "경기도 성남시 분당구" }]} />
        </div>
      </Section>

      <Section title="알림">
        <Row label="신청 시작 알림" hint="기간이 열리면 알려드려요"><Switch checked={notifyApply} onChange={setNotifyApply} /></Row>
        <Divider />
        <Row label="마감 임박 알림" hint="마감 3일 전"><Switch checked={notifyDeadline} onChange={setNotifyDeadline} /></Row>
        <Divider />
        <Row label="리마인더 알림" hint="쪽쪽이·젖병 교체 등"><Switch checked={notifyRemind} onChange={setNotifyRemind} /></Row>
      </Section>

      <Button variant="primary" fullWidth size="lg">저장하기</Button>
    </div>
  );
}

window.SettingsScreen = SettingsScreen;
