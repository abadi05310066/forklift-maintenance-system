import type { Forklift } from "../types/forklift";

const mockForklifts: Forklift[] = [
  {
    id: 1,

    code: "FL-001",
    name: "رافعة المستودع الرئيسي",

    brand: "Toyota",
    model: "8FG25",
    serialNumber: "TY-8FG25-001",
    manufactureYear: 2022,

    fuelType: "Gasoline",

    operatingHours: 4250,
    hourMeter: 4250,

    department: "المستودع",
    location: "المصنع الرئيسي",

    status: "Working",
    healthScore: 96,

    purchaseCost: 185000,
    totalMaintenanceCost: 12500,

    lastMaintenance: "2026-07-01",
    nextMaintenance: "2026-08-01",

    purchaseDate: "2022-02-15",
    warrantyExpiry: "2027-02-15",

    image: "",
    qrCode: "",

    notes: "",
  },

  {
    id: 2,

    code: "FL-002",
    name: "رافعة الإنتاج",

    brand: "Hyster",
    model: "H2.5",
    serialNumber: "HY-H25-002",
    manufactureYear: 2021,

    fuelType: "Diesel",

    operatingHours: 6120,
    hourMeter: 6120,

    department: "الإنتاج",
    location: "خط الإنتاج",

    status: "Maintenance",
    healthScore: 78,

    purchaseCost: 172000,
    totalMaintenanceCost: 28400,

    lastMaintenance: "2026-06-20",
    nextMaintenance: "2026-07-20",

    purchaseDate: "2021-03-10",
    warrantyExpiry: "2026-03-10",

    image: "",
    qrCode: "",

    notes: "",
  },

  {
    id: 3,

    code: "FL-003",
    name: "رافعة التحميل",

    brand: "CAT",
    model: "DP30",
    serialNumber: "CAT-DP30-003",
    manufactureYear: 2020,

    fuelType: "Diesel",

    operatingHours: 2180,
    hourMeter: 2180,

    department: "الشحن",
    location: "ساحة التحميل",

    status: "Stopped",
    healthScore: 54,

    purchaseCost: 168000,
    totalMaintenanceCost: 42100,

    lastMaintenance: "2026-05-15",
    nextMaintenance: "2026-07-15",

    purchaseDate: "2020-01-08",
    warrantyExpiry: "2025-01-08",

    image: "",
    qrCode: "",

    notes: "",
  },
];

export default mockForklifts;