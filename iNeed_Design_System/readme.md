# iNeed (아이니드) — Seed Design System

> **Status: Seed.** This is *not* a finished design system. It is the visual grammar — colors, type, shape, spacing — plus a first set of primitives and the app's signature domain components. Expect to validate and extend it as real screens get built.

---

## 1. Product context

**iNeed (아이니드)** is a parenting/childcare companion app. The name layers **아이** ("child" in Korean) with **need** — and reads as "I need." It helps parents:

- **See personalized benefit windows.** Korean government subsidies/grants (지원금·보조금) have application periods that differ by **시/도 · 구 · 소득 구간 · 자녀 연령**. iNeed filters the noise and shows only what *this* family can apply for, and *when*.
- **Track those windows on a calendar** (월간 / 주간 / 일간) with D-day markers and one-tap "신청하기."
- **Stay on top of childcare reminders** — recurring tasks like 쪽쪽이(공갈젖꼭지) 교체, 젖병 소독, 칫솔 교체, 영양제.

The product is mobile-first and Korean-language.

### Sources provided
- **Logos:** `iNeed LOGO V2.png` (Korean 아이니드), `iNeed LOGO V2_EN.png` (English ineed) → copied to `assets/logos/`.
- **Color palette:** `color palette.png` (Sky Blue / Pale Blue / White / Warm Pink) → `assets/brand/`.
- **Fonts:** Pretendard Light / Medium / Bold → `assets/fonts/`.
- No codebase or Figma file was provided. Components and the UI kit are an original, on-brand interpretation of the brief, not a recreation of an existing build.

---

## 2. Content fundamentals

**Language & voice.** Korean, warm and reassuring — a calm helper, not a bureaucrat. The app speaks *to* the parent ("받을 수 있는 지원", "오늘 챙길 일") and frames things around the child by name ("윤서의 조건에 맞는 지원").

- **Tone:** gentle, encouraging, concrete. Reduce anxiety around deadlines and paperwork.
- **Casing:** Korean throughout. English wordmark is lowercase "ineed".
- **Numbers & dates:** Korean units — `200만원`, `월 70만원`, `14개월`, `6.25 – 7.24`, `D-7`. Tabular figures for alignment.
- **Status language:** 신청 가능 / 곧 시작 / 마감 임박 / 신청 마감 / 신청 완료.
- **Microcopy examples:** "기간이 시작되면 알려드릴게요." · "이 날은 신청할 지원이 없어요." · "오늘 챙길 일 3개".
- **Emoji:** not used. Meaning is carried by stroke icons and color, never emoji.
- **Buttons:** action-first verbs — 신청하기, 저장하기, 추가, 나중에.

---

## 3. Visual foundations

**Overall vibe.** Soft, pastel, caring, uncluttered. Lots of white space; rounded everything; gentle blue-tinted shadows. Calm over loud.

