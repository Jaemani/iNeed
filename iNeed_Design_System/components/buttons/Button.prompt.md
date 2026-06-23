Primary action button — use for any tappable commitment (신청하기, 저장, 확인). All variants are one sky-blue family; emphasis comes from fill weight, not hue. Use exactly one `primary` button per view as the main action.

```jsx
<Button variant="primary" size="md" onClick={apply}>신청하러 가기</Button>
<Button variant="secondary">나중에</Button>
<Button variant="outline" leftIcon={<Icon name="settings" />}>설정</Button>
<Button variant="ghost" size="sm">취소</Button>
```

Variants (all sky family): `primary` (solid brand fill, white text — the one emphasis color), `secondary` (tonal soft sky), `outline` (sky border + text), `ghost` (text-only). `danger` is the sole semantic exception (quiet tonal red, destructive only). `bold`/`accent` are aliases of `primary`. Sizes `sm` 36 / `md` 44 / `lg` 52. Label is Medium weight. Press shrinks to 0.98; disabled greys out.
