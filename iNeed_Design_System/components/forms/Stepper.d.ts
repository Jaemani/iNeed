import * as React from "react";

export interface StepperProps {
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  /** Unit suffix shown after the value, e.g. "명", "일", "개월". */
  unit?: string;
  disabled?: boolean;
  /** `(next) => void` */
  onChange?: (next: number) => void;
  /** @default "md" */
  size?: "md" | "lg";
  style?: React.CSSProperties;
}

/**
 * Number stepper (− / +) for settings: child count, reminder interval, age.
 *
 * @startingPoint section="Settings controls" subtitle="Stepper, SegmentedControl, Switch" viewport="700x260"
 */
export function Stepper(props: StepperProps): JSX.Element;
