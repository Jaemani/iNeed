import * as React from "react";

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  /** `(checked, event) => void` */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  style?: React.CSSProperties;
}

/** Checkbox with label. */
export function Checkbox(props: CheckboxProps): JSX.Element;
