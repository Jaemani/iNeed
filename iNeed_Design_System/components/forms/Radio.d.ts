import * as React from "react";

export interface RadioProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  name?: string;
  value?: string;
  /** `(value, event) => void` */
  onChange?: (value: string | undefined, event: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  style?: React.CSSProperties;
}

/** Radio with label — group several with a shared `name`. */
export function Radio(props: RadioProps): JSX.Element;
