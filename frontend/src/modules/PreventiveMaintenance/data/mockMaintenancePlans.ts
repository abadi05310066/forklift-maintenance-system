import type { MaintenancePlan } from "../types/maintenancePlan";
const mockMaintenancePlans: MaintenancePlan[] = [
  {
    id: 1,

    name: "صيانة 250 ساعة",

    description:
      "تغيير زيت المحرك والفلاتر وفحص الأنظمة الأساسية",

    forkliftIds: [1, 2],

    type: "Hours",

    interval: 250,

    alertBefore: 20,

    status: "Active",

    estimatedHours: 2,

    estimatedCost: 450,

    checklist: [
      "تغيير زيت المحرك",
      "تغيير فلتر الزيت",
      "فحص فلتر الهواء",
      "فحص مستوى سائل التبريد",
      "تشحيم الأجزاء المتحركة",
    ],

    lastExecutionDate: "2026-06-15",

    nextExecutionDate: "2026-08-20",

    createdDate: "2026-01-01",

    notes: "",
  },

  {
    id: 2,

    name: "صيانة 500 ساعة",

    description:
      "استبدال الزيوت وفحص الهيدروليك والفرامل",

    forkliftIds: [1, 3],

    type: "Hours",

    interval: 500,

    alertBefore: 30,

    status: "Active",

    estimatedHours: 5,

    estimatedCost: 1200,

    checklist: [
      "استبدال جميع الزيوت",
      "فحص نظام الهيدروليك",
      "فحص الفرامل",
      "فحص السلاسل",
      "فحص الإطارات",
    ],

    lastExecutionDate: "2026-05-01",

    nextExecutionDate: "2026-09-01",

    createdDate: "2026-01-01",

    notes: "",
  },

  {
    id: 3,

    name: "الصيانة السنوية",

    description:
      "فحص شامل لجميع أنظمة الرافعة",

    forkliftIds: [1, 2, 3],

    type: "Days",

    interval: 365,

    alertBefore: 30,

    status: "Active",

    estimatedHours: 8,

    estimatedCost: 2500,

    checklist: [
      "فحص المحرك",
      "فحص ناقل الحركة",
      "فحص النظام الكهربائي",
      "فحص النظام الهيدروليكي",
      "فحص الشاسيه",
      "اختبار التشغيل الكامل",
    ],

    lastExecutionDate: "2025-12-30",

    nextExecutionDate: "2026-12-30",

    createdDate: "2026-01-01",

    notes: "",
  },
];

export default mockMaintenancePlans;