import { create } from "zustand";

import type { WorkOrder } from "../types/workOrder";
import { workOrderService } from "../services/workOrder.service";

type Store = {
  workOrders: WorkOrder[];

  loadWorkOrders: () => Promise<void>;

  addWorkOrder: (
    workOrder: Partial<WorkOrder>
  ) => Promise<void>;

  updateWorkOrder: (
    id: number,
    workOrder: Partial<WorkOrder>
  ) => Promise<void>;

  deleteWorkOrder: (
    id: number
  ) => Promise<void>;

  getWorkOrderById: (
    id: number
  ) => WorkOrder | undefined;
};

export const useWorkOrderStore =
  create<Store>((set, get) => ({
    workOrders: [],

    loadWorkOrders: async () => {
      const data =
        await workOrderService.getAll();

      set({
        workOrders: data,
      });
    },

    addWorkOrder: async (workOrder) => {
      const created =
        await workOrderService.create(
          workOrder
        );

      set((state) => ({
        workOrders: [
          ...state.workOrders,
          created,
        ],
      }));
    },

    updateWorkOrder: async (
      id,
      workOrder
    ) => {
      const updated =
        await workOrderService.update(
          id,
          workOrder
        );

      set((state) => ({
        workOrders:
          state.workOrders.map((item) =>
            item.id === id
              ? updated
              : item
          ),
      }));
    },

    deleteWorkOrder: async (id) => {
      await workOrderService.delete(id);

      set((state) => ({
        workOrders:
          state.workOrders.filter(
            (item) => item.id !== id
          ),
      }));
    },

    getWorkOrderById: (id) =>
      get().workOrders.find(
        (item) => item.id === id
      ),
  }));