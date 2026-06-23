Icon-only square button — the top-right settings affordance, calendar month arrows, toolbar actions. Always pass `aria-label`.

```jsx
<IconButton name="settings" aria-label="설정" />
<IconButton name="chevron-left" variant="ghost" aria-label="이전 달" />
<IconButton name="plus" variant="soft" size="lg" aria-label="추가" />
```

Variants `ghost` (default), `soft` (sky tint), `surface` (bordered). Sizes sm 36 / md 44 / lg 52. Press shrinks to 0.94.
