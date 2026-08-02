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

export const useWorkOrderStore = create<Store>((set, get) => ({
  workOrders: [],

  loadWorkOrders: async () => {
    try {
      const data = await workOrderService.getAll();

      set({
        workOrders: data,
      });
    } catch (error) {
      console.error("Failed to load work orders:", error);
    }
  },

  addWorkOrder: async (workOrder) => {
    try {
      const created = await workOrderService.create(workOrder);

      set((state) => ({
        workOrders: [...state.workOrders, created],
      }));
    } catch (error) {
      console.error("Failed to create work order:", error);
      throw error;
    }
  },

  updateWorkOrder: async (id, workOrder) => {
    try {
      const updated = await workOrderService.update(id, workOrder);

      set((state) => ({
        workOrders: state.workOrders.map((item) =>
          item.id === updated.id ? updated : item
        ),
      }));
    } catch (error) {
      console.error("Failed to update work order:", error);
      throw error;
    }
  },

  deleteWorkOrder: async (id) => {
    try {
      await workOrderService.delete(id);

      set((state) => ({
        workOrders: state.workOrders.filter(
          (item) => item.id !== id
        ),
      }));
    } catch (error) {
      console.error("Failed to delete work order:", error);
      throw error;
    }
  },

  getWorkOrderById: (id) =>
    get().workOrders.find((item) => item.id === id),
}));