import * as React from "react";

export interface AvatarProps {
  /** Image URL. Falls back to initials, then icon, then "?". */
  src?: string;
  /** Used for initials and alt text. */
  name?: string;
  /** Preset size or a number in px. @default "md" */
  size?: "sm" | "md" | "lg" | "xl" | number;
  /** Background tone for the initials fallback. @default "primary" */
  tone?: "primary" | "accent" | "neutral";
  /** Icon node fallback (e.g. <Icon name="baby" />). */
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Avatar with image / initials / icon fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
