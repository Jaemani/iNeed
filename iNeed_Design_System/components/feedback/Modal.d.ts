import * as React from "react";

export interface ModalProps {
  /** Visibility. */
  open: boolean;
  /** Called on backdrop click or close button. */
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** Footer actions (e.g. Buttons). */
  footer?: React.ReactNode;
  /** Render as a bottom sheet instead of centered dialog. */
  sheet?: boolean;
  /** Max width in px for centered mode. @default 420 */
  width?: number;
  /** Show the × close button. @default true */
  showClose?: boolean;
}

/** Modal dialog / bottom sheet with backdrop. */
export function Modal(props: ModalProps): JSX.Element | null;
