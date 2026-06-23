import * as React from "react";

export interface PolicyScheduleCardProps {
  /** Policy name, e.g. "첫만남 이용권". */
  title: string;
  /** Category tag, e.g. "출산" / "양육". */
  category?: string;
  /** Formatted grant amount, e.g. "200만원". */
  amount?: string;
  /** Application status. @default "open" */
  status?: "open" | "soon" | "closing" | "closed" | "applied";
  /** D-day — a number (renders "D-7") or a custom string. */
  dday?: number | string;
  /** Human period string, e.g. "6.25 – 7.24". */
  period?: string;
  /** Eligibility tags, e.g. ["서울 강남구", "소득 3구간"]. Joined with ·. */
  tags?: string[];
  /** When provided, shows the primary action button. */
  onApply?: (event: React.MouseEvent) => void;
  /** Makes the whole card tappable. */
  onClick?: React.MouseEventHandler;
  style?: React.CSSProperties;
}

/**
 * Personalized subsidy/grant application card (composes Card + Badge + Button).
 *
 * @startingPoint section="Calendar" subtitle="Policy application card" viewport="390x220"
 */
export function PolicyScheduleCard(props: PolicyScheduleCardProps): JSX.Element;
