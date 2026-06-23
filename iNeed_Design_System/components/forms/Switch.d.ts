import * as React from "react";

export interface SwitchProps {
  checked?: boolean;
  disabled?: boolean;
  /** @default "md" */
  size?: "sm" | "md";
  /** `(checked) => void` */
  onChange?: (checked: boolean) => void;
  /** Optional trailing label. */
  label?: string;
  id?: string;
  style?: React.CSSProperties;
}

/** On/off switch. Used heavily in Settings (notification toggles, etc). */
export function Switch(props: SwitchProps): JSX.Element;
