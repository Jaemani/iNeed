import * as React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  /** Options as `{ value, label }` objects or plain strings. */
  options: (SelectOption | string)[];
  /** Empty-state first option. */
  placeholder?: string;
  /** @default "md" */
  size?: "md" | "lg";
  disabled?: boolean;
}

/** Native select styled to match Input, with chevron affordance. */
export function Select(props: SelectProps): JSX.Element;
