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

  // الرافعة
  forkliftId: number;

  // الفني المسؤول
  assignedToId?: number | null;

  // البيانات الأساسية
  title: string;

  description?: string;

  priority: WorkOrderPriority;

  status: WorkOrderStatus;

  // نوع الصيانة
  maintenanceType?:
    | "Repair"
    | "Periodic"
    | "Emergency";

  // تفاصيل العطل
  failureReason?: string;

  actionTaken?: string;

  notes?: string;

  // ساعات التشغيل
  hoursReading?: number;

  laborHours?: number;

  // التكاليف
  laborCost: number;

  partsCost: number;

  estimatedCost: number;

  actualCost: number;

  totalCost: number;

  // المرفقات
  photos?: string[];

  documents?: string[];

  // الوقت
  openedAt: string;

  startedAt?: string | null;

  completedAt?: string | null;

  createdAt: string;

  updatedAt: string;
}