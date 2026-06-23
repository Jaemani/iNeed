---
name: ineed-design
description: Use this skill to generate well-branded interfaces and assets for iNeed (아이니드), a Korean parenting/childcare app for tracking personalized government subsidies and childcare reminders — either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (`styles.css`, `tokens/`, `components/`, `ui_kits/`, `assets/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference
- **Brand:** soft, pastel, caring. Sky Blue `#89D4E5` primary, Warm Pink `#FBA9DE` accent, white surfaces on `#F4FAFC`. Rounded everything, gentle blue-tinted shadows, no gradients, no emoji.
- **Font:** Pretendard (Light 300 / Medium 500 / Bold 700) — files in `assets/fonts/`.
- **Tokens:** link `styles.css`; use the `--color-*`, `--space-*`, `--radius-*`, `--shadow-*` semantic variables.
- **Icons:** Lucide subset via the `Icon` component (a flagged substitution — no bespoke set was provided).
- **Signature components:** `Calendar` (월/주/일 + schedule markers), `PolicyScheduleCard` (지원금 신청), `ReminderCard` (육아 리마인더), plus `Stepper` / `SegmentedControl` for settings.
- **Language:** Korean, warm and concrete. Action-first verbs (신청하기, 저장하기).
