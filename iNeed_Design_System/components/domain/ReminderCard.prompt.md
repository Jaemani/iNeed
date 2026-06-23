Recurring childcare reminder — pacifier/toothbrush replacement, supplements, checkup intervals. The unit of the Reminders page.

```jsx
<ReminderCard title="쪽쪽이 교체" icon="baby" interval="2주" due="오늘" urgency="soon" onDone={() => {}} />
<ReminderCard title="칫솔 교체" icon="heart" interval="3개월" due="2일 지남" urgency="overdue" onDone={() => {}} />
<ReminderCard title="영양제" done due="완료" onDone={() => {}} />
```

`urgency` (normal / soon / overdue) colors the due pill. `interval` renders as "{interval}마다". The round button calls `onDone(nextDone)`; `done` dims and strikes through. Compose in a vertical list with `--gap-base`.
