import type { WorkOrder } from "../types/workOrder";

const mockWorkOrders: WorkOrder[] = [
  {
    id: 1,
    workOrderNo: "WO-0001",

    forkliftId: 1,
    assignedToId: 4,

    title: "تغيير زيت المحرك",
    description: "استبدال زيت المحرك وفلتر الزيت",

    priority: "MEDIUM",
    status: "COMPLETED",

    maintenanceType: "Repair",

    failureReason: "انتهاء العمر التشغيلي للزيت",

    actionTaken:
      "تم تغيير الزيت واستبدال فلتر الزيت وإعادة الفحص.",

    notes: "الرافعة تعمل بكفاءة بعد الصيانة.",

    hoursReading: 1850,
    laborHours: 2,

    laborCost: 250,
    partsCost: 180,
    estimatedCost: 430,
    actualCost: 430,
    totalCost: 430,

    photos: [],
    documents: [],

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
    assignedToId: 5,

    title: "إصلاح نظام الهيدروليك",
    description: "وجود تسريب في دائرة الهيدروليك",

    priority: "HIGH",
    status: "IN_PROGRESS",

    maintenanceType: "Repair",

    failureReason: "تلف أحد الخراطيم",

    hoursReading: 2645,
    laborHours: 4,

    laborCost: 450,
    partsCost: 900,
    estimatedCost: 1350,
    actualCost: 1100,
    totalCost: 1550,

    photos: [],
    documents: [],

    openedAt: "2026-07-05T08:00:00Z",
    startedAt: "2026-07-05T09:00:00Z",

    createdAt: "2026-07-05T08:00:00Z",
    updatedAt: "2026-07-05T09:00:00Z",
  },

  {
    id: 3,
    workOrderNo: "WO-0003",

    forkliftId: 3,
    assignedToId: null,

    title: "استبدال بطارية التشغيل",
    description: "البطارية لا تحتفظ بالشحن",

    priority: "URGENT",
    status: "OPEN",

    maintenanceType: "Emergency",

    failureReason: "تلف البطارية",

    hoursReading: 3210,

    laborHours: 0,

    laborCost: 0,
    partsCost: 0,
    estimatedCost: 950,
    actualCost: 0,
    totalCost: 0,

    photos: [],
    documents: [],

    openedAt: "2026-07-08T08:00:00Z",

    createdAt: "2026-07-08T08:00:00Z",
    updatedAt: "2026-07-08T08:00:00Z",
  },

  {
    id: 4,
    workOrderNo: "WO-0004",

    forkliftId: 4,
    assignedToId: 5,

    title: "استبدال الإطارات الأمامية",

    description:
      "تم إلغاء أمر العمل بعد الفحص الفني",

    priority: "LOW",
    status: "CANCELLED",

    maintenanceType: "Repair",

    notes: "لا توجد حاجة للاستبدال.",

    hoursReading: 1450,
    laborHours: 1,

    laborCost: 0,
    partsCost: 0,
    estimatedCost: 1200,
    actualCost: 0,
    totalCost: 0,

    photos: [],
    documents: [],

    openedAt: "2026-07-10T08:30:00Z",

    createdAt: "2026-07-10T08:30:00Z",
    updatedAt: "2026-07-10T09:15:00Z",
  },
];

export default mockWorkOrders;