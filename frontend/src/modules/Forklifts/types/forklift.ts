export type ForkliftStatus =
  | "Working"
  | "Maintenance"
  | "Stopped";

export type FuelType =
  | "Diesel"
  | "Gasoline"
  | "Electric"
  | "LPG";

export interface Department {
  id: number;
  name: string;
}

export interface Forklift {
  id: number;

  code: string;
  name: string;
  brand: string;
  model: string;
  serialNumber: string;

  manufactureYear: number;

  fuelType?: FuelType;

  operatingHours: number;

  hourMeter?: number;

  department?: Department;

  departmentId: number;

  location: string;

  status: ForkliftStatus;

  healthScore: number;

  purchaseCost: number;

  purchaseDate?: string;

  image?: string;

  qrCode?: string;

  notes?: string;

  createdAt?: string;

  updatedAt?: string;
}