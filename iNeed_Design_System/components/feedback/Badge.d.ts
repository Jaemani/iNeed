import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default "primary" */
  tone?: "primary" | "accent" | "success" | "warning" | "danger" | "neutral";
  /** @default "soft" */
  variant?: "soft" | "solid";
  /** Leading status dot. */
  dot?: boolean;
  children?: React.ReactNode;
}

/** Compact status label (D-7, 신청 가능, 마감 임박). */
export function Badge(props: BadgeProps): JSX.Element;
