import * as React from "react";

export interface SegmentOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  /** Options as `{ value, label }` or plain strings. Keep to 2–4 short items. */
  options: (SegmentOption | string)[];
  /** Currently selected value. */
  value?: string;
  /** `(value) => void` */
  onChange?: (value: string) => void;
  /** Stretch options to fill width. @default true */
  fullWidth?: boolean;
  /** @default "md" */
  size?: "md" | "lg";
  style?: React.CSSProperties;
}

/** Single-choice segmented control: income bracket, age band, calendar view (월/주/일). */
export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
