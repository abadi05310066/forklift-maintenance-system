import { create } from "zustand";

import type { Forklift } from "../types/forklift";
import type { MaintenanceRecord } from "../types/maintenance";
import { forkliftService } from "../services/forklift.service";
import mockForklifts from "../data/mockForklifts";
import mockMaintenance from "../data/mockMaintenance";

type Store = {
  forklifts: Forklift[];

  maintenance: MaintenanceRecord[];
loadForklifts: () => Promise<void>;

  addForklift: (forklift: Forklift) => void;

  updateForklift: (
  id: number,
  forklift: Partial<Forklift>
) => Promise<void>;

  deleteForklift: (id: number) => Promise<void>;

  getForkliftById: (id: number) => Forklift | undefined;

  addMaintenance: (record: MaintenanceRecord) => void;
};

export const useForkliftStore = create<Store>((set, get) => ({
  forklifts: mockForklifts,

  loadForklifts: async () => {
    const data = await forkliftService.getAll();

    set({
      forklifts: data,
    });
  },

  maintenance: mockMaintenance,

  addForklift: (forklift) =>
    set((state) => ({
      forklifts: [...state.forklifts, forklift],
    })),

  updateForklift: async (id, forklift) => {
  const updated =
    await forkliftService.update(
      id,
      forklift
    );

  set((state) => ({
    forklifts: state.forklifts.map((item) =>
      item.id === id
        ? updated
        : item
    ),
  }));
},

  deleteForklift: async (id) => {
  await forkliftService.delete(id);

  set((state) => ({
    forklifts: state.forklifts.filter(
      (item) => item.id !== id
    ),
  }));
},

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