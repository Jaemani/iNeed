import * as React from "react";

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Visual emphasis — all one sky-blue family. `primary` = solid brand fill (the single emphasis color), `secondary` = tonal soft sky, `outline` = sky border, `ghost` = text-only. `danger` is the only semantic exception (quiet tonal red). `bold`/`accent` are kept as aliases of `primary`. */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "bold" | "accent";
  /** Control height. @default "md" */
  size?: "sm" | "md" | "lg";
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  disabled?: boolean;
  /** Icon node rendered before the label. */
  leftIcon?: React.ReactNode;
  /** Icon node rendered after the label. */
  rightIcon?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children?: React.ReactNode;
}

/**
 * Primary button for iNeed. Calm, rounded, friendly.
 *
 * @startingPoint section="Buttons" subtitle="All button variants and sizes" viewport="700x180"
 */
export function Button(props: ButtonProps): JSX.Element;
