export type ForkliftStatus =
  | "Working"
  | "Maintenance"
  | "Stopped";

export type FuelType =
  | "Diesel"
  | "Gasoline"
  | "Electric"
  | "LPG";

export interface Forklift {
  id: number;

  // البيانات الأساسية
  code: string;
  name: string;
  brand: string;
  model: string;
  serialNumber: string;
  manufactureYear: number;

  // التشغيل
  fuelType: FuelType;
  operatingHours: number;
  hourMeter: number;

  // الموقع
  department: string;
  location: string;

  // الحالة
  status: ForkliftStatus;
  healthScore: number;

  // التكاليف
  purchaseCost: number;
  totalMaintenanceCost: number;

  // الصيانة
  lastMaintenance?: string;
  nextMaintenance?: string;

  // الشراء
  purchaseDate?: string;
  warrantyExpiry?: string;

  // الملفات
  image?: string;
  qrCode?: string;

  // ملاحظات
  notes?: string;
}