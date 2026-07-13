import { create } from "zustand";

import type { WorkOrder } from "../types/workOrder";
import mockWorkOrders from "../data/mockWorkOrders";

type Store = {
  workOrders: WorkOrder[];

  addWorkOrder: (
    workOrder: WorkOrder
  ) => void;

  updateWorkOrder: (
    workOrder: WorkOrder
  ) => void;

  deleteWorkOrder: (
    id: number
  ) => void;

  closeWorkOrder: (
    id: number
  ) => void;

  getWorkOrderById: (
    id: number
  ) => WorkOrder | undefined;
};

export const useWorkOrderStore =
  create<Store>((set, get) => ({
    workOrders: mockWorkOrders,

    addWorkOrder: (workOrder) =>
      set((state) => ({
        workOrders: [
          ...state.workOrders,
          workOrder,
        ],
      })),

    updateWorkOrder: (workOrder) =>
      set((state) => ({
        workOrders: state.workOrders.map(
          (item) =>
            item.id === workOrder.id
              ? workOrder
              : item
        ),
      })),

    deleteWorkOrder: (id) =>
      set((state) => ({
        workOrders:
          state.workOrders.filter(
            (item) => item.id !== id
          ),
      })),

    closeWorkOrder: (id) =>
      set((state) => ({
        workOrders: state.workOrders.map(
          (item) =>
            item.id === id
              ? {
                  ...item,
                  status: "Completed",
                  completedDate: new Date()
                    .toISOString()
                    .substring(0, 10),
                }
              : item
        ),
      })),

    getWorkOrderById: (id) =>
      get().workOrders.find(
        (item) => item.id === id
      ),
  }));