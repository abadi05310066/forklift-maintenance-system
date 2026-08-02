import { create } from "zustand";

export type MaintenanceStatus =
  | "Open"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type MaintenancePriority =
  | "Low"
  | "Medium"
  | "High"
  | "Critical";

export type MaintenanceType =
  | "Preventive"
  | "Corrective"
  | "Emergency";

export interface Maintenance {
  id: string;
  workOrder: string;
  asset: string;
  type: MaintenanceType;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  technician: string;
  description: string;
  plannedDate: string;
  createdAt: string;
}

interface MaintenanceStore {
  maintenances: Maintenance[];

  addMaintenance: (
    maintenance: Omit<Maintenance, "id" | "createdAt">
  ) => void;

  updateMaintenance: (
    id: string,
    maintenance: Partial<Maintenance>
  ) => void;

  deleteMaintenance: (id: string) => void;

  getMaintenance: (
    id: string
  ) => Maintenance | undefined;
}

export const useMaintenanceStore =
  create<MaintenanceStore>((set, get) => ({
    maintenances: [
      {
        id: "1",
        workOrder: "WO-0001",
        asset: "Forklift 01",
        type: "Preventive",
        priority: "High",
        status: "Open",
        technician: "محمد",
        description: "فحص دوري",
        plannedDate: "2026-07-29",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        workOrder: "WO-0002",
        asset: "Forklift 03",
        type: "Emergency",
        priority: "Critical",
        status: "In Progress",
        technician: "أحمد",
        description: "إصلاح هيدروليك",
        plannedDate: "2026-07-28",
        createdAt: new Date().toISOString(),
      },
    ],

    addMaintenance: (maintenance) =>
      set((state) => ({
        maintenances: [
          ...state.maintenances,
          {
            ...maintenance,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
          },
        ],
      })),

    updateMaintenance: (id, maintenance) =>
      set((state) => ({
        maintenances: state.maintenances.map((m) =>
          m.id === id
            ? { ...m, ...maintenance }
            : m
        ),
      })),

    deleteMaintenance: (id) =>
      set((state) => ({
        maintenances: state.maintenances.filter(
          (m) => m.id !== id
        ),
      })),

    getMaintenance: (id) =>
      get().maintenances.find((m) => m.id === id),
  }));