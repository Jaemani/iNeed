import * as React from "react";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** Inset margin in px along the divider's length. */
  inset?: number;
}

/** Hairline divider. */
export function Divider(props: DividerProps): JSX.Element;
