import * as React from "react";
import type { IconName } from "../icon/Icon";

export interface IconButtonProps {
  /** Icon name from the curated set (convenience — renders an Icon). */
  name?: IconName;
  /** Or pass a custom icon node directly. */
  icon?: React.ReactNode;
  /** @default "ghost" */
  variant?: "ghost" | "soft" | "surface";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Accessible label — required since there is no visible text. */
  "aria-label"?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  style?: React.CSSProperties;
}

/** Square icon-only button (settings, nav arrows, toolbar actions). */
export function IconButton(props: IconButtonProps): JSX.Element;
