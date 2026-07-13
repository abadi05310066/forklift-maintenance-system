export type WorkOrderPriority =
  | "Low"
  | "Medium"
  | "High"
  | "Critical";

export type WorkOrderStatus =
  | "Open"
  | "Assigned"
  | "InProgress"
  | "WaitingParts"
  | "Completed"
  | "Cancelled";

export interface WorkOrder {
  id: number;

  orderNumber: string;

  forkliftId: number;

  title: string;

  description: string;

  priority: WorkOrderPriority;

  status: WorkOrderStatus;

  technician: string;

  createdDate: string;

  assignedDate?: string;

  completedDate?: string;

  estimatedHours: number;

  actualHours: number;

  laborCost: number;

  sparePartsCost: number;

  externalCost: number;

  totalCost: number;

  notes: string;
}