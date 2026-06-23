import * as React from "react";

export interface TooltipProps {
  /** Tooltip text. */
  label: React.ReactNode;
  /** @default "top" */
  placement?: "top" | "bottom" | "left" | "right";
  /** Single trigger element. */
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/** Hover/focus tooltip wrapping a single trigger. */
export function Tooltip(props: TooltipProps): JSX.Element;
