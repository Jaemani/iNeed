import * as React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Shape preset. @default "rect" */
  variant?: "text" | "rect" | "card" | "circle";
  width?: number | string;
  height?: number | string;
}

/** Loading placeholder with shimmer. */
export function Skeleton(props: SkeletonProps): JSX.Element;