- **Color.** Sky Blue `#89D4E5` is the calm primary; Warm Pink `#FBA9DE` is the brand accent (selected calendar dates, the logo's "i", highlights). White surfaces sit on a faint sky-tinted background (`#F4FAFC`). Neutrals are cool-tinted slate. Solid high-emphasis CTAs use a deeper teal (`primary-600 #2589A6`) for white-text contrast; the everyday CTA is a soft sky fill with dark text. Status: red/green/amber, each with a soft + base + text tone. See `tokens/colors.css`.
- **Type.** Pretendard for Korean + Latin — friendly geometric sans. Three shipped weights: **Light 300** (captions), **Medium 500** (body/default), **Bold 700** (headings/labels). 8-role scale (Display → Caption). See `tokens/typography.css`.
- **Spacing.** 4px base unit: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48. No arbitrary values. `tokens/spacing.css`.
- **Shape.** Generous radii (sm 8 / md 12 / lg 16 / xl 24 / full). Cards are `--radius-lg` with a 1px border and `--shadow-subtle`. `tokens/shape.css`.
- **Backgrounds.** Flat tinted fills — **no gradients**, no photographic hero imagery, no textures or patterns. Surfaces differentiate by tone (`bg` → `surface` → `surface-subtle`) and hairline borders, not by heavy shadow.
- **Shadows.** Cool, blue-tinted, low-spread, three steps (subtle / floating / modal). Elevation is gentle.
- **Borders.** 1px hairline (`--color-border`) at rest; 1.5px (`--border-strong`) on controls; 2px accent on focus. Selected cards get an accent border + soft ring.
- **Corner radii.** Everything is rounded — pills for chips/badges/switches/avatars, 12–16px for cards and buttons, 24px for sheets/modals.
- **Animation.** Calm and quick — `--duration-fast` 120ms / `--duration-base` 200ms, standard ease (`cubic-bezier(0.4,0,0.2,1)`) or a soft ease-out. **No bounce, no spring.** Segmented control slides; selected fills cross-fade.
- **Hover.** Soft tint shift (toward `surface-subtle` or a soft brand fill); never opacity-only.
- **Press.** Subtle scale-down (buttons 0.98, icon buttons 0.94) plus a darker fill step. Tactile but restrained.
- **Transparency & blur.** Used sparingly — only the modal backdrop (`rgba(26,42,47,0.45)` + 2px blur). The UI itself is opaque.
- **Imagery vibe.** None shipped; if added later, keep it warm, soft, and bright to match the pastel palette.

---

## 4. Iconography

- **System:** a curated subset of **[Lucide](https://lucide.dev)** (ISC license), wrapped in the `Icon` component (`components/icon/Icon.jsx`). Lucide's rounded line-caps and 2px stroke match the brand's soft, rounded letterforms.
- **Form:** stroke-based (not filled), 24px default, `strokeWidth` 2, `currentColor` so icons inherit text color. Round caps/joins always.
- **Why Lucide:** no icon set was provided. **This is a substitution** — flagged for the user. If iNeed has (or commissions) a bespoke icon set, drop the SVGs into `assets/icons/` and extend the `PATHS` registry in `Icon.jsx`.
- **Available names:** calendar, bell, settings, chevron-(left/right/up/down), plus, minus, check, x, home, user, map-pin, wallet, baby, heart, clock, search, info, alert-triangle, arrow-right, gift, file-text, more-vertical.
- **Emoji / unicode:** not used as icons anywhere.

---

## 5. Index / manifest

### Root
- `styles.css` — global entry point (consumers link this). `@import`s only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `shape.css`.
- `assets/` — `fonts/` (Pretendard), `logos/` (KR + EN), `brand/` (palette reference).
- `SKILL.md` — Agent-Skill-compatible entry for downloading/using this system.

### Foundation cards (`guidelines/`)
Color (primary, accent, neutrals, status, semantic), Type (headings, body, weights), Spacing (scale, radius, shadow), Brand (logo). These populate the Design System tab.

### Components (`components/`)
| Group | Components |
|---|---|
| `buttons/` | `Button`, `IconButton` |
| `icon/` | `Icon` (+ `ICON_NAMES`) |
| `forms/` | `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `Stepper`, `SegmentedControl` |
| `layout/` | `Card`, `Divider`, `Avatar` |
| `feedback/` | `Badge`, `Chip`, `Tooltip`, `Modal`, `Toast`, `Skeleton` |
| `domain/` | `Calendar`, `PolicyScheduleCard`, `ReminderCard` |

`Card` is intentionally a **primitive** (surface / padding / border / state) — compose it into content-specific patterns (`PolicyScheduleCard` is the first such pattern) rather than fixing one card shape.

### UI kit (`ui_kits/app/`)
Interactive mobile app: 캘린더(home) · 지원금 · 리마인더 tabs + 설정 screen. See `ui_kits/app/README.md`.

---

## 6. Known gaps / to validate next
- **Fonts:** only Light/Medium/Bold were provided. Regular (400) and SemiBold (600) are mapped to the nearest shipped weight by the browser. Provide those binaries for exact body rendering.
- **Icons:** Lucide substitution (see §4) pending a bespoke set.
- **Domain cards are seed-stage.** As real flows land, expect new patterns (SummaryCard, ActionCard, eligibility detail, application steps) and likely a richer Calendar (multi-child, range highlights).
