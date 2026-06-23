A personalized subsidy/grant application item — the card that pairs with the calendar to detail what a family can apply for, when, and for how much.

```jsx
<PolicyScheduleCard
  title="첫만남 이용권"
  category="출산"
  status="open"
  dday={7}
  amount="200만원"
  period="6.25 – 7.24"
  tags={["서울 강남구", "소득 3구간"]}
  onApply={() => {}}
/>
```

`status`: open / soon / closing / closed / applied (drives the badge + button state). `dday` accepts a number (→ "D-7") or string. This is a *pattern* built from primitives — fork it for other content shapes (SummaryCard, ActionCard) rather than overloading it.
