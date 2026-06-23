import * as React from "react";

export interface ToastProps {
  /** @default "neutral" */
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
  title?: React.ReactNode;
  message?: React.ReactNode;
  /** Shows a × close button when provided. */
  onClose?: () => void;
  /** Optional action node (e.g. a ghost Button). */
  action?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Transient message card (visual unit; you manage the queue/timer). */
export function Toast(props: ToastProps): JSX.Element;
