import { create } from "zustand";

import type { Forklift } from "../types/forklift";
import type { MaintenanceRecord } from "../types/maintenance";

import mockForklifts from "../data/mockForklifts";
import mockMaintenance from "../data/mockMaintenance";

type Store = {
  forklifts: Forklift[];

  maintenance: MaintenanceRecord[];

  addForklift: (forklift: Forklift) => void;

  updateForklift: (forklift: Forklift) => void;

  deleteForklift: (id: number) => void;

  getForkliftById: (id: number) => Forklift | undefined;

  addMaintenance: (record: MaintenanceRecord) => void;
};

export const useForkliftStore = create<Store>((set, get) => ({
  forklifts: mockForklifts,

  maintenance: mockMaintenance,

  addForklift: (forklift) =>
    set((state) => ({
      forklifts: [...state.forklifts, forklift],
    })),

  updateForklift: (forklift) =>
    set((state) => ({
      forklifts: state.forklifts.map((item) =>
        item.id === forklift.id ? forklift : item
      ),
    })),

  deleteForklift: (id) =>
    set((state) => ({
      forklifts: state.forklifts.filter(
        (item) => item.id !== id
      ),
    })),

  getForkliftById: (id) =>
    get().forklifts.find(
      (item) => item.id === id
    ),

  addMaintenance: (record) =>
    set((state) => ({
      maintenance: [
        ...state.maintenance,
        record,
      ],
    })),
}));