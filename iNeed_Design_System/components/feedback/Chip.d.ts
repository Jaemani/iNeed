import * as React from "react";

export interface ChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onClick"> {
  /** Selected (filled) state. */
  selected?: boolean;
  /** Leading icon node. */
  leftIcon?: React.ReactNode;
  /** When provided, renders a trailing × remove button. `(event) => void` */
  onRemove?: (event: React.MouseEvent) => void;
  onClick?: React.MouseEventHandler;
  disabled?: boolean;
  children?: React.ReactNode;
}

/** Selectable filter chip / removable tag. */
export function Chip(props: ChipProps): JSX.Element;
