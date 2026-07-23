export type MaintenanceType =
  | "Periodic"
  | "Repair"
  | "Emergency";

export interface SparePartItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface MaintenanceRecord {
  id: string;

  forkliftId: string;

  date: string;

  operatingHours: number;

  technician: string;

  maintenanceType: MaintenanceType;

  description: string;

  engineOil: boolean;
  gearboxOil: boolean;
  hydraulicOil: boolean;

  oilFilter: boolean;
  airFilter: boolean;
  dieselFilter: boolean;

  battery: boolean;
  tires: boolean;
  forks: boolean;
  chains: boolean;
  brakes: boolean;
  steering: boolean;
  hydraulicSystem: boolean;
  electricalSystem: boolean;
  lights: boolean;

  spareParts: SparePartItem[];

  laborCost: number;

  externalCost: number;

  notes: string;

  attachments: string[];

  images: string[];

  totalCost: number;
}