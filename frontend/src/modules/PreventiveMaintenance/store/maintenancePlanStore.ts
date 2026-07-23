import { create } from "zustand";

import type { MaintenancePlan } from "../types/maintenancePlan";
import mockMaintenancePlans from "../data/mockMaintenancePlans";

type Store = {
  plans: MaintenancePlan[];

  addPlan: (
    plan: MaintenancePlan
  ) => void;

  updatePlan: (
    plan: MaintenancePlan
  ) => void;

  deletePlan: (
    id: number
  ) => void;

  togglePlanStatus: (
    id: number
  ) => void;

  getPlanById: (
    id: number
  ) => MaintenancePlan | undefined;
};

export const useMaintenancePlanStore =
  create<Store>((set, get) => ({
    plans: mockMaintenancePlans,

    addPlan: (plan) =>
      set((state) => ({
        plans: [
          ...state.plans,
          plan,
        ],
      })),

    updatePlan: (plan) =>
      set((state) => ({
        plans: state.plans.map(
          (item) =>
            item.id === plan.id
              ? plan
              : item
        ),
      })),

    deletePlan: (id) =>
      set((state) => ({
        plans: state.plans.filter(
          (item) => item.id !== id
        ),
      })),

    togglePlanStatus: (id) =>
      set((state) => ({
        plans: state.plans.map(
          (item) =>
            item.id === id
              ? {
                  ...item,
                  status:
                    item.status === "Active"
                      ? "Inactive"
                      : "Active",
                }
              : item
        ),
      })),

    getPlanById: (id) =>
      get().plans.find(
        (item) => item.id === id
      ),
  }));