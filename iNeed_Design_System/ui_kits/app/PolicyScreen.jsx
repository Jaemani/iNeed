/* global React */
const { PolicyScheduleCard, Chip } = window.INeedDesignSystem_a33be3;

const ALL = [
  { title: "첫만남 이용권", category: "출산", status: "open", dday: 2, amount: "200만원", period: "6.25 – 7.24", tags: ["서울 강남구", "소득 3구간"], cat: "출산" },
  { title: "영아수당", category: "양육", status: "closing", dday: 0, amount: "월 70만원", period: "오늘 마감", tags: ["전국", "0~11개월"], cat: "양육" },
  { title: "산후조리비 지원", category: "의료", status: "open", dday: 2, amount: "100만원", period: "6.25 – 9.25", tags: ["서울시"], cat: "의료" },
  { title: "기저귀·조제분유 바우처", category: "양육", status: "soon", dday: 5, amount: "월 10만원", period: "6.28 시작", tags: ["전국", "0~24개월"], cat: "양육" },
  { title: "아동수당", category: "양육", status: "applied", amount: "월 10만원", period: "신청 완료", tags: ["전국"], cat: "양육" },
  { title: "산모·신생아 건강관리", category: "의료", status: "closed", amount: "차등 지원", period: "마감됨", tags: ["서울시"], cat: "의료" },
];
const CATS = ["전체", "출산", "양육", "의료"];

/** Policy list with category filter chips. */
function PolicyScreen() {
  const [cat, setCat] = React.useState("전체");
  const list = cat === "전체" ? ALL : ALL.filter((p) => p.cat === cat);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p style={{ margin: 0, fontSize: "var(--body-size)", fontWeight: 500, color: "var(--color-text-secondary)", lineHeight: "var(--body-line)" }}>
        윤서의 조건에 맞는 지원 <b style={{ color: "var(--color-primary-700)" }}>{ALL.length}건</b>을 모았어요.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATS.map((c) => <Chip key={c} selected={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {list.map((p, i) => <PolicyScheduleCard key={i} {...p} onApply={() => {}} />)}
      </div>
    </div>
  );
}

window.PolicyScreen = PolicyScreen;
