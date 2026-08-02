import apiClient from "../../../api/apiClient";
import type { WorkOrder } from "../types/workOrder";

const buildPayload = (data: Partial<WorkOrder>) => ({
  forkliftId: data.forkliftId,
  assignedToId: data.assignedToId,

  title: data.title,
  description: data.description,

  priority: data.priority,
  status: data.status,

  failureReason: data.failureReason,
  actionTaken: data.actionTaken,
  hoursReading: data.hoursReading,

  laborCost: data.laborCost,
  partsCost: data.partsCost,
  estimatedCost: data.estimatedCost,
  actualCost: data.actualCost,
  totalCost: data.totalCost,

  startedAt: data.startedAt,
  completedAt: data.completedAt,
});

export const workOrderService = {
  async getAll(): Promise<WorkOrder[]> {
    const response = await apiClient.get("/work-orders");
    return response.data;
  },

  async getById(id: number): Promise<WorkOrder> {
    const response = await apiClient.get(`/work-orders/${id}`);
    return response.data;
  },

  async create(data: Partial<WorkOrder>) {
    const response = await apiClient.post(
      "/work-orders",
      buildPayload(data)
    );

    return response.data;
  },

  async update(id: number, data: Partial<WorkOrder>) {
    const response = await apiClient.put(
      `/work-orders/${id}`,
      buildPayload(data)
    );

    return response.data;
  },

  async delete(id: number) {
    await apiClient.delete(`/work-orders/${id}`);
  },
};