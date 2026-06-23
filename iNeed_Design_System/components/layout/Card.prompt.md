Base card surface — the foundation for every content tile. Stay generic; compose into domain cards as screens firm up.

```jsx
<Card>기본 카드</Card>
<Card surface="subtle" padding="spacious">옅은 배경</Card>
<Card surface="interactive" onClick={open}>탭 가능한 카드</Card>
<Card selected>선택된 카드</Card>
```

`surface`: default / subtle / interactive · `padding`: none / compact / default / spacious · `border`: none / default / selected. `selected` adds an accent ring. Pass `onClick` to make it tappable (adds press feedback). Radius is always `--radius-lg`, shadow `--shadow-subtle`.
