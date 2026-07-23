export type MaintenanceAlertLevel =
  | "Normal"
  | "Warning"
  | "Due"
  | "Overdue";

export interface MaintenanceAlert {
  id: number;

  forkliftId: number;

  planId: number;

  forkliftName: string;

  planName: string;

  level: MaintenanceAlertLevel;

  currentValue: number;

  targetValue: number;

  remaining: number;

  message: string;
}