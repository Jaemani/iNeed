import * as React from "react";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Field label above the control. */
  label?: string;
  /** Helper text below the control. */
  hint?: string;
  /** Error message — turns the control red and overrides hint. */
  error?: string;
  /** Leading icon node. */
  leftIcon?: React.ReactNode;
  /** @default "md" */
  size?: "md" | "lg";
  disabled?: boolean;
}

/** Single-line text input with label, helper/error, and optional leading icon. */
export function Input(props: InputProps): JSX.Element;
