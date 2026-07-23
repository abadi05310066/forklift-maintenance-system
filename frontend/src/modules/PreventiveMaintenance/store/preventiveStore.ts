import { create } from "zustand";

import type {
  MaintenanceExecution,
  PreventivePlan,
  PreventivePlanStatus,
} from "../types/preventive";

type PreventiveStore = {
  plans: PreventivePlan[];

  addPlan: (plan: PreventivePlan) => void;

  updatePlan: (plan: PreventivePlan) => void;

  deletePlan: (id: string) => void;

  changeStatus: (
    id: string,
    status: PreventivePlanStatus,
  ) => void;

  getPlanById: (
    id: string,
  ) => PreventivePlan | undefined;

  toggleChecklistItem: (
    planId: string,
    itemId: string,
  ) => void;

  resetChecklist: (
    planId: string,
  ) => void;

  completeChecklist: (
    planId: string,
  ) => void;

  executeMaintenance: (
    planId: string,
    execution: Omit<
      MaintenanceExecution,
      | "id"
      | "workOrderNo"
      | "totalCost"
      | "checklist"
    >,
  ) => void;
};

export const usePreventiveStore =
  create<PreventiveStore>((set, get) => ({
    plans: [],

    addPlan: (plan) =>
      set((state) => ({
        plans: [...state.plans, plan],
      })),

    updatePlan: (plan) =>
      set((state) => ({
        plans: state.plans.map((item) =>
          item.id === plan.id ? plan : item,
        ),
      })),

    deletePlan: (id) =>
      set((state) => ({
        plans: state.plans.filter(
          (item) => item.id !== id,
        ),
      })),

    changeStatus: (id, status) =>
      set((state) => ({
        plans: state.plans.map((item) =>
          item.id === id
            ? {
                ...item,
                status,
              }
            : item,
        ),
      })),

    getPlanById: (id) =>
      get().plans.find(
        (plan) => plan.id === id,
      ),

    toggleChecklistItem: (
      planId,
      itemId,
    ) =>
      set((state) => ({
        plans: state.plans.map((plan) => {
          if (plan.id !== planId) {
            return plan;
          }

          return {
            ...plan,
            checklist: plan.checklist.map(
              (item) =>
                item.id === itemId
                  ? {
                      ...item,
                      completed: !item.completed,
                    }
                  : item,
            ),
          };
        }),
      })),

    resetChecklist: (planId) =>
      set((state) => ({
        plans: state.plans.map((plan) => {
          if (plan.id !== planId) {
            return plan;
          }

          return {
            ...plan,
            checklist: plan.checklist.map(
              (item) => ({
                ...item,
                completed: false,
              }),
            ),
          };
        }),
      })),

    completeChecklist: (planId) =>
      set((state) => ({
        plans: state.plans.map((plan) => {
          if (plan.id !== planId) {
            return plan;
          }

          return {
            ...plan,
            checklist: plan.checklist.map(
              (item) => ({
                ...item,
                completed: true,
              }),
            ),
          };
        }),
      })),

    executeMaintenance: (
      planId,
      execution,
    ) =>
      set((state) => ({
        plans: state.plans.map((plan) => {
          if (plan.id !== planId) {
            return plan;
          }

          const history: MaintenanceExecution = {
            id: crypto.randomUUID(),
            workOrderNo: `PM-${Date.now()}`,
            ...execution,
            totalCost:
              execution.laborCost +
              execution.partsCost,
            checklist: plan.checklist.map(
              (item) => ({
                ...item,
              }),
            ),
          };

          return {
            ...plan,

            executionHistory: [
              history,
              ...plan.executionHistory,
            ],

            checklist: plan.checklist.map(
              (item) => ({
                ...item,
                completed: false,
              }),
            ),

            updatedAt:
              new Date().toISOString(),
          };
        }),
      })),
  }));