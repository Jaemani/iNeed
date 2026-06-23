/* global React */
const { ReminderCard, Button, Icon } = window.INeedDesignSystem_a33be3;

const SEED = [
  { id: 1, title: "쪽쪽이 교체", icon: "baby", interval: "2주", due: "오늘", urgency: "soon", done: false },
  { id: 2, title: "젖병 소독", icon: "heart", interval: "1일", due: "오후 8시", urgency: "normal", done: false },
  { id: 3, title: "칫솔 교체", icon: "gift", interval: "3개월", due: "2일 지남", urgency: "overdue", done: false },
  { id: 4, title: "영양제 (비타민 D)", icon: "clock", interval: "1일", due: "완료", urgency: "normal", done: true },
];

/** Reminders page — recurring childcare tasks with done toggles. */
function RemindersScreen() {
  const [items, setItems] = React.useState(SEED);
  const toggle = (id, done) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, done, due: done ? "완료" : x.due } : x)));
  const todo = items.filter((x) => !x.done);
  const complete = items.filter((x) => x.done);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <p style={{ margin: 0, fontSize: "var(--body-size)", fontWeight: 500, color: "var(--color-text-secondary)" }}>
          오늘 챙길 일 <b style={{ color: "var(--color-primary-700)" }}>{todo.length}개</b>
        </p>
        <Button variant="ghost" size="sm" leftIcon={<Icon name="plus" size={16} />}>추가</Button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {todo.map((r) => <ReminderCard key={r.id} {...r} onDone={(d) => toggle(r.id, d)} />)}
      </div>

      {complete.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: "var(--caption-size)", fontWeight: 700, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>완료됨</div>
          {complete.map((r) => <ReminderCard key={r.id} {...r} onDone={(d) => toggle(r.id, d)} />)}
        </div>
      )}
    </div>
  );
}

window.RemindersScreen = RemindersScreen;
