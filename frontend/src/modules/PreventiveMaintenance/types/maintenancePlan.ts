export type MaintenancePlanType =
  | "Hours"
  | "Days";

export type MaintenancePlanStatus =
  | "Active"
  | "Inactive";

export interface MaintenancePlan {
  id: number;

  name: string;

  description: string;

  forkliftIds: number[];

  type: MaintenancePlanType;

  interval: number;

  alertBefore: number;

  status: MaintenancePlanStatus;

  estimatedHours: number;

  estimatedCost: number;

  lastExecutionDate?: string;

  nextExecutionDate?: string;

  createdDate: string;

checklist: string[];

  notes: string;
}