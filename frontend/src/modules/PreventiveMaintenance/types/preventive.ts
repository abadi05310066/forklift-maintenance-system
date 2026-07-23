export type MaintenanceFrequency =
  | "Daily"
  | "Weekly"
  | "Monthly"
  | "Quarterly"
  | "SemiAnnual"
  | "Annual"
  | "Hours";

export type PreventivePlanStatus =
  | "Active"
  | "Inactive";

export type ChecklistItem = {
  id: string;
  title: string;
  completed: boolean;
};

export type MaintenanceExecution = {
  id: string;

  workOrderNo: string;

  executionDate: string;

  currentHours: number;

  technician: string;

  duration: number;

  laborCost: number;

  partsCost: number;

  totalCost: number;

  notes: string;

  checklist: ChecklistItem[];
};

export type PreventivePlan = {
  id: string;

  code: string;

  name: string;

  forkliftId: string;

  description: string;

  frequency: MaintenanceFrequency;

  interval: number;

  nextDueDate: string;

  nextDueHours: number | null;

  estimatedCost: number;

  estimatedDuration: number;

  status: PreventivePlanStatus;

  checklist: ChecklistItem[];

  executionHistory: MaintenanceExecution[];

  createdAt: string;

  updatedAt: string;
};