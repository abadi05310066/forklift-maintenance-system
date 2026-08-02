export type WorkOrderPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "URGENT";

export type WorkOrderStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface WorkOrder {
  id: number;

  workOrderNo: string;

  forkliftId: number;

  assignedToId?: number | null;

  title: string;

  description?: string;

  priority: WorkOrderPriority;

  status: WorkOrderStatus;

  // تفاصيل الصيانة
  failureReason?: string;

  actionTaken?: string;

  hoursReading?: number;

  // التكاليف
  laborCost: number;

  partsCost: number;

  estimatedCost: number;

  actualCost: number;

  totalCost: number;

  // الوقت
  openedAt: string;

  startedAt?: string | null;

  completedAt?: string | null;

  createdAt: string;

  updatedAt: string;
}