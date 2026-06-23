# iNeed App — UI Kit

Interactive mobile recreation of the iNeed app, built entirely from the design-system components.

## Screens
- **HomeScreen** (`캘린더` tab) — child context header, month/week/day **Calendar** with policy-schedule markers, and the selected day's **PolicyScheduleCard** list.
- **PolicyScreen** (`지원금` tab) — all eligible subsidies with category **Chip** filters (전체/출산/양육/의료).
- **RemindersScreen** (`리마인더` tab) — recurring childcare **ReminderCard** list with done toggles and a completed section.
- **SettingsScreen** (opened from the top-right ⚙ button) — child profile, eligibility criteria (자녀 수 / 나이 **Stepper**, 소득 구간 **SegmentedControl**, 거주 지역 **Select**), and notification **Switch**es. This is the "설정" the brief calls for.

## Shell
`AppShell.jsx` provides the phone frame (390×800), the top app bar (logo + 알림/설정 icons), and the bottom tab nav.

## Run
Open `index.html`. It loads the compiled bundle (`../../_ds_bundle.js`), then mounts each screen (exported to `window`). Tab state and the settings overlay are orchestrated in `index.html`.

> All data is mock/seed content. This is a visual + interaction recreation, not production code — it cuts functional corners (no real persistence, fake dates anchored to June 2026) while keeping pixels and components faithful to the system.
