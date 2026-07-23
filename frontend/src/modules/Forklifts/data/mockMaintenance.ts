import type { MaintenanceRecord } from "../types/maintenance";

const mockMaintenance: MaintenanceRecord[] = [
  {
    id: "M-001",
    forkliftId: "1",

    date: "2026-07-01",

    operatingHours: 4200,

    technician: "محمد أحمد",

    maintenanceType: "Periodic",

    description: "تغيير زيوت وفلاتر وفحص شامل.",

    engineOil: true,
    gearboxOil: true,
    hydraulicOil: false,

    oilFilter: true,
    airFilter: true,
    dieselFilter: true,

    battery: false,
    tires: false,
    forks: false,
    chains: true,
    brakes: true,
    steering: false,
    hydraulicSystem: false,
    electricalSystem: false,
    lights: true,

    spareParts: [
      {
        id: "P1",
        name: "فلتر زيت",
        quantity: 1,
        unitPrice: 85,
      },
      {
        id: "P2",
        name: "فلتر ديزل",
        quantity: 1,
        unitPrice: 120,
      },
    ],

    laborCost: 300,

    externalCost: 0,

    notes: "تمت الصيانة بنجاح.",

    attachments: [],

    images: [],

    totalCost: 505,
  },
];

export default mockMaintenance;