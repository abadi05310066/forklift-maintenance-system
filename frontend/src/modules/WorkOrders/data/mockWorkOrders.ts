import type { WorkOrder } from "../types/workOrder";

const mockWorkOrders: WorkOrder[] = [
  {
    id: 1,
    workOrderNo: "WO-0001",
    forkliftId: 1,

    title: "تغيير زيت المحرك",
    description: "استبدال زيت المحرك وفلتر الزيت",

    priority: "MEDIUM",
    status: "COMPLETED",

    laborCost: 250,
    partsCost: 180,
    estimatedCost: 430,
    actualCost: 430,
    totalCost: 430,

    openedAt: "2026-07-01T08:00:00Z",
    startedAt: "2026-07-01T09:00:00Z",
    completedAt: "2026-07-02T10:00:00Z",

    createdAt: "2026-07-01T08:00:00Z",
    updatedAt: "2026-07-02T10:00:00Z",
  },

  {
    id: 2,
    workOrderNo: "WO-0002",
    forkliftId: 2,

    title: "إصلاح نظام الهيدروليك",
    description: "تسريب في نظام الهيدروليك",

    priority: "HIGH",
    status: "IN_PROGRESS",

    laborCost: 450,
    partsCost: 900,
    estimatedCost: 1350,
    actualCost: 1350,
    totalCost: 1350,

    openedAt: "2026-07-05T08:00:00Z",
    startedAt: "2026-07-05T09:00:00Z",

    createdAt: "2026-07-05T08:00:00Z",
    updatedAt: "2026-07-05T09:00:00Z",
  },

  {
    id: 3,
    workOrderNo: "WO-0003",
    forkliftId: 3,

    title: "فحص البطارية",
    description: "تنفيذ الصيانة الوقائية للبطارية",

    priority: "LOW",
    status: "OPEN",

    laborCost: 0,
    partsCost: 0,
    estimatedCost: 0,
    actualCost: 0,
    totalCost: 0,

    openedAt: "2026-07-08T08:00:00Z",

    createdAt: "2026-07-08T08:00:00Z",
    updatedAt: "2026-07-08T08:00:00Z",
  },

  {
    id: 4,
    workOrderNo: "WO-0004",
    forkliftId: 4,

    title: "استبدال الإطارات الأمامية",
    description: "تم إلغاء أمر الصيانة بعد اكتشاف عدم الحاجة للاستبدال",

    priority: "URGENT",
    status: "CANCELLED",

    laborCost: 0,
    partsCost: 0,
    estimatedCost: 1200,
    actualCost: 0,
    totalCost: 0,

    openedAt: "2026-07-10T08:30:00Z",

    createdAt: "2026-07-10T08:30:00Z",
    updatedAt: "2026-07-10T09:15:00Z",
  },
];

export default mockWorkOrders;