import type { WorkOrder } from "../types/workOrder";

const mockWorkOrders: WorkOrder[] = [
  {
    id: 1,

    orderNumber: "WO-0001",

    forkliftId: 1,

    preventivePlanId: 1,

    source: "PreventiveMaintenance",

    title: "تغيير زيت المحرك",

    description:
      "استبدال زيت المحرك وفلتر الزيت",

    priority: "Medium",

    status: "Completed",

    technician: "محمد أحمد",

    createdDate: "2026-07-01",

    assignedDate: "2026-07-01",

    completedDate: "2026-07-02",

    estimatedHours: 2,

    actualHours: 2.5,

    laborCost: 250,

    sparePartsCost: 180,

    externalCost: 0,

    totalCost: 430,

    notes: "",
  },

  {
    id: 2,

    orderNumber: "WO-0002",

    forkliftId: 2,

    preventivePlanId: undefined,

    source: "Manual",

    title: "إصلاح نظام الهيدروليك",

    description: "تسريب في الهيدروليك",

    priority: "High",

    status: "InProgress",

    technician: "أحمد خالد",

    createdDate: "2026-07-05",

    assignedDate: "2026-07-05",

    estimatedHours: 6,

    actualHours: 3,

    laborCost: 450,

    sparePartsCost: 900,

    externalCost: 0,

    totalCost: 1350,

    notes: "",
  },

  {
    id: 3,

    orderNumber: "WO-0003",

    forkliftId: 3,

    preventivePlanId: 3,

    source: "PreventiveMaintenance",

    title: "فحص البطارية",

    description: "الصيانة الوقائية",

    priority: "Low",

    status: "Open",

    technician: "",

    createdDate: "2026-07-08",

    estimatedHours: 1,

    actualHours: 0,

    laborCost: 0,

    sparePartsCost: 0,

    externalCost: 0,

    totalCost: 0,

    notes: "",
  },
];

export default mockWorkOrders;