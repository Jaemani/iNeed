import * as React from "react";
import type { IconName } from "../icon/Icon";

export interface ReminderCardProps {
  /** Reminder name, e.g. "쪽쪽이 교체". */
  title: string;
  /** Leading icon. @default "clock" */
  icon?: IconName;
  /** Recurrence interval label, e.g. "2주" → renders "2주마다". */
  interval?: string;
  /** Next-due label, e.g. "오늘", "3일 후", "2일 지남". */
  due?: string;
  /** Urgency drives the due-pill color. @default "normal" */
  urgency?: "normal" | "soon" | "overdue";
  /** Completed state (dims + strikethrough). */
  done?: boolean;
  /** When provided, shows the round check button. `(nextDone) => void` */
  onDone?: (nextDone: boolean) => void;
  onClick?: React.MouseEventHandler;
  style?: React.CSSProperties;
}

/**
 * Recurring childcare reminder card (쪽쪽이 교체, 칫솔 교체, 영양제…).
 *
 * @startingPoint section="Reminders" subtitle="Recurring childcare reminder" viewport="390x110"
 */
export function ReminderCard(props: ReminderCardProps): JSX.Element;
