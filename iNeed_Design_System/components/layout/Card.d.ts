import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Surface tone. `interactive` adds hover feedback. @default "default" */
  surface?: "default" | "subtle" | "interactive";
  /** Inner padding preset. @default "default" */
  padding?: "none" | "compact" | "default" | "spacious";
  /** Border treatment. @default "default" */
  border?: "none" | "default" | "selected";
  /** Selected state (ring + accent border) — shortcut for border="selected". */
  selected?: boolean;
  /** Render as a different element (e.g. "button", "a", "li"). @default "div" */
  as?: keyof JSX.IntrinsicElements;
  onClick?: React.MouseEventHandler;
  children?: React.ReactNode;
}

/**
 * Base card surface. Compose into domain cards (PolicyCard, ReminderCard…)
 * rather than fixing one card shape at seed stage.
 *
 * @startingPoint section="Surfaces" subtitle="Card foundation — surface, padding, border, states" viewport="700x260"
 */
export function Card(props: CardProps): JSX.Element;
