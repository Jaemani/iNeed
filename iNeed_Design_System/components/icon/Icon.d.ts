import * as React from "react";

export type IconName =
  | "calendar" | "bell" | "settings" | "chevron-left" | "chevron-right"
  | "chevron-down" | "chevron-up" | "plus" | "minus" | "check" | "x"
  | "home" | "user" | "map-pin" | "wallet" | "baby" | "heart" | "clock"
  | "search" | "info" | "alert-triangle" | "arrow-right" | "gift"
  | "file-text" | "more-vertical";

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "name"> {
  /** Icon name from the curated Lucide set. */
  name: IconName;
  /** Pixel size (square). @default 24 */
  size?: number;
  /** Stroke width. @default 2 */
  strokeWidth?: number;
  /** Stroke color. @default "currentColor" */
  color?: string;
}

/** All available icon names. */
export const ICON_NAMES: IconName[];

/** Stroke icon (Lucide-derived) using currentColor. */
export function Icon(props: IconProps): JSX.Element;
