import * as React from "react";

export interface CalendarEvent {
  /** ISO date "YYYY-MM-DD". */
  date: string;
  /** Short title shown in week/day views and as a dot in month view. */
  title: string;
  /** Color tone of the marker. @default "primary" */
  tone?: "primary" | "accent" | "success" | "warning" | "danger";
  /** Optional time label for day view, e.g. "09:00". */
  time?: string;
}

export interface CalendarProps {
  /** Active view. @default "month" */
  view?: "month" | "week" | "day";
  /** Displayed year (defaults to current). */
  year?: number;
  /** Displayed month, 0-indexed (defaults to current). */
  month?: number;
  /** Selected date ISO "YYYY-MM-DD". */
  value?: string;
  /** Schedule markers. */
  events?: CalendarEvent[];
  /** `(view) => void` when the user switches 월/주/일. */
  onChangeView?: (view: "month" | "week" | "day") => void;
  /** `(dateISO) => void` when a day is tapped. */
  onSelectDate?: (dateISO: string) => void;
  /** `(delta) => void` for the prev/next month arrows (delta is -1 / +1). */
  onNavigate?: (delta: number) => void;
  style?: React.CSSProperties;
}

/**
 * Month / week / day calendar with policy-schedule event markers. Selected
 * date fills with brand pink; today gets a ring; Sun/Sat are color-coded.
 *
 * @startingPoint section="Calendar" subtitle="Month / week / day with schedule markers" viewport="390x560"
 */
export function Calendar(props: CalendarProps): JSX.Element;
