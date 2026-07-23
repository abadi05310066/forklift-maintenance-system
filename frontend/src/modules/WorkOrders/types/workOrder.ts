export type WorkOrderPriority =
  | "Low"
  | "Medium"
  | "High";

export type WorkOrderStatus =
  | "Open"
  | "InProgress"
  | "Completed";

export interface WorkOrder {
  id: number;

  workOrderNo: string;

  forkliftId: number;

  assignedToId?: number | null;

  title: string;

  description?: string;

  priority: WorkOrderPriority;

  status: WorkOrderStatus;

  estimatedCost: number;

  actualCost: number;

  openedAt: string;

  completedAt?: string | null;

  createdAt: string;

  updatedAt: string;
}