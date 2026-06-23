Month / week / day calendar that surfaces personalized policy-application windows as event markers — the centerpiece of the iNeed home screen.

```jsx
const [view, setView] = React.useState("month");
const [date, setDate] = React.useState("2026-06-23");
<Calendar
  view={view} value={date} year={2026} month={5}
  events={[
    { date: "2026-06-25", title: "첫만남 이용권", tone: "accent" },
    { date: "2026-06-28", title: "영아수당 신청", tone: "primary", time: "09:00" },
  ]}
  onChangeView={setView}
  onSelectDate={setDate}
  onNavigate={(d) => {/* shift month */}}
/>
```

`tone` colors the marker (primary/accent/success/warning/danger). Month view shows up to 3 dots per day; week view shows event chips; day view is a time-sorted agenda. Selected day = pink fill, today = ring. Pair with `PolicyScheduleCard` below the calendar to detail the selected day's items.
